
const assert=require('node:assert/strict'),E=require('./dist/engine.js'),fs=require('node:fs'),vm=require('node:vm');
const rng=E.seeded(238331);
const count={bj:0,deals:0,payouts:0};
const ops={'×':0,'+':0,'−':0};
let max=0;
const used=new Set();
for(let i=0;i<6000;i++){
  const cfg={decks:[1,2,6,8][i%4],level:i%3,seats:i%3+1,soft:i%2?'hit':'stand'};
  const q=E.deal('addition',cfg,rng)[0];
  const hand=q.view.hands[0].cs;
  let sum=hand.reduce((x,c)=>x+Math.min(10,c%13+1),0);
  if(sum<=11&&hand.some(c=>c%13===0))sum+=10;
  assert(sum<=21&&sum===q.answer);
  assert(!q.hint.includes('bust'));
  count.bj++;
  const seq=E.dealSequence(['blackjack','baccarat','poker','tiger'][i%4],cfg,rng);
  const hands=seq.names.map(()=>[]);
  for(const event of seq.steps){
    if(event.reveal){
      assert(hands[event.to].includes(-1));
      assert.equal(hands[event.to].length,event.values.length);
      hands[event.to]=event.values;
    }else hands[event.to].push(event.card);
  }
  const seen=hands.flat();assert(seen.every(c=>c>=0&&c<52));
  if(cfg.decks===1||i%4===2)assert.equal(new Set(seen).size,seen.length);
  if(i%4===0){
    const order=Array.from({length:cfg.seats+1},(_,n)=>n);
    assert.deepEqual(seq.steps.slice(0,order.length*2).map(e=>e.to),order.concat(order));
    assert.equal(seq.steps[order.length*2-1].card,-1);
    const dealer=hands.pop();
    assert(hands.every(h=>E.blackjack(h).total>=16||E.blackjack(dealer).natural));
    if(hands.some(h=>!E.blackjack(h).natural&&E.blackjack(h).total<=21))assert(!E.drawBJ(dealer,cfg.soft));
    for(const h of hands)assert(seq.summary.includes(E.settleBJ(h,dealer)));
  }else if(i%4===1){
    assert.deepEqual(seq.steps.slice(0,4).map(e=>e.to),[0,1,0,1]);
    const [p,b]=hands;
    const pt=E.baccarat(p.slice(0,2)),bt=E.baccarat(b.slice(0,2)),live=Math.max(pt,bt)<8;
    assert.equal(p.length,live&&pt<6?3:2);
    const rule=['0123456789','0123456789','0123456789','012345679','234567','4567','67',''];
    assert.equal(b.length,live&&(p.length===2?bt<6:rule[bt].includes(String(E.value(p[2])%10)))?3:2);
  }else if(i%4===2){
    assert.deepEqual(seq.steps.map(e=>e.to),[0,1,0,1,0,1,1]);
    assert(seq.steps[6].reveal);
  }else{
    assert.deepEqual(seq.steps.map(e=>e.to),[0,1]);
  }
  count.deals++;
  const cur=Object.keys(E.currencies)[i%Object.keys(E.currencies).length];
  const opts={...cfg,chipRange:['Currency','High value','Table'][i%3],unit:5,payType:'Both',currency:cur};
  for(const id of ['blitz','multiply','picture']){
    const rows=E.deal(id,opts,rng);
    assert.equal(rows.length,2);
    const [u,c]=rows,v=u.view;
    assert(!u.currency&&c.currency&&c.view.fromColor===u.answer);
    assert.equal(c.answer,u.answer*v.unit);
    assert.equal(v.unit,opts.chipRange==='Currency'?E.chipScale[cur]:opts.chipRange==='Table'?5:10*Math.max(5,E.chipScale[cur]));
    if(id!=='picture'){
      assert(Object.hasOwn(ops,v.op));
      assert(!v.text.includes('÷'));
      if(id==='blitz')ops[v.op]++;
      if(v.op==='×'){
        used.add(v.b);max=Math.max(max,v.a);
        assert(v.a>=1&&v.a<=20&&[35,17,11,8,5].includes(v.b));
        assert.equal(u.answer,v.a*v.b);
      }else {
        assert.equal(id,'blitz');
        assert(u.answer>=0);assert.equal(u.answer,v.op==='+'?v.a+v.b:v.a-v.b);
      }
    }
    count.payouts++;
  }
}
assert(ops['×']>4500&&ops['×']<5100&&ops['+']&&ops['−']);
assert.equal(max,20);assert.equal(used.size,5);
for(const b of [35,17,11,8,5]){
  for(const n of [5,10,20]){
    const [q]=E.deal('blitz',{focus:'Multiply',maxChips:n,factors:[b],currency:'NPR',chipRange:'High value'},()=>.999);
    assert.equal(q.answer,n*b*1000);
  }
}
const elements={},fake={addEventListener(){},classList:{toggle(){},add(){},remove(){}},showModal(){},close(){}};
let now=1000;
const storage={settings:{sound:false,seats:3,rapid:false,factors:[35,17,11,8,5,2]},stats:{xp:80,mistakes:[{id:'addition',answer:33},{id:'blitz',view:{text:'21 ÷ 3'}}]}};
const scope=vm.createContext({document:{addEventListener(){},querySelector(id){return elements[id]||={...fake}}},localStorage:{setItem(){},getItem(){return JSON.stringify(storage)}},window:{scrollTo(){}},performance:{now:()=>now},setInterval(){},clearInterval(){},setTimeout(){},clearTimeout(){},assert});
for(const file of ['engine','art','app','school','deal','play'])vm.runInContext(fs.readFileSync('dist/'+file+'.js','utf8'),scope);
const run=code=>vm.runInContext(code,scope);
run('assert.equal(stats().xp,80);assert.equal(stats().mistakes.length,0);assert.equal(S().factors.join(), "35,17,11,8,5");');
for(const id of ['blackjack','baccarat','tiger','poker']){
  run(`handle("fast","${id}");mode="Practice";length=1;handle("startDeal");assert.equal(session.step,0);placeCard(1);assert.equal(session.step,0);assert.equal(session.errors,1)`);
  for(let i=0;!run('session.done')&&i<40;i++){
    now+=500;run('placeCard(session.layout.steps[session.step].to)');
    assert(!elements['#root'].innerHTML.includes('class="choices"'));
  }
  run(`assert(session.done);assert(!session.table.flat().includes(-1));handle("dealNext");assert(session.finished);assert.equal(stats().dealLog.${id}.rounds,1);leave()`);
}
run('handle("fast","baccarat");handle("startDeal");placeCard(0);pause();');
now+=90000;run('resume();tick();assert(!session.finished);');now+=61000;run('tick();assert(session.finished);leave()');
run('handle("setup","blackjack");handle("start");assert(root.innerHTML.indexOf("Seat 1")<root.innerHTML.indexOf("Dealer</div>"));leave();');
run('handle("page","Casino School");for(let i=0;i<lessons.length;i++){handle("lesson",String(i));assert(root.innerHTML.includes(lessons[i].title));assert(!root.innerHTML.includes("undefined"));handle("learned");} assert.equal(stats().classes.length,9)');
run('handle("setup","blitz");handle("payType","Both");handle("focus","Multiply");handle("chipRange","High value");mode="Practice";length=1;handle("start");assert.equal(session.rows.length,2);grade(String(session.q.answer));next();grade(String(session.q.answer));next();assert(session.finished&&session.correct===2);leave();handle("startDaily");for(let i=0;i<10;i++){assert.equal(session.rows.length,1);grade(String(session.q.answer));next()}assert(session.finished);');
console.log('PASS 2.0, live hands / dealing sequences / payout pairs',count,'mixed operations',ops);

