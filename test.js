
const E=require('./dist/engine.js');
const assert=require('node:assert/strict');
const eq=assert.equal;
const rng=E.seeded(102013);
eq(E.blackjack([0,13,8]).total,21);
eq(E.blackjack([0,13,9]).total,12);
eq(E.blackjack([0,12]).natural,true);
eq(E.blackjack([0,0]).soft,true);
eq(E.drawBJ([0,5],'hit'),true);
eq(E.drawBJ([0,5],'stand'),false);
eq(E.drawBJ([9,6],'hit'),false);
eq(E.settleBJ([0,9],[5,4,9]),'Pay');
eq(E.settleBJ([9,9,6],[9,9,5]),'Collect');
eq(E.settleBJ([0,12],[10,0]),'Push');
eq(E.settleBJ([3,6,9],[0,9]),'Collect');
eq(E.settleBJ([12,6],[9,6]),'Push');
eq(E.settleBJ([8,8],[9,3,9]),'Pay');
eq(E.baccarat([12,11,9]),0);
eq(E.baccarat([8,8,7]),6);
const banker=['0123456789','0123456789','0123456789','012345679','234567','4567','67','','',''];
banker.forEach((row,t)=>{
  eq(E.drawBanker(t,null),t<=5);
  for(let c=0;c<10;c++)eq(E.drawBanker(t,c),row.includes(String(c)));
});
eq(E.poker([0,1,2]).kind,5);
eq(E.poker([0,1,15]).kind,3);
eq(E.poker([4,17,30]).kind,4);
eq(E.poker([1,5,9]).kind,2);
eq(E.poker([11,15,19]).qualifies,true);
eq(E.poker([10,15,19]).qualifies,false);
eq(E.poker([0,13,33]).score>E.poker([12,25,26]).score,true);
eq(E.poker([1,2,3]).score>E.poker([0,1,2]).score,true);
const combos=Array(6).fill(0);
for(let a=0;a<50;a++)for(let b=a+1;b<51;b++)for(let c=b+1;c<52;c++){
  const h=E.poker([a,b,c]);combos[h.kind]++;
  eq(h.score,E.poker([c,b,a]).score);
}
assert.deepEqual(combos,[16440,3744,1096,720,52,48]);
for(const american of [true,false]){
  for(const b of E.rouletteBets(american)){
    eq(new Set(b.nums).size,b.nums.length);
    eq(b.odds,b.nums.length===5?6:36/b.nums.length-1);
    if(!american)assert(!b.nums.includes('00'));
    assert(b.nums.every(n=>n==='00'||n>=0&&n<=36));
  }
}
let deals=0,count=0,zero=0,doubleZero=0;
for(let i=0;i<500;i++)for(let level=0;level<3;level++)for(const id of Object.keys(E.games)){
  const s={level,decks:i%2?8:1,seats:1+i%3,wheel:i%2?'double':'single',unit:[1,5,25,100,1000000][i%5],
    commission:[0,4,5][i%3],soft:i%2?'hit':'stand',natural:['3:2','6:5','1:1'][i%3],currency:'NPR',tie:i%2?8:9};
  const rows=E.deal(id,s,rng);
  deals++;
  assert(rows.length>=1);
  if(E.daily.includes(id))eq(rows.length,1);
  for(const q of rows){
    count++;
    assert(q.explain&&!q.explain.includes('undefined')&&!q.explain.includes('NaN'));
    if(!q.options)assert(Number.isFinite(q.answer)&&q.answer>=0&&Number(q.answer.toFixed(2))===q.answer);
    else if(Array.isArray(q.options))assert(q.options.includes(q.answer));
    const v=q.view;
    if(id==='picture'){
      let win=0;
      for(const b of v.bets){
        assert(b.nums.includes(v.n)&&b.nums.every(n=>n>=1&&n<=36));
        const k=Number.isInteger(b.x)+Number.isInteger(b.y);
        eq(b.nums.length,2**k);
        win+=b.count*([35,17,8][k]);
      }
      eq(q.answer,win*s.unit);
    }
    if(id==='chips')eq(q.answer,v.stacks.reduce((a,x)=>a+x.unit*x.count,0));
    if(id==='baccarat'&&q.currency){
      let [p,b]=v.hands.map(h=>h.cs.reduce((a,c)=>a+(c%13+1)%13*(c%13<9),0)%10);
      if(p!==b)eq(q.answer,p>b?v.hands[0].stake:v.hands[1].stake*(100-s.commission)/100);
    }
    if(id==='roulette'){
      if(q.options==='layout'){
        eq(q.answer,String(v.n));
        if(v.n===0)zero++;if(v.n==='00')doubleZero++;
      }else{
        const b=v.bets[v.idx];
        if(q.currency)eq(q.answer,b.stake*b.odds);
        else eq(q.answer,b.nums.includes(v.n)?'Pay':'Collect');
      }
    }
    if(id==='payout')eq(q.answer,v.hands[0].stake*[15,12,10][i%3]/10);
  }
}
assert(zero&&doubleZero);
console.log('PASS',deals,'rounds,',count,'prompts, all 22,100 three-card combinations and 110 Banker decisions.');

