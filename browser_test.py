"""Run only on an ephemeral local SQLite database."""

import os, threading, tempfile

os.environ.update(DJANGO_SETTINGS_MODULE="academy.settings", DEV="1")
os.environ.pop("PGHOST", None)
import django
from django.conf import settings

tmp = tempfile.TemporaryDirectory()
settings.DATABASES["default"]["NAME"] = tmp.name + "/browser.sqlite3"
django.setup()
from django.core.management import call_command
from django.test import Client
from django.contrib.staticfiles.handlers import StaticFilesHandler
from django.core.wsgi import get_wsgi_application
from wsgiref.simple_server import make_server
from core.models import User
from allauth.account.models import EmailAddress
from playwright.sync_api import sync_playwright

call_command("migrate", verbosity=0)
u = User.objects.create_user("mobile", email="test@example.org")
EmailAddress.objects.create(user=u, email=u.email, verified=True, primary=True)
server = make_server("127.0.0.1", 0, StaticFilesHandler(get_wsgi_application()))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}"
client = Client()
client.force_login(u)
with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path=os.getenv("CHROME"),
        args=["--no-sandbox", "--no-zygote", "--single-process"],
    )
    page = b.new_page()
    page.set_default_timeout(6000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on(
        "console", lambda msg: print(msg.text[:200]) if msg.type == "error" else None
    )
    page.goto(url)
    print(page.title())
    page.screenshot(path="/tmp/welcome.png")
    page.context.add_cookies(
        [dict(name="sessionid", value=client.cookies["sessionid"].value, url=url)]
    )
    for w, h in [(320, 568), (390, 844), (768, 1024), (1366, 850)]:
        page.set_viewport_size({"width": w, "height": h})
        for path in [
            "/",
            "/learn/",
            "/floor/",
            "/team/",
            "/profile/",
            "/plans/",
            "/rank/",
        ]:
            resp = page.goto(url + path)
            assert resp.status == 200 and page.url == url + path, (
                resp.status,
                page.url,
            )
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), (
                path,
                w,
            )
        page.goto(url + "/learn/")
        page.get_by_text("Start 10 questions", exact=False).click()
        page.wait_for_selector("#next")
        rect = page.locator("#next").bounding_box()
        print(w, h, rect)
        assert rect["y"] + rect["height"] <= h
        if w == 390:
            page.screenshot(path="/tmp/pad.png")
            for i in range(10):
                page.locator(".pad button").first.click()
                page.locator("#next").click()
            page.wait_for_selector(".hero")
            page.goto(url + "/floor/")
            page.locator('[data-act="setup:blackjack"]').first.click()
            page.locator("[data-act=start]").first.click()
            page.wait_for_selector(".play")
            page.locator("[data-act=pause]").first.click()
            page.locator("[data-act=finish]").first.click()
    page.goto(url + "/")
    page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    page.reload()
    page.context.set_offline(True)
    page.goto(url + "/learn/")
    assert "OFFLINE PRACTICE" in page.locator("body").inner_text()
    page.locator(".pad button").first.click()
    page.locator("#check").click()
    page.context.set_offline(False)
    page.goto(url + "/")
    page.wait_for_function(
        "Object.keys(localStorage).every(k=>!k.startsWith('dc-offline:'))"
    )
    from core.models import Practice

    print("browser errors", errors)
    assert not errors
    b.close()
server.shutdown()
assert Practice.objects.filter(game="offline", user=u).exists()
print("Offline sync passed")
