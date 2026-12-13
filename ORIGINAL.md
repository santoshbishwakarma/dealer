# DealerCraft 2.0

A single-player dealer training simulator. All bets, chips, and rewards are practice values. No accounts, payments, wagers, or external API keys are needed for the downloaded app.

## Start playing

1. Extract the ZIP.
2. Open **DealerCraft.html** in a modern desktop browser. This self-contained copy works offline.
3. Alternatively, open **dist/index.html** directly to run the editable copy. Keep its companion files together.
4. For local development, run `python3 -m http.server 8000 --directory dist` from the project folder and visit [localhost](http://localhost:8000/).

The hosted version is easiest on phones. A phone's file preview may block JavaScript in a downloaded HTML file. For your own hosting, upload everything inside **dist/** to the same static directory. No build step is needed.

## Your first shift

- Use the currency control to select NPR, INR, USD or another practice currency, or enter a custom symbol. Base chip value is a whole number. Amounts are training units with up to two decimal places. Changing the label does not convert exchange rates.
- Open the gear for deck count, seats, payouts, commission, wheel style, multiplier practice, audio and motion.
- Select a game and choose Practice, Timed or Endless. Practice uses a fixed number of rounds or questions. Each table round may contain several decisions. Timed mode runs for 30, 60, 120 or 180 seconds. End a session from Pause.
- Type digits, use Backspace to correct, Delete to clear, Enter to submit or continue, 1–3 for listed choices and Escape to pause. Tap a pocket to mark a roulette result. Use the on-screen controls on touch devices.
- Pay winnings only. Leave original stakes out of your answer. Use the Chip tray to build applicable payouts from denominations or use Keypad for amounts. Changing entry method clears the current amount.
- Quick rules pauses play. Timed sessions advance after correct answers. Mistakes wait for you to continue while the clock runs. Decisions advance according to the correct ruling so a mistake does not corrupt the next step.
- Correct answers earn 10 XP outside review. Completing the ten-question daily sprint in three minutes earns a 150 XP bonus once per local day. Replays still earn normal question XP. A streak counts consecutive days with answers.
- Progress shows accuracy, history, milestones and up to 25 recent missed questions. Retry reuses the original situation and rules. Review answers count toward accuracy but do not give XP.
- Progress and preferences use browser storage. They are local to the browser, device and origin. They do not sync between the private site and the offline copy. Clearing site data or using private browsing can erase progress. The dealer profile has a reset option.

## Dealing practice

Open Blackjack and choose **Guided training** to practice calls and payouts or **Deal only** to work directly on the felt. The dealer sits nearest you. For a shortcut to the four card tables, select **Fast practice** on the training floor. On small screens this tab reads **Fast deal**.

1. Choose one to three seats for blackjack. Turn on the highlight for a walkthrough or switch it off to deal from memory.
2. Tap the receiving hand or drag the top card from the shoe to that hand. On a keyboard use 1–3 for the seats from left to right and D for the dealer. Tap the hidden hand to reveal it when due. A placement error leaves the card in the shoe.
3. Use automatic rounds for speed or choose manual rounds and press Enter to continue. Check cards per minute, placement errors and clean rounds at the end.

Baccarat uses its own third-card sequence. Three Card Poker alternates player and dealer for three passes. Dragon Tiger has two placements per round. Deal only handles outcomes automatically and has no quiz prompts.

**Blackjack Addition** always gives a playable hand of 21 or less, with aces adjusted as needed. Full blackjack rounds can still contain busts.

## Roulette math

In **Math Blitz**, select Multiply, Add / subtract or Mixed. Mixed draws about 80% multiplication and 10% each addition and subtraction. There are no division questions. Choose any combination of 35, 17, 11, 8 and 5, with bets of 1–5, 1–10 or 1–20 chips.

Math Blitz, Roulette Multipliers and Picture Bets can ask for Color, Cash or Both. In Both, enter the number of winning chips and then their cash value. For example, a split with 4 chips pays 4 × 17 = 68 color chips. At रु 1,000 each, enter 68 first and 68,000 next. Exclude the stake.

Table uses the base unit you entered. Currency picks a practice denomination for your currency. High value uses ten times the greater of the two. For a custom currency the table unit supplies the starting value.

## Casino School

Choose a lesson, read the dealer call and consider the situation before revealing the recommended response. Mark the lesson complete to record it on this browser. The nine lessons cover table etiquette, procedures and regulation. Check the jurisdiction shown with each reference and follow your venue’s approved procedures. External references need an internet connection.

## Training activities

| Table | Dealer tasks |
| --- | --- |
| Blackjack | Call totals for up to three seats, apply the soft 17 rule, compare naturals, settle hands right to left and pay winning players. |
| Baccarat | Handle naturals, apply the Player and Banker draw rules, call the winning result and calculate the winning wager. |
| Roulette | Mark the pocket, check active wagers one at a time and calculate payouts. Single and double zero are supported. |
| Three Card Poker | Check queen-high qualification, compare hands and settle ante, play and ante bonus. |
| Dragon Tiger | Compare ranks, settle ties and apply the half-loss rule on main wagers. |

The seven drills are Picture Bets, Math Blitz, Blackjack Addition, Chip Counting, Roulette Multipliers, Baccarat Totals and Blackjack Payouts. Picture Bets uses a three-by-three section of the layout with winning straight, split and corner stacks. Each marker shows a chip count. Example with a chip value of 5, three straight-up chips, four split chips and four corner chips gives (3 × 35 + 4 × 17 + 4 × 8) × 5 = 1,025.

## Scope and conventions

The simulator focuses on dealing order, arithmetic and rulings. It uses independent shuffled deals, simulated player behavior and selected wager types. Blackjack guests hit below 16. The dealer checks for a natural and uses the selected soft 17 rule. Splits, doubles, insurance and surrender are outside these scenarios. Baccarat includes a simplified zero-commission exercise and calculates exact commission without denomination rounding. Three Card Poker uses a single deck with both wagers placed. The roulette wheel artwork is decorative. The winning-number display is authoritative. Outside bets lose on green pockets. American five-number wagers pay 6 to 1. This is a practice implementation, and local house procedures can vary.

## Project files

| File | Purpose |
| --- | --- |
| dist/index.html | App shell |
| dist/engine.js | Pure deal generators, card evaluation, drawing, payouts, settings and daily drill list |
| dist/app.js | Training floor, game setup, rulebook, profile, progress and local persistence |
| dist/play.js | Session state, table views, input, timing, feedback, sound and review |
| dist/deal.js | Dealing controls, placement checks and speed statistics |
| dist/school.js | Casino School lessons, example calls, references and progress |
| dist/training.css | Fast practice, school and narrow-screen controls |
| dist/art.js | Custom SVG cards, symbols, interface icons and game art composition |
| dist/style.css and dist/play.css | Desktop and touch layouts |
| dist/assets/ | Rendered artwork, DM Sans font files and the SIL Open Font License |
| art/props.py | Optional Blender 4.3 source for the illustrated props |
| test.js, session-test.js and update-test.js | Repeatable Node.js tests for game rules, sessions, dealing, lessons and math |
| pack.py | Python standard-library utility to rebuild the offline copy and full ZIP |

To change rules, edit **dist/engine.js**, update corresponding descriptions and controls in **dist/app.js**, then run `node test.js`, `node session-test.js` and `node update-test.js`. Rebuild the portable file with `python3 pack.py`. Editing the source does not automatically update the already bundled HTML file.

To regenerate the rendered props, run `blender -b -t 8 -P art/props.py -- cup chip wheel symbols` in the project folder. Convert the matching PNG names into WebP using ImageMagick with quality 93 and put them in **dist/assets/**. The finished graphics are included, so this step is optional. Blender uses DejaVu fonts from the standard Debian font directory.

## Rule references

These reference examples informed the game logic. Use the settings and in-app Rulebook to see the active training conventions.

- [New York mini and midi baccarat, 9 NYCRR § 5324.21](https://www.law.cornell.edu/regulations/new-york/9-NYCRR-5324.21)
- [New York roulette, 9 NYCRR § 5324.4](https://www.law.cornell.edu/regulations/new-york/9-NYCRR-5324.4)
- [Pennsylvania Three Card Poker paytables, 58 Pa. Code § 649a.12](https://www.law.cornell.edu/regulations/pennsylvania/58-Pa-Code-SS-649a-12)
- [Queensland Casino Gaming Rule, blackjack schedule](https://www.publications.qld.gov.au/ckan-publications-attachments-prod/resources/b3bf8085-db9e-404f-b468-0216027d00e8/casino-gaming-rule-qld-24-december-2025.pdf)
