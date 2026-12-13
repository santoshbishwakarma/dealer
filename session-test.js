
// Exercise the state machine against a fake clock and a tiny DOM adapter.
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const fake={classList:{toggle(){},add(){},remove(){}},addEventListener(){},showModal(){},close(){}};
const nodes={};
let now=1000;
const env=vm.createContext({
  document:{addEventListener(){},querySelector(id){return nodes[id]||=(Object.assign({},fake))}},
  localStorage:{setItem(){},getItem(){return null}},window:{scrollTo(){}},
  performance:{now(){return now}},setInterval(){},clearInterval(){},setTimeout(){},clearTimeout(){},
  console,assert
});
for(const name of ['engine','art','app','school','deal','play'])vm.runInContext(fs.readFileSync('dist/'+name+'.js','utf8'),env);
const run=text=>vm.runInContext(text,env);
run('S().sound=false;S().currency="NPR";S().seats=3;S().wheel="double"');
for(const id of run('Object.keys(games)')){
  run(`handle("setup","${id}");length=5;mode='Practice';begin("${id}")`);
  for(let i=0;i<200&&!run('session.finished');i++){
    now+=1500;
    assert(!nodes['#root'].innerHTML.includes('undefined'));
    run('grade(String(session.q.answer));assert(session.last.ok);next()');
  }
  assert(run('session.finished && session.round===5 && session.correct===session.answers.length'));
}
run('level=1;mode="Practice";length=1;begin("chips");grade("0");next();assert(session.finished);playAction("retry");assert.equal(session.q.id,"chips");grade(String(session.q.answer));next();assert.equal(stats().mistakes.length,0)');
run('begin("daily")');
for(let i=0;i<10;i++){
  now+=2600;run('grade(String(session.q.answer));next()');
}
run('assert(session.finished&&session.xp===250);begin("daily")');
for(let i=0;i<10;i++)run('grade(String(session.q.answer));next()');
run('assert(session.finished&&session.xp===100);seconds=30;mode="Timed";begin("blitz");pause()');
now+=38000;
run('resume();tick();assert(!session.finished)');
now+=31000;
run('tick();assert(session.finished);mode="Endless";begin("payout");playAction("method","Chip tray");[1000,1000,200,50].forEach(refreshChips);assert.equal(session.input,"22.5");refreshChips("undo");assert.equal(session.input,"22");refreshChips("clear");assert.equal(session.input,"")');
run('finish("end");assert(!session);for(const id of Object.keys(referenceNames)){ruleTab=id;assert(rulebook().includes("<h3>"))}assert(progress().includes("100%"))');
console.log('PASS session transitions, retries, timing, daily bonus, progress, rulebook and chip controls.');

