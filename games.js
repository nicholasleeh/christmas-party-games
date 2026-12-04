window.addEventListener("error",e=>{try{const d=document.getElementById("err")||document.body.appendChild(Object.assign(document.createElement("div"),{id:"err"}));d.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:9;background:#1d1416;color:#fff;padding:12px 16px;border-radius:12px;font:15px/1.4 system-ui";d.textContent="Something went wrong: "+(e.message||"unknown error")+" (line "+(e.lineno||"?")+")"}catch(x){}});
{
const {TRIVIA,ITEMS,CARS}=window.GAME_DATA,STORE=window.GAME_STORE||"xmas26";
// Santa's Shopping Spree baskets: ITEMS is subround 1, ITEMS2 (optional) is subround 2. Dollar differences carry over.
const BASKETS=[ITEMS,window.GAME_DATA.ITEMS2].filter(b=>Array.isArray(b)&&b.length),NB=BASKETS.length;
const coTot=b=>Math.round(BASKETS[b].reduce((s,x)=>s+x[1],0)*100)/100;
const coNum=v=>parseFloat(String(v).replace(/[$,\s]/g,""));
const coAll=(st,b)=>st.shown[b]>=BASKETS[b].length;
const coRow=(st,b,k)=>{const v=coNum(st.guess[b][k]);return isNaN(v)?null:{v,d:Math.round(Math.abs(v-coTot(b))*100)/100}};
// running difference per team over revealed subrounds 0..upto; null if a revealed subround has no guess
const coRun=(st,upto,k)=>{let s=0;for(let b=0;b<=upto;b++){if(!coAll(st,b))continue;const x=coRow(st,b,k);if(!x)return null;s+=x.d}return Math.round(s*100)/100};
const coRank=(st,upto)=>{const g=st.teams.map((_,k)=>({k,d:coRun(st,upto,k)})).filter(x=>x.d!=null).sort((a,b)=>a.d-b.d);return g.map(x=>({...x,place:g.findIndex(y=>y.d===x.d)+1}))};
const CORULES=NB>1?[`Two subrounds, with ${BASKETS[0].length} everyday holiday items in each basket.`,"For each basket, your team guesses the price of all the items added together.","You have 90 seconds to agree on your team's total. Give it to the host before any prices are revealed.","We reveal the prices one at a time. How far off you were, over or under, is your dollar difference.","Your difference carries over! After both subrounds, the team with the smallest combined difference wins, then 2nd, 3rd and so on."]
 :["We'll show five everyday holiday items.","Each team guesses the price of all five added together.","You have 90 seconds to agree on your team's total.","When time's up, give the host your total before any prices are revealed.","We reveal the prices one at a time. Closest total wins, then 2nd, 3rd and so on."];
// Car drawings: side view, front to the right. body = car shape, win = windows, wx = wheel centres, front/back = light positions
// Car drawings: side view, front to the right. body = car shape, win = windows, wx = wheel centres, front/back = light positions
const CARSHAPE={
 prius:{body:"M22 112 Q22 96 40 92 L88 86 Q118 50 160 46 Q200 46 232 72 L262 96 Q276 100 276 112 L276 120 Q276 126 270 126 L28 126 Q22 126 22 118Z",win:"M98 86 Q122 60 156 55 L156 86Z M164 55 Q196 57 220 78 L228 86 L164 86Z",wx:[78,226],front:[262,100],back:[24,100],line:"M160 90 L160 120"},
 suv:{body:"M20 114 Q20 92 40 88 L72 86 L96 48 Q100 42 110 42 L222 42 Q232 42 238 50 L262 86 Q280 90 280 108 L280 120 Q280 126 274 126 L26 126 Q20 126 20 120Z",win:"M86 86 L104 52 L150 52 L150 86Z M158 52 L216 52 Q224 52 228 58 L246 86 L158 86Z",wx:[76,228],front:[266,94],back:[22,94],line:"M154 90 L154 120"},
 van:{body:"M18 116 Q18 50 34 44 L196 40 Q214 40 228 54 L258 84 Q282 90 282 108 L282 120 Q282 126 276 126 L24 126 Q18 126 18 120Z",win:"M32 52 L90 50 L90 84 L30 84Z M98 50 L170 48 L170 84 L98 84Z M178 48 L200 48 Q210 48 218 56 L240 84 L178 84Z",wx:[70,232],front:[268,92],back:[20,92],line:"M96 88 L96 122 M174 88 L174 122"},
 box:{body:"M30 114 Q30 92 40 90 L52 88 L58 30 Q60 22 70 22 L200 22 Q210 22 214 30 L238 84 Q268 90 268 108 L268 120 Q268 126 262 126 L36 126 Q30 126 30 120Z",win:"M62 84 L68 32 L136 32 L136 84Z M144 32 L198 32 Q206 32 209 38 L226 84 L144 84Z",wx:[82,220],front:[254,96],back:[32,96],line:"M140 88 L140 120"},
 truck:{body:"M14 72 L128 72 L128 66 L150 36 Q154 32 162 32 L206 32 Q214 32 218 40 L236 70 L272 74 Q286 76 286 92 L286 120 Q286 126 280 126 L20 126 Q14 126 14 120Z",win:"M140 66 L157 40 L180 40 L180 66Z M188 40 L206 40 Q212 40 215 45 L228 66 L188 66Z",wx:[62,240],front:[272,86],back:[16,82],line:"M128 72 L128 122 M184 70 L184 120"}
};
function carSVG(k,cls){const c=CARS[k],p=CARSHAPE[c.art];
 return`<svg class="${cls||"carart"}" viewBox="0 0 300 160" role="img" aria-label="${esc(c.cname+" "+c.car)}"><ellipse cx="150" cy="142" rx="136" ry="9" fill="#00000018"/>
 <path d="${p.body}" fill="${c.col}" stroke="${c.sh}" stroke-width="3" stroke-linejoin="round"/>
 <path d="${p.win}" fill="#cfe2ee" stroke="${c.sh}" stroke-width="2" stroke-linejoin="round"/>
 <path d="${p.line}" stroke="${c.sh}" stroke-width="2" fill="none" opacity=".7"/>
 <rect x="${p.front[0]-6}" y="${p.front[1]}" width="14" height="8" rx="3" fill="#f2c14e"/><rect x="${p.back[0]-2}" y="${p.back[1]}" width="8" height="10" rx="2" fill="#c8102e"/>
 ${p.wx.map(x=>`<circle cx="${x}" cy="126" r="22" fill="#1d1416"/><circle cx="${x}" cy="126" r="10" fill="#c9ced3"/><circle cx="${x}" cy="126" r="3" fill="#6b7177"/>`).join("")}</svg>`}
const carPic=(k,cls)=>{const c=CARS[k];if(!c.img)return`<figure class="${cls||"carpic"} drawn">${carSVG(k)}</figure>`;return`<figure class="${cls||"carpic"}"><img src="${esc(c.img)}" alt="${esc(c.cname+" "+c.car)}">${c.credit?`<figcaption>${esc(c.credit)}</figcaption>`:""}</figure>`};
// One Away numbers: 5 digits (prices padded with 0), every digit exactly 1 higher or lower, wrapping 9<->0; shown number never starts with 0
const ACT5=act=>String(act).padStart(5,"0");
const okGiven=(act,g)=>{const a=ACT5(act);return typeof g==="string"&&g.length===5&&/^\d{5}$/.test(g)&&g[0]!=="0"&&[...g].every((d,i)=>{const x=(+d-+a[i]+10)%10;return x===1||x===9})};
const makeGiven=act=>[...ACT5(act)].map((d,i)=>{d=+d;const o=[(d+9)%10,(d+1)%10].filter(x=>!(i===0&&x===0));return o[Math.floor(Math.random()*o.length)]}).join("");
const newFace=(d,v)=>`<div class="face nf ${v||""}">${v==="up"?(+d+1)%10:v==="down"?(+d+9)%10:""}</div>`;
const isPerm=(a,n)=>Array.isArray(a)&&a.length===n&&new Set(a).size===n&&a.every(v=>Number.isInteger(v)&&v>=0&&v<n);
const shuffled=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const dirOf=(a,g)=>(+g+1)%10===+a?"up":"down";
const givenFor=(st,k)=>okGiven(CARS[k].act,st.given&&st.given[k])?st.given[k]:[...ACT5(CARS[k].act)].map((d,i)=>{const u=(+d+1)%10;return i===0&&u===0?(+d+9)%10:u}).join("");
const STEPS=[
 {v:"teams",tab:"Teams",n:"0",t:"Make 5 teams",b:["Split everyone up by birthday month and name the teams below."],teams:1},
 {v:"trivia-rules",tab:"1. Jingle Brains rules",n:"1",t:"Jingle Brains",rules:1,b:["There are 10 questions, each with four choices: A, B, C or D.","Each team gets four cards: A, B, C and D.","The 15-second clock starts as soon as each question appears. Agree on an answer. When time's up, hold up your card.","After each question we reveal the answer. Every correct answer is 1 point.","Most points picks gifts first.","Ties are settled with a tiebreaker: no cards. Raise your hand first to answer."]},
 {v:"trivia",tab:"Jingle Brains questions",n:"1",t:"Jingle Brains",b:["Mark which teams got each question right. The final tally ranks the teams."],go:"trivia",g:"trivia"},
 {v:"gifts",tab:"Pick gifts",s:"Gifts",t:"Pick gifts",b:["Jingle Brains winner picks first, then the next team, down to last place.","Everyone opens their gift."],from:"trivia",k:"order"},
 {v:"freethrow-rules",tab:"2. Snowball Showdown rules",n:"2",t:"Snowball Showdown",rules:1,b:["Teams circle up around the center, evenly spaced, with a standing table in the middle.","Make your snowballs from the wrapping paper you just unwrapped from your gifts. We won't hand out extra paper.","Every team throws 10 snowballs.","Teams take turns throwing, in order.","The team with the most snowballs left on the table wins."]},
 {v:"freethrow",tab:"Snowball Showdown",n:"2",t:"Snowball Showdown",b:["Teams circle up around the center, evenly spaced, with a standing table in the middle.","Make your snowballs from the wrapping paper you just unwrapped from your gifts. We won't hand out extra paper.","Every team throws 10 snowballs.","Teams take turns throwing, in order.","The team with the most snowballs left on the table wins."],go:"freethrow",g:"freethrow"},
 {v:"swap1",tab:"Swap",s:"Swap",t:"Winner swaps with last place",b:["The winning team trades gifts with the last-place team."],from:"freethrow",k:"last"},
 {v:"checkout-rules",tab:"3. Santa's Shopping Spree rules",n:"3",t:"Santa's Shopping Spree",rules:1,b:CORULES},
 {v:"checkout",tab:"Santa's Shopping Spree",n:"3",t:"Santa's Shopping Spree",b:["Santa's Shopping Spree: every team guesses the total of five items."],go:"checkout",g:"checkout"},
 {v:"swap2",tab:"Swap",s:"Swap",t:"Pick-a-team swap",b:["1st place: pick any team and trade gifts with them.","2nd place: pick any team that hasn't swapped yet and trade with them."],from:"checkout",k:"pick"},
 {v:"oneaway-rules",tab:"4. Sleigh Ride Price Guess rules",n:"4",t:"Sleigh Ride Price Guess",rules:1,b:[`Five cars: ${CARS.map(c=>c.who+"'s").join(", ").replace(/, ([^,]*)$/," and $1")}. The cars come up in a random order, and each team is drawn at random to guess one car.`,"Before the game starts, each team picks one representative. When your car comes up, your representative comes up to make the calls.","You'll see a price where every digit is one away from the car's real price.","For each digit, call higher or lower.","Digits wrap around: one above 9 is 0, and one below 0 is 9.","The team whose representative calls the most digits right wins."]},
 {v:"one-away",tab:"Sleigh Ride Price Guess",n:"4",t:"Sleigh Ride Price Guess",b:["Sleigh Ride Price Guess: call each digit of the car's price up or down."],go:"one-away",g:"oneaway"},
 {v:"swap3",tab:"Swap",s:"Swap",t:"Pick-a-team swap",b:["Same rules as the last swap."],from:"oneaway",k:"pick"},
 {v:"snowhead-rules",tab:"5. Don't Drop the Snow rules",n:"5",t:"Don't Drop the Snow",rules:1,b:["Everyone puts snow (a tissue) on their head. No hands!","Watch the screen and do each action as it comes up. The leader at the front does it with you.","If your snow falls off, you're out. Sit down and cheer on your team.","After the six actions comes the finale: a 30-second snow battle. Try to knock the snow off other teams' heads, but if yours falls off while you try, you're out.","The team with the most members still wearing their snow at the end wins."]},
 {v:"snowhead",tab:"Don't Drop the Snow",n:"5",t:"Don't Drop the Snow",b:["Everyone puts snow (a tissue) on their head. No hands!","Watch the screen and do each action as it comes up. The leader at the front does it with you.","If your snow falls off, you're out. Sit down and cheer on your team.","After the six actions comes the finale: a 30-second snow battle. Try to knock the snow off other teams' heads, but if yours falls off while you try, you're out.","The team with the most members still wearing their snow at the end wins."],go:"snowhead",g:"snowhead"},
 {v:"swap4",tab:"Swap",s:"Swap",t:"Free-for-all swap",b:["Everyone on the winning team can trade gifts with anyone on any other team."],from:"snowhead",k:"winner"},
 {v:"thanks",tab:"Thanks!",t:"Thanks for playing!",g:"thanks"}
];
const GK=["trivia","freethrow","checkout","oneaway","snowhead"];
const GNAME={trivia:"Jingle Brains",freethrow:"Snowball Showdown",checkout:"Santa's Shopping Spree",oneaway:"Sleigh Ride Price Guess",snowhead:"Don't Drop the Snow"};
const DEF={teams:["Jan–Feb","Mar–Apr","May–Jun","Jul–Sep","Oct–Dec"].map(n=>({n,p:0})),q:0,rev:{},done:{},rank:{},correct:{},given:{},snow:[null,null,null,null,null],tvg:"trivia",guess:BASKETS.map(()=>["","","","",""]),shown:BASKETS.map(()=>0),sub:0,car:0,calls:{},carRev:{},tv:null,game:0,act:null,surv:[null,null,null,null,null],view:"teams"};
const VIEWS=STEPS.map(x=>x.v);
let HOST=window.MODE!=="tv";
let S;
try{S=Object.assign(structuredClone(DEF),JSON.parse(localStorage.getItem(STORE)||"{}"))}catch(e){S=structuredClone(DEF)}
// saved progress from before subrounds (or a different basket count): reshape Shopping Spree fields
{const g=Array.isArray(S.guess)?S.guess:[],gg=g.some(Array.isArray)?g:[g];
 S.guess=BASKETS.map((_,b)=>[0,1,2,3,4].map(i=>Array.isArray(gg[b])&&gg[b][i]!=null?String(gg[b][i]):""));
 S.shown=BASKETS.map((B,b)=>{const v=Array.isArray(S.shown)?S.shown[b]:(b?0:S.shown);return Number.isInteger(v)?Math.max(0,Math.min(B.length,v)):0});
 S.sub=Number.isInteger(S.sub)?Math.max(0,Math.min(NB-1,S.sub)):0}

// link to the TV window: BroadcastChannel + localStorage (same browser)
const QSEC=15,SWSEC=60,COSEC=90;let AUTO=false;
let room=null,bc=null,TM={id:0,end:0,dur:QSEC,left:QSEC,onTick:null,tag:""};
try{bc=new BroadcastChannel(STORE)}catch(e){}
const SID=Math.random().toString(36).slice(2);let SEQ=0,ACT=0;
const payload=()=>({sid:SID,seq:++SEQ,act:ACT,st:S,tm:{run:!!TM.id,left:TM.id?Math.max(0,TM.end-Date.now()):TM.left*1000,dur:TM.dur,tag:TM.tag}});
const push=()=>{if(!HOST)return;const p=payload();try{bc&&bc.postMessage(p)}catch(e){}
 try{localStorage.setItem(STORE+"-live",JSON.stringify(p))}catch(e){}};
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}ACT=Date.now();push()};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// hidden price keeps its shape so people know how many digits: $1,750.00 -> $?,???.??
const hidMoney=v=>money(v).replace(/\d/g,"?");
const money=v=>"$"+v.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const $=id=>document.getElementById(id);
const main=$("main");

// festive banner: a lit pine garland with ornaments and bows, drawn to the banner's real width so nothing is cut off
const BULBS=["#ff4d5e","#ffd34d","#4db8ff","#5be38a","#fff4c2"],ORNS=["#f2c14e","#ffffff","#1a7a46","#c8102e","#4db8ff"];
function festoon(svg){const W=Math.max(320,Math.round(svg.getBoundingClientRect().width)),H=+svg.dataset.h||70,n=Math.max(3,Math.round(W/250)),sw=W/n,top=7,sag=H*.36,r=H*.13;
 const pt=(x0,t)=>[x0+sw*t,(1-t)*(1-t)*top+2*(1-t)*t*(top+2*sag)+t*t*top];
 let pine="",lights="",orns="",bows="",k=0;
 for(let i=0;i<n;i++){const x0=i*sw,d=`M${x0-2} ${top} Q${x0+sw/2} ${top+2*sag} ${x0+sw+2} ${top}`;
  pine+=`<path d="${d}" stroke="#0b3f25" stroke-width="13"/><path d="${d}" stroke="#17633a" stroke-width="16" stroke-dasharray="2 3"/><path d="${d}" stroke="#2f8a52" stroke-width="7" stroke-dasharray="1 5"/>`;
  [.14,.32,.68,.86].forEach(t=>{const[x,y]=pt(x0,t),c=BULBS[k%BULBS.length],a=(k%2?14:-14);k++;
   lights+=`<g transform="translate(${x.toFixed(1)} ${(y+4).toFixed(1)}) rotate(${a})"><rect x="-2.6" y="-1" width="5.2" height="5" rx="1" fill="#333"/><ellipse class="bulb" style="--c:${c};animation-delay:${(k*.37)%2.4}s" cx="0" cy="${4+H*.07}" rx="${H*.045}" ry="${H*.075}" fill="${c}"/></g>`});
  const[ox,oy]=pt(x0,.5),c=ORNS[i%ORNS.length],cy=oy+12+r;
  orns+=`<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy+8}" stroke="#d9b24a" stroke-width="1.5"/><rect x="${ox-r*.35}" y="${oy+7}" width="${r*.7}" height="${r*.45}" rx="1.5" fill="#d9b24a"/><circle cx="${ox}" cy="${cy}" r="${r}" fill="${c}" stroke="#0002"/><circle cx="${ox}" cy="${cy}" r="${r}" fill="url(#shine)"/>`}
 for(let i=0;i<=n;i++){const x=i*sw,s=H*.1;bows+=`<g transform="translate(${x} ${top+1})"><path d="M0 0 C${-s*1.6} ${-s} ${-s*1.8} ${s*.9} 0 0 C${s*1.6} ${-s} ${s*1.8} ${s*.9} 0 0Z" fill="#c8102e" stroke="#7d0b1f" stroke-width="1"/><path d="M0 0 L${-s*.7} ${s*1.9} M0 0 L${s*.7} ${s*1.9}" stroke="#c8102e" stroke-width="${s*.45}" stroke-linecap="round"/><circle r="${s*.32}" fill="#f2c14e"/></g>`}
 svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.style.height=H+"px";
 svg.innerHTML=`<g fill="none" stroke-linecap="round">${pine}</g>${lights}${orns}${bows}`}
const drawBanners=()=>{document.querySelectorAll(".festoon").forEach(f=>{if(f.getBoundingClientRect().width)festoon(f)})};
drawBanners();
{let rq=0;addEventListener("resize",()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(drawBanners)})}

// audio chime at time-up
let ac=null,MUTED=localStorage.getItem(STORE+"-mute")==="1";
const beep=()=>{if(MUTED||!HOST)return;try{ac=ac||new AudioContext();[0,.18,.36].forEach((d,i)=>{const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=[784,988,1319][i];v.gain.setValueAtTime(.2,ac.currentTime+d);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d+.4);o.connect(v).connect(ac.destination);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.45)})}catch(e){}};

// shared timer
const stopTimer=()=>{const was=TM.id;clearInterval(TM.id);TM.id=0;if(was)push()};
const startTimer=(sec,onTick,tag)=>{stopTimer();try{ac=ac||new AudioContext();ac.resume()}catch(e){}
 TM.dur=sec;TM.end=Date.now()+sec*1000;TM.onTick=onTick;TM.tag=tag||"";setTimeout(push,0);
 const tick=()=>{TM.left=Math.max(0,Math.ceil((TM.end-Date.now())/1000));TM.onTick&&TM.onTick(TM.left,TM.dur);if(!TM.left){stopTimer();beep()}};
 tick();TM.id=setInterval(tick,250)};

// results rankings
const tn=(st,i)=>st.teams[i]?.n||("Team "+(i+1));
const place=n=>n+(["st","nd","rd"][n-1]||"th");
function swapLines(st,s){const r=st.rank[s.from]||[],full=r.length>=st.teams.length;
 if(!r.length)return[`Waiting for the ${GNAME[s.from]} results.`];
 if(s.k==="order")return[`Pick order: ${r.map((i,n)=>`${n+1}. ${tn(st,i)}`).join(", ")}`+(full?"":" …")];
 if(s.k==="last")return full?[`${tn(st,r[0])} trades gifts with ${tn(st,r[r.length-1])}`]:[`Winner: ${tn(st,r[0])}. Last place not ranked yet.`];
 if(s.k==="pick")return[`1st: ${tn(st,r[0])} picks any team`].concat(r[1]!=null?[`2nd: ${tn(st,r[1])} picks a team that hasn't swapped`]:[]);
 if(s.k==="winner")return[`${tn(st,r[0])}: everyone can trade with anyone on another team`];
 return[]}
function rankHTML(g){const r=S.rank[g]||[],left=S.teams.map((t,i)=>i).filter(i=>!r.includes(i)),onTv=S.tv==="results"&&S.tvg===g;
 return`<div class="rank" data-rank="${g}"><p class="rk-h"><b>Results: ${esc(GNAME[g])}</b> <span class="muted">${left.length?"Tap teams in finishing order, winner first.":"Ranking complete."}</span></p>
 ${r.length?`<ol class="placed">${r.map((i,n)=>`<li><i>${place(n+1)}</i>${esc(tn(S,i))}</li>`).join("")}</ol>`:""}
 <div class="row">${left.map(i=>`<button class="ghost" data-rk="${g}" data-t="${i}">${esc(tn(S,i))}</button>`).join("")}
 ${r.length?`<button class="ghost" data-rkundo="${g}">Undo</button><button class="ghost" data-rkclr="${g}">Clear</button>`:""}
 <button class="gold" data-rktv="${g}">${onTv?"Back to the game on TV":"Show results on TV"}</button></div></div>`}
function refreshRanks(){main.querySelectorAll("[data-rank]").forEach(el=>{el.outerHTML=rankHTML(el.dataset.rank)});
 main.querySelectorAll("[data-who]").forEach(el=>{el.innerHTML=swapLines(S,STEPS[+el.dataset.who]).map(esc).join("<br>")})}

// views
const V={};
const stepView=i=>()=>{const s=STEPS[i];
 main.innerHTML=`<div class="stepview">${s.rules?`<p class="kicker">How to play</p>`:""}<div class="step${s.s?" swap":""}"><div class="n">${s.n??s.s}</div><div><h3>${esc(s.t)}</h3><ul>${s.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  ${s.from?`<p class="who" data-who="${i}">${swapLines(S,s).map(esc).join("<br>")}</p>`:""}
  ${s.teams?`<div class="tnames">${S.teams.map((t,k)=>`<input id="tn${k}" value="${esc(t.n)}" aria-label="Team ${k+1} name">`).join("")}</div>
   <p class="note">Names start as suggested birthday-month groups. Results and progress are saved in this browser.</p>`:""}
  ${s.s==="Swap"?`<div class="gclock swclock"><span class="t" id="swt">${fmt(SWSEC)}</span><button id="swGo">Restart ${SWSEC}s</button><button class="ghost" id="swStop">Stop</button></div>`:""}</div></div>
 ${s.from?rankHTML(s.from):""}
 ${s.teams?`<div class="row" style="margin-top:20px"><button class="ghost" id="reset">Reset everything for a new party</button></div>`:""}</div>`;
 if(s.s==="Swap"){const el=$("swt"),paint=l=>{el.textContent=fmt(l);el.classList.toggle("out",!l)};
  $("swGo").onclick=()=>startTimer(SWSEC,paint,"swap");$("swStop").onclick=stopTimer;
  if(AUTO)startTimer(SWSEC,paint,"swap")}
};
STEPS.forEach((s,i)=>{if(!s.g)V[s.v]=stepView(i)});
main.addEventListener("change",e=>{const d=e.target.dataset;
 if(d.done){S.done[d.done]=e.target.checked;save();route()}
 const m=e.target.id.match(/^tn(\d)$/);if(m){S.teams[+m[1]].n=e.target.value.trim()||("Team "+(+m[1]+1));save();refreshRanks()}
});
main.addEventListener("input",e=>{if(/^g\d$/.test(e.target.id)){S.guess[S.sub][+e.target.id[1]]=e.target.value;save();V.checkoutRank()}});

const REG=TRIVIA.filter(q=>!q.tb).length,TALLY=-2;
function tally(st){const c=st.correct||{};
 const rows=st.teams.map((t,k)=>{let pts=0,tb=0;TRIVIA.forEach((q,i)=>{if((c[i]||[]).includes(k)){if(q.tb)tb++;else pts++}});return{k,pts,tb}});
 rows.sort((a,b)=>b.pts-a.pts||b.tb-a.tb||a.k-b.k);
 rows.forEach((r,n)=>{r.place=rows.findIndex(x=>x.pts===r.pts&&x.tb===r.tb)+1;r.tie=rows.filter(x=>x.pts===r.pts&&x.tb===r.tb).length>1});
 return rows}
const tallyRows=(st,rows)=>rows.map(r=>`<div class="${r.place===1?"first":""}"><i>${place(r.place)}</i><span>${esc(tn(st,r.k))}${r.tie?' <small class="tie">tied</small>':""}</span><b>${r.pts}${r.tb?` <small>+${r.tb} TB</small>`:""}</b></div>`).join("");
V.trivia=()=>{
 const i=S.q,L="ABCD";
 const nav=`<div class="row" style="justify-content:center"><button class="ghost" id="prev" ${i===0?"disabled":""}>Previous</button><button class="ghost" id="next" ${i===TALLY?"disabled":""}>${i===REG-1||TRIVIA[i]?.tb?"Final tally":"Next question"}</button></div>
  <div class="dots" aria-label="Jump to question">${TRIVIA.map((q,k)=>q.tb?"":`<button class="${k===i?"on":""}" data-q="${k}" aria-label="Question ${k+1}">${k+1}</button>`).join("")}<button class="tb ${i===TALLY?"on":""}" data-q="${TALLY}">Tally</button></div>`;
 if(i===TALLY){const rows=tally(S);S.rank.trivia=rows.map(r=>r.k);save();const tied=rows.some(r=>r.tie);
  main.innerHTML=`<div class="stage"><div><p class="kicker">Final tally</p><h2 style="font-size:clamp(30px,3.6vw,44px);margin-bottom:14px">Jingle Brains standings</h2>
   <div class="picks host">${tallyRows(S,rows)}</div>
   <p class="note">${tied?"Teams are tied. Play a tiebreaker, mark who got it right, then come back here.":"No ties. This order is now the trivia result and sets the gift-pick order."}</p>
   <div class="row">${TRIVIA.map((q,k)=>q.tb?`<button class="${tied?"gold":"ghost"}" data-q="${k}">Tiebreaker ${k-REG+1}</button>`:"").join("")}</div></div>
   <div class="side">${nav}</div></div><div style="margin-top:24px">${rankHTML("trivia")}</div>`;
 }else{const Q=TRIVIA[i],rev=!!S.rev[i],cor=S.correct[i]||[];
 main.innerHTML=`<div class="stage"><div>
  <p class="kicker">${Q.tb?`Tiebreaker ${i-REG+1}`:`Question ${i+1} of ${REG}`}</p>
  <div class="qcard"><h2>${esc(Q.q)}</h2></div>
  ${Q.o?`<div class="opts">${Q.o.map((o,k)=>`<div class="opt${rev?(k===Q.a?" right":" wrong"):""}"><b>${L[k]}</b><span>${esc(o)}</span></div>`).join("")}</div>`
       :`<div class="open" ${rev?"":"hidden"}>${esc(Q.open)}</div>${rev?"":`<p class="muted">Tiebreaker: no cards. First hand up answers. Mark the team that gets it right.</p>`}`}
  <div class="cor"><b>Who got it right?</b>${S.teams.map((t,k)=>`<button class="${cor.includes(k)?"on":""}" data-cor="${k}" aria-pressed="${cor.includes(k)}">${cor.includes(k)?"✓ ":""}${esc(t.n)}</button>`).join("")}</div>
 </div>
 <div class="side">
  <svg class="clock" id="clk" viewBox="0 0 200 200" role="img" aria-label="Countdown"><circle class="trk" cx="100" cy="100" r="86" fill="none" stroke-width="18"/><circle class="arc" id="arc" cx="100" cy="100" r="86" fill="none" stroke-width="18" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="540.4" stroke-dashoffset="0"/><text x="100" y="100" text-anchor="middle" dominant-baseline="central" id="tnum">${QSEC}</text></svg>
  <div class="row" style="justify-content:center"><button id="go30">Restart ${QSEC}s</button><button class="gold" id="reveal">${rev?"Hide answer":"Reveal answer"}</button></div>
  ${nav}
 </div></div>`;
 const paint=(l,d)=>{$("tnum")&&($("tnum").textContent=l);$("arc")&&$("arc").setAttribute("stroke-dashoffset",540.4*(1-l/d));$("clk")&&$("clk").classList.toggle("out",!l)};
 paint(QSEC,QSEC);
 $("go30").onclick=()=>startTimer(QSEC,paint,"trivia");
 if(AUTO&&!rev)startTimer(QSEC,paint,"trivia");
 $("reveal").onclick=()=>{S.rev[i]=!rev;save();stopTimer();V.trivia()};
 main.querySelectorAll("[data-cor]").forEach(b=>b.onclick=()=>{const k=+b.dataset.cor,a=S.correct[i]=S.correct[i]||[];const at=a.indexOf(k);if(at<0)a.push(k);else a.splice(at,1);save();
  const on=a.includes(k);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.textContent=(on?"✓ ":"")+tn(S,k)});
 }
 const go=q=>{S.q=q;save();stopTimer();AUTO=true;V.trivia();AUTO=false};
 $("prev").onclick=()=>go(i===TALLY?REG-1:TRIVIA[i].tb?TALLY:i-1);
 $("next").onclick=()=>go(i===REG-1||TRIVIA[i]?.tb?TALLY:i+1);
 main.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>go(+b.dataset.q));
};

V.checkout=()=>{
 const b=S.sub,IT=BASKETS[b],total=coTot(b),n=S.shown[b],all=n>=IT.length,last=b===NB-1,done=BASKETS.every((_,j)=>coAll(S,j));
 main.innerHTML=`<div class="pr"><div>
  <p class="kicker">Round 3${NB>1?` · Subround ${b+1} of ${NB}`:""}</p><h2 style="font-size:clamp(30px,3.6vw,44px)">Santa's Shopping Spree</h2>
  ${NB>1?`<div class="row subs" style="margin:6px 0 10px">${BASKETS.map((_,j)=>`<button class="${j===b?"gold":"ghost"}" data-sub="${j}" aria-pressed="${j===b}">Subround ${j+1}</button>`).join("")}</div>`:""}
  <p class="muted">${NB>1?"Every team guesses the total of this basket. Dollar differences carry over: smallest combined difference after both subrounds wins.":"Every team guesses the price of all five items added together. Closest total wins, then 2nd, 3rd, 4th."}</p>
  <div class="tags">${IT.map((x,k)=>`<div class="tag${k<n?"":" hide"}"><img src="${esc(x[2])}" alt=""${x[3]==="photo"?' class="ph"':""}><span>${esc(x[0])}</span><span class="p">${k<n?money(x[1]):hidMoney(x[1])}</span></div>`).join("")}
   <div class="tag total${all?"":" hide"}"><i></i><span>Total</span><span class="p">${all?money(total):hidMoney(total)}</span></div></div>
  <div class="row" style="margin-top:14px"><button class="gold" id="nextItem" ${all?"disabled":""}>Reveal next price</button><button class="ghost" id="allItems" ${all?"disabled":""}>Reveal all</button><button class="ghost" id="hideItems" ${n?"":"disabled"}>Hide prices</button>${NB>1&&all&&!last?`<button class="gold" id="nextSub">Next: subround ${b+2}</button>`:""}</div>
 </div><div>
  <div class="gclock" style="margin-bottom:14px"><span class="t" id="cot">${fmt(COSEC)}</span><button id="coGo">Restart ${COSEC}s</button><button class="ghost" id="coStop">Stop</button></div>
  <h3 style="font-size:24px;margin-bottom:6px">Team guesses${NB>1?`, subround ${b+1}`:""}</h3>
  <div id="glist">${S.teams.map((t,k)=>`<div class="guess"><label for="g${k}"><b>${esc(t.n)}</b></label><input id="g${k}" inputmode="decimal" placeholder="$0.00" value="${esc(S.guess[b][k]||"")}"><span class="rk" id="rk${k}"></span><span class="off" id="of${k}"></span></div>`).join("")}</div>
  <p class="note">${NB>1?"Rankings use the combined difference so far, and appear once every price in this basket is revealed.":"Rankings appear once every price is revealed."}</p>
  ${done?`<button class="ghost" id="autoRank">Use ${NB>1?"the combined":"these"} rankings as the results</button>`:""}
 </div></div><div style="margin-top:24px">${rankHTML("checkout")}</div>`;
 const paint=l=>{const el=$("cot");if(el){el.textContent=fmt(l);el.classList.toggle("out",!l)}};
 if(TM.id&&TM.tag==="checkout")paint(TM.left);
 $("coGo").onclick=()=>startTimer(COSEC,paint,"checkout");$("coStop").onclick=stopTimer;
 if(AUTO&&!n)startTimer(COSEC,paint,"checkout");
 const goSub=j=>{if(j===S.sub)return;S.sub=j;stopTimer();save();AUTO=!S.shown[j];V.checkout();AUTO=false};
 main.querySelectorAll("[data-sub]").forEach(x=>x.onclick=()=>goSub(+x.dataset.sub));
 if($("nextSub"))$("nextSub").onclick=()=>goSub(b+1);
 $("nextItem").onclick=()=>{S.shown[b]++;save();V.checkout()};
 $("allItems").onclick=()=>{S.shown[b]=IT.length;save();V.checkout()};
 $("hideItems").onclick=()=>{S.shown[b]=0;save();V.checkout()};
 if($("autoRank"))$("autoRank").onclick=()=>{S.rank.checkout=ranks(S).map(x=>x.k);save();refreshRanks()};
 V.checkoutRank();
};
V.checkoutRank=()=>{if(!$("glist"))return;
 const b=S.sub,total=coTot(b);
 S.teams.forEach((t,k)=>{$("rk"+k).textContent="";$("of"+k).textContent=""});
 if(!coAll(S,b))return;
 const r=coRank(S,b);
 S.teams.forEach((t,k)=>{const x=coRow(S,b,k);if(!x)return;const run=coRun(S,b,k);
  $("of"+k).textContent=money(x.d)+(x.v>total?" over":x.v<total?" under":" exactly right!")+(b>0?` · combined ${run==null?"—":money(run)}`:"")});
 r.forEach(x=>{$("rk"+x.k).textContent=place(x.place)});
};
// final standings: smallest combined difference once every basket is revealed

V["one-away"]=()=>{
 S.given=S.given||{};let fresh=false;CARS.forEach((x,k)=>{if(!okGiven(x.act,S.given[k])){S.given[k]=makeGiven(x.act);fresh=true}});if(!isPerm(S.order,CARS.length)||!isPerm(S.carTeam,CARS.length)){S.order=shuffled(CARS.length);S.carTeam=shuffled(CARS.length);S.car=S.order[0];fresh=true}if(fresh)save();
 const pos=S.order.indexOf(S.car),tm=S.teams[S.carTeam[S.car]].n;
 const c=CARS[S.car],act=String(c.act),giv=givenFor(S,S.car),A=act.padStart(giv.length,"0"),calls=S.calls[S.car]||[],rev=!!S.carRev[S.car];
 const right=[...giv].filter((d,k)=>calls[k]===dirOf(A[k],d)).length;
 const grp=s=>s.length>3?s.length-3:-1;
 main.innerHTML=`<p class="kicker">Round 4</p>
 <div class="cars">${S.order.map((k,i)=>`<button class="${k===S.car?"on":""}" data-car="${k}">${i+1}. ${esc(CARS[k].nick)} <small style="font-weight:600;opacity:.85">· ${esc(S.teams[S.carTeam[k]].n)}</small></button>`).join("")}<button class="ghost" id="carShuf">Shuffle cars &amp; teams</button></div>
 <div class="car"><div>
  <p class="kicker" style="margin:0">Car ${pos+1} of ${CARS.length} · Guessing: ${esc(tm)}</p>
  <h2 style="font-size:clamp(30px,3.6vw,44px)">Sleigh Ride Price Guess: ${esc(c.nick)}</h2>
  <p class="muted" style="margin:6px 0 0">${esc(c.car)}. Every digit below is one away from the real price. Call each one higher or lower.</p>
  <div class="digits">${[...giv].map((d,k)=>{const ok=calls[k]&&calls[k]===dirOf(A[k],d);return `${k===grp(giv)?`<div class="dg"><div class="face comma">,</div></div>`:""}<div class="dg"><div class="face">${d}</div>${newFace(d,calls[k])}
   <div class="row" style="gap:4px"><button class="hi ${calls[k]==="up"?"on":""}" data-call="${k}" data-v="up" aria-label="Digit ${k+1} higher">Higher</button></div>
   <div class="row" style="gap:4px"><button class="lo ${calls[k]==="down"?"on":""}" data-call="${k}" data-v="down" aria-label="Digit ${k+1} lower">Lower</button></div>
   <div class="act ${rev?(ok?"ok":"no"):""}">${rev?A[k]:""}</div></div>`}).join("")}</div>
  <div class="row"><button class="gold" id="carRev">${rev?"Hide price":"Reveal the price"}</button><button class="ghost" id="carClr">Clear calls</button><button class="ghost" id="carNew">New number</button></div>
 </div><div style="text-align:center">
  ${carPic(S.car)}
  <div class="score">${rev?`${right} of ${giv.length}`:"?"}</div>
  <p class="muted" style="margin:0">${rev?`Actual price $${c.act.toLocaleString("en-US")}`:"digits called right"}</p>
 </div></div>
 ${(()=>{const st=oaStand(S),seen=new Set(st.map(r=>r.k));return`<h3 style="margin:22px 0 8px">Standings <small class="muted" style="font-weight:600">(digits right, counted when a price is revealed)</small></h3>
 <div class="picks">${st.map(r=>`<div class="${r.place===1?"first":""}"><i>${place(r.place)}</i><span>${esc(tn(S,r.k))} <small class="muted">${esc(CARS[r.car].nick)}</small>${r.tie?' <small class="tie">tied</small>':""}</span><b>${r.n} of 5</b></div>`).join("")}${S.order.filter(c=>!S.carRev[c]).map(c=>`<div class="wait"><i>–</i><span>${esc(tn(S,S.carTeam[c]))} <small class="muted">${esc(CARS[c].nick)}</small></span><b>–</b></div>`).join("")}</div>
 ${st.some(r=>r.tie)?`<p class="note">Tied teams are listed in the order their cars came up. Change the order below with Undo or Clear if you break the tie another way.</p>`:""}`})()}
 <p class="note">Results below fill in automatically from the standings. "New number" draws a fresh random number for this car and clears its calls.</p>
 <div style="margin-top:24px">${rankHTML("oneaway")}</div>`;
 main.querySelectorAll("[data-car]").forEach(b=>b.onclick=()=>{S.car=+b.dataset.car;save();V["one-away"]()});
 main.querySelectorAll("[data-call]").forEach(b=>b.onclick=()=>{const a=S.calls[S.car]=S.calls[S.car]||[];const k=+b.dataset.call;a[k]=a[k]===b.dataset.v?null:b.dataset.v;oaSync();save();V["one-away"]()});
 $("carShuf").onclick=()=>{if(Object.values(S.calls).some(a=>a&&a.some(Boolean))&&!confirm("Shuffle the car order and teams? Calls already made stay with their car."))return;S.order=shuffled(CARS.length);S.carTeam=shuffled(CARS.length);S.car=S.order[0];oaSync();save();V["one-away"]()};
 $("carRev").onclick=()=>{S.carRev[S.car]=!rev;oaSync();save();V["one-away"]()};
 $("carClr").onclick=()=>{S.calls[S.car]=[];S.carRev[S.car]=false;oaSync();save();V["one-away"]()};
 $("carNew").onclick=()=>{let g;do{g=makeGiven(c.act)}while(g===S.given[S.car]&&String(c.act).length>1);S.given[S.car]=g;S.calls[S.car]=[];S.carRev[S.car]=false;oaSync();save();V["one-away"]()};
};

const GAMES=[
 {t:"Snowball Showdown",b:["Teams circle up around the center, evenly spaced, with a standing table in the middle.","Make your snowballs from the wrapping paper you just unwrapped from your gifts. We won't hand out extra paper.","Every team throws 10 snowballs.","Teams take turns throwing, in order.","The team with the most snowballs left on the table wins."],sec:[]},
 {t:"Don't Drop the Snow",b:["Everyone puts snow (a tissue) on their head. No hands!","Watch the screen and do each action as it comes up. The leader at the front does it with you.","If your snow falls off, you're out. Sit down and cheer on your team.","After the six actions comes the finale: a 30-second snow battle. Try to knock the snow off other teams' heads, but if yours falls off while you try, you're out.","The team with the most members still wearing their snow at the end wins."],sec:[30]}
];
const PAGES={
 snowhead:{ids:[1],kicker:"Round 5",title:"Don't Drop the Snow",note:""}};
const gamePage=key=>()=>{const P=PAGES[key];if(!P.ids.includes(S.game)){S.game=P.ids[0];save()}
 main.innerHTML=`<p class="kicker">${P.kicker}</p><h2 style="font-size:clamp(30px,3.6vw,44px);margin-bottom:18px">${esc(P.title)}</h2>
 <div class="games${P.ids.length===1?" one":""}">${P.ids.map(k=>{const g=GAMES[k];return`<div class="game"><h3>${esc(g.t)}</h3><ol>${g.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
  <div class="gclock"><span class="t" id="gt${k}">${fmt(g.sec[0])}</span>${g.sec.map(s=>`<button data-gt="${k}" data-s="${s}">Start ${s<60?s+"s":s/60+" min"}</button>`).join("")}<button class="ghost" data-stop="${k}">Stop</button>${P.ids.length>1?`<button class="ghost" data-show="${k}" ${S.game===k?"disabled":""}>${S.game===k?"On the TV":"Show on TV"}</button>`:""}</div></div>`}).join("")}</div>
 ${P.note?`<p class="note">${esc(P.note)}</p>`:""}
 <div style="margin-top:24px">${rankHTML(key)}</div>`;
 main.querySelectorAll("[data-gt]").forEach(b=>b.onclick=()=>{P.ids.forEach(k=>{$("gt"+k).textContent=fmt(GAMES[k].sec[0]);$("gt"+k).classList.remove("out")});const k=+b.dataset.gt,el=$("gt"+k);S.game=k;save();main.querySelectorAll("[data-show]").forEach(x=>{const on=+x.dataset.show===S.game;x.disabled=on;x.textContent=on?"On the TV":"Show on TV"});startTimer(+b.dataset.s,l=>{el.textContent=fmt(l);el.classList.toggle("out",!l)},"g"+k)});
 main.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>{S.game=+b.dataset.show;save();main.querySelectorAll("[data-show]").forEach(x=>{const on=+x.dataset.show===S.game;x.disabled=on;x.textContent=on?"On the TV":"Show on TV"})});
 main.querySelectorAll("[data-stop]").forEach(b=>b.onclick=stopTimer);
};
function oaRight(st,k){const giv=givenFor(st,k),A=String(CARS[k].act).padStart(giv.length,"0"),c=st.calls[k]||[];return[...giv].filter((d,i)=>c[i]===dirOf(A[i],d)).length}
function oaStand(st){if(!isPerm(st.order,CARS.length)||!isPerm(st.carTeam,CARS.length))return[];
 const rows=st.order.filter(c=>st.carRev[c]).map(c=>({k:st.carTeam[c],car:c,n:oaRight(st,c)})).sort((a,b)=>b.n-a.n||st.order.indexOf(a.car)-st.order.indexOf(b.car));
 rows.forEach(r=>{r.place=rows.findIndex(x=>x.n===r.n)+1;r.tie=rows.filter(x=>x.n===r.n).length>1});return rows}
const oaSync=()=>{S.rank.oneaway=oaStand(S).map(r=>r.k)};
const oaHeal=()=>{const want=oaStand(S).map(r=>r.k),cur=S.rank.oneaway||[];if(want.length&&(want.length!==cur.length||want.some(k=>!cur.includes(k))))S.rank.oneaway=want};
function snowStand(st){const rows=st.snow.map((c,k)=>({k,c})).filter(r=>r.c!=null).sort((a,b)=>b.c-a.c||a.k-b.k);
 rows.forEach(r=>{r.place=rows.findIndex(x=>x.c===r.c)+1;r.tie=rows.filter(x=>x.c===r.c).length>1});return rows}
const snowRows=()=>{const st=snowStand(S),pl={};st.forEach(r=>pl[r.k]=r);
 return S.teams.map((t,k)=>`<div class="snowrow"><b>${esc(t.n)}</b><button class="ghost" data-sn="${k}" data-d="-1" aria-label="One fewer for ${esc(t.n)}">−</button><span class="cnt">${S.snow[k]??"–"}</span><button data-sn="${k}" data-d="1" aria-label="One more for ${esc(t.n)}">+</button><span class="pl">${pl[k]?place(pl[k].place)+(pl[k].tie?" (tied)":""):""}</span></div>`).join("")};
V.freethrow=()=>{const g=GAMES[0];
 main.innerHTML=`<p class="kicker">Round 2</p><h2 style="font-size:clamp(30px,3.6vw,44px);margin-bottom:18px">${esc(g.t)}</h2>
 <div class="games"><div class="game"><h3>How to play</h3><ol>${g.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>
 <div class="game"><h3>Snowballs left on the table</h3><p class="muted" style="margin:0">Out of 10. The ranking below updates as you count.</p><div id="snowrows">${snowRows()}</div>
  <div class="row"><button class="ghost" id="snowClr">Clear counts</button></div></div></div>
 <div style="margin-top:24px">${rankHTML("freethrow")}</div>`;
 const upd=()=>{S.rank.freethrow=snowStand(S).map(r=>r.k);save();$("snowrows").innerHTML=snowRows();refreshRanks()};
 main.querySelector("#snowrows").onclick=e=>{const b=e.target.closest("[data-sn]");if(!b)return;const k=+b.dataset.sn,d=+b.dataset.d,c=S.snow[k];
  S.snow[k]=c==null?(d>0?1:0):Math.max(0,Math.min(10,c+d));upd()};
 $("snowClr").onclick=()=>{S.snow=[null,null,null,null,null];upd()};
};
const {ACTS}=window.GAME_DATA;
const BATTLE=["⚔️","Snow battle!"],TBSEC=30;
const actOf=i=>i===-1?BATTLE:ACTS[i]||null;
const SURVMAX=50;let ACTID=0;const stopActs=()=>{clearInterval(ACTID);ACTID=0};
const actHTML=a=>a&&actOf(a.i)?`<span class="aemo">${actOf(a.i)[0]}</span> ${esc(actOf(a.i)[1])}`:`<span class="muted">Not started</span>`;
const actStep=a=>!a||!actOf(a.i)?"":a.i===-1?"Finale":`Action ${a.i+1} of ${ACTS.length}`;
function survStand(st){const rows=st.surv.map((c,k)=>({k,c})).filter(r=>r.c!=null).sort((a,b)=>b.c-a.c||a.k-b.k);
 rows.forEach(r=>{r.place=rows.findIndex(x=>x.c===r.c)+1;r.tie=rows.filter(x=>x.c===r.c).length>1});return rows}
const survRows=()=>{const st=survStand(S),pl={};st.forEach(r=>pl[r.k]=r);
 return S.teams.map((t,k)=>`<div class="snowrow"><b>${esc(t.n)}</b><button class="ghost" data-sv="${k}" data-d="-1" aria-label="One fewer for ${esc(t.n)}">−</button><span class="cnt">${S.surv[k]??"–"}</span><button data-sv="${k}" data-d="1" aria-label="One more for ${esc(t.n)}">+</button><span class="pl">${pl[k]?place(pl[k].place)+(pl[k].tie?" (tied)":""):""}</span></div>`).join("")};
const winners=st=>GK.map(g=>({g,k:(st.rank[g]||[])[0]})).filter(x=>x.k!=null);
const thanksHTML=(st,tv)=>{const w=winners(st);return`<div class="thanks${tv?" tv":""}"><div class="flakes" aria-hidden="true">${"❄❅❆❄❅❆❄❅❆❄❅❆".split("").map((f,i)=>`<span style="left:${(i*8.3+3)%100}%;animation-delay:${(i*0.7)%5}s;animation-duration:${7+(i%4)}s">${f}</span>`).join("")}</div>
 <p class="kicker">Christmas Party Games</p><h2 class="big">Thanks for playing!</h2><p class="tsub">Merry Christmas! Enjoy your gifts. 🎁</p>
 ${w.length?`<div class="wins">${w.map(x=>`<div><small>${esc(GNAME[x.g])}</small><b>🏆 ${esc(tn(st,x.k))}</b></div>`).join("")}</div>`:""}</div>`};
V.thanks=()=>{main.innerHTML=`${thanksHTML(S,false)}<p class="note">This is the last screen. The TV shows the same message with falling snow and each game's winner.</p>`};
V.snowhead=()=>{const g=GAMES[1];S.game=1;if(S.act&&!actOf(S.act.i))S.act=null;S.surv=S.surv||[null,null,null,null,null];
 const cur=S.act?S.act.i:null,nextLbl=cur===null?`Start: ${ACTS[0][1]}`:cur===-1?"Finale running":cur===ACTS.length-1?"Next: snow battle finale":`Next: ${ACTS[cur+1][1]}`;
 main.innerHTML=`<p class="kicker">Round 5</p><h2 style="font-size:clamp(30px,3.6vw,44px);margin-bottom:18px">${esc(g.t)}</h2>
 <div class="games"><div class="game"><h3>On the TV</h3>
  <p class="actnow" id="actNow"><small class="muted" style="font-family:Nunito,sans-serif;font-size:14px;display:block">${actStep(S.act)||"&nbsp;"}</small>${actHTML(S.act)}</p>
  <div class="row"><button class="gold" id="actNext" ${cur===-1?"disabled":""}>${esc(nextLbl)} →</button><button class="ghost" id="actClr">Start over</button></div>
  <ol class="acts seq">${ACTS.map((a,i)=>`<li><button class="ghost ${cur===i?"on":""}" data-act="${i}">${a[0]} ${esc(a[1])}</button></li>`).join("")}
   <li><button class="ghost fin ${cur===-1?"on":""}" data-act="-1">⚔️ Finale: ${TBSEC}s snow battle</button></li></ol>
  <div class="gclock"><span class="t" id="gt1">${fmt(TBSEC)}</span><button class="ghost" id="gtGo">Restart ${TBSEC}s</button><button class="ghost" id="gtStop">Stop</button></div>
  <p class="muted" style="margin:0;font-size:13px">The ${TBSEC}-second clock starts when the snow battle comes up.</p></div>
 <div class="game"><h3>Still wearing their snow</h3><p class="muted" style="margin:0">After the snow battle, count each team's survivors. The ranking below updates as you count.</p><div id="survrows">${survRows()}</div>
  <div class="row"><button class="ghost" id="survClr">Clear counts</button></div></div></div>
 <div style="margin-top:24px">${rankHTML("snowhead")}</div>`;
 const battle=()=>{const el=$("gt1");startTimer(TBSEC,l=>{el.textContent=fmt(l);el.classList.toggle("out",!l)},"g1")};
 const go=i=>{if(i!==-1)stopTimer();S.act={i,n:((S.act&&S.act.n)||0)+1};save();V.snowhead();if(i===-1)battle()};
 main.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>go(+b.dataset.act));
 $("actNext").onclick=()=>go(cur===null?0:cur===ACTS.length-1?-1:cur+1);
 $("actClr").onclick=()=>{stopTimer();S.act=null;save();V.snowhead()};
 $("gtGo").onclick=()=>{if(cur!==-1)go(-1);else battle()};$("gtStop").onclick=stopTimer;
 const upd=()=>{S.rank.snowhead=survStand(S).map(r=>r.k);save();$("survrows").innerHTML=survRows();refreshRanks()};
 $("survrows").onclick=e=>{const b=e.target.closest("[data-sv]");if(!b)return;const k=+b.dataset.sv,d=+b.dataset.d,c=S.surv[k];S.surv[k]=c==null?(d>0?1:0):Math.max(0,Math.min(SURVMAX,c+d));upd()};
 $("survClr").onclick=()=>{S.surv=[null,null,null,null,null];upd()};
};
function fmt(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}

main.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){location.hash=g.dataset.go}
 const rk=e.target.closest("[data-rk],[data-rkundo],[data-rkclr],[data-rktv]");
 if(rk){const d=rk.dataset,k=d.rk||d.rkundo||d.rkclr||d.rktv,r=S.rank[k]=S.rank[k]||[];
  if(d.rk)r.push(+d.t);else if(d.rkundo)r.pop();else if(d.rkclr)S.rank[k]=[];
  else{const on=S.tv==="results"&&S.tvg===k;S.tv=on?null:"results";S.tvg=k;drawBar()}
  save();refreshRanks()}
 if(e.target.id==="reset"){if(e.target.dataset.sure){S=structuredClone(DEF);save();route()}else{e.target.dataset.sure=1;e.target.textContent="Tap again to clear all results"}}});

// ---------- host bar ----------
const LABELS=Object.fromEntries(STEPS.map(x=>[x.v,x.t+(x.rules?": rules":"")]));
function drawBar(){const ix=VIEWS.indexOf(S.view);
 $("hostbar").innerHTML=`<button id="prevStep" ${ix<=0?"disabled":""}>← Back</button><button id="nextStep" class="on" ${ix>=VIEWS.length-1?"disabled":""}>${ix>=VIEWS.length-1?"Last step":`Next: ${esc(STEPS[ix+1].tab)} →`}</button>
 <button id="tvOpen">Open the TV screen</button>
 <button id="muteBtn" aria-pressed="${MUTED}" title="Chime when a timer runs out">${MUTED?"🔕 Chime muted":"🔔 Chime on"}</button>
 <span>TV is showing: <b>${S.tv==="results"?esc("Results: "+GNAME[S.tvg]):esc(LABELS[S.view]||"")}</b></span>
 ${S.tv==="results"?`<button id="tvBack">Back to the game</button>`:""}
 <span>Tip: the → and ← keys also move between steps.</span>`}
const goStep=d=>{const ix=VIEWS.indexOf(S.view)+d;if(ix>=0&&ix<VIEWS.length)location.hash=VIEWS[ix]};
document.addEventListener("keydown",e=>{if(!HOST||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
 if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault();goStep(1)}
 if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();goStep(-1)}});
$("hostbar").addEventListener("click",e=>{if(e.target.id==="nextStep")goStep(1);if(e.target.id==="prevStep")goStep(-1);if(e.target.id==="tvBack"){S.tv=null;save();drawBar();refreshRanks()}
  if(e.target.closest("#muteBtn")){MUTED=!MUTED;localStorage.setItem(STORE+"-mute",MUTED?"1":"0");drawBar()}
 if(e.target.id==="tvOpen"){const w=window.open("tv.html",STORE+"tv","width=1280,height=720");if(!w)e.target.textContent="Pop-up blocked: open tv.html yourself"}});

// ---------- audience screen ----------
const str=(v,d)=>typeof v==="string"&&v?v.slice(0,60):d;
const int=(v,lo,hi,d)=>{v=Math.round(Number(v));return Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):d};
const boolMap=o=>{const r={};if(o&&typeof o==="object")for(const k of Object.keys(o))if(/^\d{1,2}$/.test(k))r[k]=!!o[k];return r};
function clean(st){st=st&&typeof st==="object"?st:{};const t=Array.isArray(st.teams)?st.teams:[],g=Array.isArray(st.guess)?st.guess:[];
 const calls={};if(st.calls&&typeof st.calls==="object")for(const k of Object.keys(st.calls))if(/^\d$/.test(k)&&Array.isArray(st.calls[k]))calls[k]=st.calls[k].slice(0,8).map(v=>v==="up"||v==="down"?v:null);
 const rank={};if(st.rank&&typeof st.rank==="object")for(const g of GK)if(Array.isArray(st.rank[g])){const seen=new Set();rank[g]=st.rank[g].slice(0,5).map(v=>int(v,0,4,-1)).filter(v=>v>=0&&!seen.has(v)&&!!seen.add(v))}
 return{view:VIEWS.includes(st.view)?st.view:"teams",tv:st.tv==="results"?"results":null,tvg:GK.includes(st.tvg)?st.tvg:"trivia",rank,
  teams:[0,1,2,3,4].map(i=>({n:str(t[i]?.n,"Team "+(i+1)),p:int(t[i]?.p,0,1e7,0)})),
  q:int(st.q,-2,TRIVIA.length-1,0),correct:(()=>{const o={};if(st.correct&&typeof st.correct==="object")for(const k of Object.keys(st.correct))if(/^\d{1,2}$/.test(k)&&Array.isArray(st.correct[k])){const seen=new Set();o[k]=st.correct[k].slice(0,5).map(v=>int(v,0,4,-1)).filter(v=>v>=0&&!seen.has(v)&&!!seen.add(v))}return o})(),rev:boolMap(st.rev),done:boolMap(st.done),
  guess:(()=>{const gg=g.some(Array.isArray)?g:[g];return BASKETS.map((_,b)=>{const a=Array.isArray(gg[b])?gg[b]:[];return[0,1,2,3,4].map(i=>str(a[i]==null?"":String(a[i]),""))})})(),sub:int(st.sub,0,NB-1,0),
  snow:[0,1,2,3,4].map(i=>Array.isArray(st.snow)&&st.snow[i]!=null?int(st.snow[i],0,10,null):null),
  shown:BASKETS.map((B,b)=>int(Array.isArray(st.shown)?st.shown[b]:(b?0:st.shown),0,B.length,0)),car:int(st.car,0,CARS.length-1,0),given:(()=>{const o={};if(st.given&&typeof st.given==="object")CARS.forEach((c,k)=>{if(okGiven(c.act,st.given[k]))o[k]=st.given[k]});return o})(),calls,carRev:boolMap(st.carRev),order:isPerm(st.order,CARS.length)?st.order.slice():null,carTeam:isPerm(st.carTeam,CARS.length)?st.carTeam.slice():null,game:int(st.game,0,GAMES.length-1,0),act:st.act&&typeof st.act==="object"?{i:int(st.act.i,-1,ACTS.length-1,0),n:int(st.act.n,0,1e9,0)}:null,surv:[0,1,2,3,4].map(i=>Array.isArray(st.surv)&&st.surv[i]!=null?int(st.surv[i],0,SURVMAX,null):null)}}
let A=null,AT={run:false,end:0,left:0,dur:QSEC,tag:"",rung:false},lastHTML="",lastBoard=null,NOTOWNER=false;
let lastSid="",lastSeq=0,lastAct=0;
function unwrap(p){for(let i=0;i<4&&p&&typeof p==="object";i++){if(p.st&&typeof p.st==="object"&&Array.isArray(p.st.teams))return p;p=p.data??p.payload??p.message??p.detail??null}return null}
function apply(p){p=unwrap(p);if(!p)return;
 const sid=typeof p.sid==="string"?p.sid:"",seq=Number(p.seq)||0;
 const act=Number(p.act)||0;
 if(act<lastAct)return;
 if(sid&&sid===lastSid&&seq<=lastSeq)return;
 if(sid){lastSid=sid;lastSeq=seq}lastAct=act;
 A=clean(p.st);const tm=p.tm&&typeof p.tm==="object"?p.tm:{};const left=int(tm.left,0,36e5,0),run=!!tm.run;
 const same=AT.run&&run&&AT.tag===str(tm.tag,"");
 const end=Date.now()+left,keep=same&&Math.abs(end-AT.end)<1200;
 AT={run,end:keep?AT.end:end,left,dur:int(tm.dur,1,3600,30),tag:str(tm.tag,""),rung:same?AT.rung:!run};
 renderAud()}
const aLeft=()=>Math.ceil((AT.run?Math.max(0,AT.end-Date.now()):AT.left)/1000);
const sfx=place;
function ranks(st){return BASKETS.every((_,b)=>coAll(st,b))?coRank(st,NB-1):[]}
const AV={};
const stepAV=i=>a=>{const s=STEPS[i],r=s.from?(a.rank[s.from]||[]):[];
 return`${s.rules?`<p class="kicker">How to play</p>`:""}<div class="step${s.s?" swap":""}"><div class="n">${s.n??esc(s.s)}</div><div><h3>${esc(s.t)}</h3><ul>${s.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  ${s.teams?`<div class="picks">${a.teams.map((t,k)=>`<div><i>${k+1}</i><span>${esc(t.n)}</span></div>`).join("")}</div>`
   :s.k==="order"?(r.length?`<div class="picks">${r.map((t,n)=>`<div><i>${n+1}</i><span>${esc(tn(a,t))}</span></div>`).join("")}</div>`:`<p class="who">${esc(swapLines(a,s)[0])}</p>`)
   :s.from?`<p class="who">${swapLines(a,s).map(esc).join("<br>")}</p>`:""}
  ${s.s==="Swap"?`<div class="bigt swt" id="asw"></div>`:""}</div></div>`};
STEPS.forEach((s,i)=>{if(!s.g)AV[s.v]=stepAV(i)});
AV.trivia=a=>{if(a.q===TALLY||!TRIVIA[a.q])return`<p class="kicker">Final tally</p><h2 class="big" style="margin-bottom:.4em">Jingle Brains standings</h2><div class="picks">${tallyRows(a,tally(a))}</div>`;
 const i=a.q,Q=TRIVIA[i],rev=!!a.rev[i],L="ABCD",reg=TRIVIA.filter(q=>!q.tb).length;
 return`<div class="stage"><div><p class="kicker">${Q.tb?`Tiebreaker ${i-reg+1}`:`Question ${i+1} of ${reg}`}</p><div class="qcard"><h2>${esc(Q.q)}</h2></div>
 ${Q.o?`<div class="opts">${Q.o.map((o,k)=>`<div class="opt${rev?(k===Q.a?" right":" wrong"):""}"><b>${L[k]}</b><span>${esc(o)}</span></div>`).join("")}</div>`
 :rev?`<div class="open">${esc(Q.open)}</div>`:`<div class="open" style="background:var(--tint);color:var(--ink)">Tiebreaker: no cards. Raise your hand first to answer!</div>`}</div>
 <div class="side"><svg class="clock" id="aclk" viewBox="0 0 200 200" role="img" aria-label="Countdown"><circle class="trk" cx="100" cy="100" r="86" fill="none" stroke-width="18"/><circle class="arc" id="aarc" cx="100" cy="100" r="86" fill="none" stroke-width="18" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="540.4"/><text x="100" y="100" text-anchor="middle" dominant-baseline="central" id="atn"></text></svg>${Q.o?`<div class="cardsup" id="aup" hidden>Cards up!</div>`:""}</div></div>`};
AV.checkout=a=>{const b=a.sub,IT=BASKETS[b],n=a.shown[b],all=n>=IT.length,total=coTot(b),r=all?coRank(a,b):[];
 return`<div class="co-head"><div><p class="kicker">${NB>1?`Subround ${b+1} of ${NB} · Differences carry over`:"Add up all five prices"}</p><h2 class="big">Santa's Shopping Spree</h2></div>${all?"":`<div class="bigt cot" id="aco"></div>`}</div>
 <div class="prods">${IT.map((x,k)=>`<div class="prod${k<n?"":" hide"}"><img src="${esc(x[2])}" alt=""${x[3]==="photo"?' class="ph"':""}><span class="nm">${esc(x[0])}</span><span class="p">${k<n?money(x[1]):hidMoney(x[1])}</span></div>`).join("")}</div>
 <div class="co-foot"><div class="tag total${all?"":" hide"}"><span>Total</span><span class="p">${all?money(total):hidMoney(total)}</span></div>
 <div class="chips${NB>1?" multi":""}">${all&&r.length?r.map(x=>{const y=coRow(a,b,x.k);return`<div class="chip${x.place===1?" lead":""}"><b>${sfx(x.place)}</b> ${esc(a.teams[x.k].n)} <small>${NB>1?`${money(y.d)} ${y.v>total?"over":y.v<total?"under":"off"}${b>0?`<br>Combined: <b>${money(x.d)}</b>`:""}`:`${money(y.v)}, ${money(y.d)} ${y.v>total?"over":y.v<total?"under":"off"}`}</small></div>`}).join("")
  :a.teams.map((t,k)=>`<div class="chip"><span>${esc(t.n)}</span> <small>${a.guess[b][k]?"Guess in":"Thinking…"}${b>0&&BASKETS.slice(0,b).every((_,j)=>coAll(a,j))&&coRun(a,b-1,k)!=null?` · ${money(coRun(a,b-1,k))} so far`:""}</small></div>`).join("")}</div></div>`};
AV["one-away"]=a=>{const c=CARS[a.car],giv=givenFor(a,a.car),A2=String(c.act).padStart(giv.length,"0"),calls=a.calls[a.car]||[],rev=!!a.carRev[a.car];
 const right=[...giv].filter((d,k)=>calls[k]===dirOf(A2[k],d)).length,grp=giv.length>3?giv.length-3:-1;
 const pos=isPerm(a.order,CARS.length)?a.order.indexOf(a.car)+1:0,tm=isPerm(a.carTeam,CARS.length)?a.teams[a.carTeam[a.car]].n:"";
 return`<div class="oaHead"><div><p class="kicker">Sleigh Ride Price Guess${pos?` · Car ${pos} of ${CARS.length}`:""}</p><h2 class="big">${esc(c.nick)}</h2><p class="oaTeam">${tm?`Guessing: <b>${esc(tm)}</b> <span>·</span> `:""}<span class="oaCar">${esc(c.car)}</span></p></div>${carPic(a.car,"oaArt")}</div>
 <div class="digits" style="justify-content:center">${[...giv].map((d,k)=>{const ok=calls[k]&&calls[k]===dirOf(A2[k],d);return`${k===grp?`<div class="dg"><div class="face comma">,</div></div>`:""}<div class="dg"><div class="face">${d}</div>${newFace(d,calls[k])}<div class="call ${calls[k]||""}">${calls[k]==="up"?"Higher":calls[k]==="down"?"Lower":""}</div><div class="act ${rev?(ok?"ok":"no"):""}">${rev?A2[k]:"&nbsp;"}</div></div>`}).join("")}</div>
 <p style="text-align:center;margin:0" class="score">${rev?`${right} of ${giv.length} right · $${c.act.toLocaleString("en-US")}`:"Higher or lower?"}</p>`};
AV.freethrow=a=>{const rows=snowStand(a),seen=new Set(rows.map(r=>r.k));
 return`<p class="kicker">Snowballs left on the table</p><h2 class="big" style="margin-bottom:.4em">Snowball Showdown</h2>
 <div class="picks">${rows.map(r=>`<div class="${r.place===1?"first":""}"><i>${place(r.place)}</i><span>${esc(tn(a,r.k))}${r.tie?' <small class="tie">tied</small>':""}</span><b>${r.c}</b></div>`).join("")}${a.teams.map((t,k)=>seen.has(k)?"":`<div class="wait"><i>–</i><span>${esc(t.n)}</span><b>–</b></div>`).join("")}</div>`};
AV.thanks=a=>thanksHTML(a,true);
AV.snowhead=a=>`<div class="shtv"><p class="kicker">Don't Drop the Snow · ${a.act&&actOf(a.act.i)?esc(actStep(a.act))+" · ":""}No hands!</p>
 ${a.act&&actOf(a.act.i)?`<div class="tvact${a.act.i===-1?" battle":""}" data-n="${a.act.n}"><div class="aemo">${actOf(a.act.i)[0]}</div><div class="atxt">${esc(actOf(a.act.i)[1])}</div>${a.act.i===-1?`<div class="asub">Finale! Knock off other teams' snow. Lose yours and you're out.</div>`:""}</div>`:`<div class="tvact idle"><div class="atxt">Snow on your head!</div><div class="asub">Watch here and do each action</div></div>`}
 ${a.act&&a.act.i===-1?`<div class="bigt shclock" id="agt"></div>`:""}</div>`;
AV.results=a=>{const r=a.rank[a.tvg]||[];
 return`<p class="kicker">Results</p><h2 class="big" style="margin-bottom:.4em">${esc(GNAME[a.tvg])}</h2>
 ${r.length?`<div class="picks">${r.map((t,n)=>`<div><i>${place(n+1)}</i><span>${esc(tn(a,t))}</span></div>`).join("")}</div>`:`<p class="who">No results yet.</p>`}`};
const RNDOF=(()=>{let r=0;const o={};STEPS.forEach(x=>{if(x.rules)r=+x.n;o[x.v]=x.v==="teams"||x.v==="thanks"?0:r});return o})();
const tvStage=a=>{const r=RNDOF[a.view]||0,x=STEPS[VIEWS.indexOf(a.view)]||{};
 const rl=r?`Round ${r} of ${GK.length} · ${GNAME[GK[r-1]]}`:"";
 if(a.tv==="results")return[r?rl:GNAME[a.tvg],"Results"];
 if(x.v==="teams")return["","Get ready"];if(x.v==="thanks")return["","Thanks for playing!"];
 return[rl,x.rules?"Rules":x.s==="Swap"?"Gift swap":x.s==="Gifts"?"Pick gifts":"Game"]};
function renderAud(){if(HOST||!A)return;
 {const[r,st]=tvStage(A);$("albl").innerHTML=`${r?`<span class="rnd">${esc(r)}</span>`:""}<span class="stg">${esc(st)}</span>`}
 const h=(A.tv==="results"?AV.results:AV[A.view])(A);
 if(h!==lastHTML){$("astage").innerHTML=h;lastHTML=h}
 tickAud()}
function tickAud(){if(HOST||!A)return;const l=aLeft();
 if($("atn")){const on=AT.tag==="trivia",v=on?l:QSEC,d=on?AT.dur:QSEC;$("atn").textContent=v;$("aarc").setAttribute("stroke-dashoffset",540.4*(1-v/d));$("aclk").classList.toggle("out",on&&!v);if($("aup"))$("aup").hidden=!(on&&!v&&!A.rev[A.q])}
 if($("agt")){const on=AT.tag==="g"+A.game,v=on?l:GAMES[A.game].sec[0];$("agt").textContent=fmt(v);$("agt").classList.toggle("out",on&&!v)}
 if($("aco")){const on=AT.tag==="checkout",v=on?l:COSEC;$("aco").textContent=fmt(v);$("aco").classList.toggle("out",on&&!v)}
 if($("asw")){const on=AT.tag==="swap",v=on?l:SWSEC;$("asw").textContent=fmt(v);$("asw").classList.toggle("out",on&&!v)}
}

// ---------- modes ----------
function setMode(){document.body.classList.toggle("aud",!HOST);drawBanners();
 if(!HOST){
  if(!A){try{const lv=JSON.parse(localStorage.getItem(STORE+"-live")||"null");if(lv)apply(lv);else{const st=JSON.parse(localStorage.getItem(STORE)||"null");if(st)apply({st,tm:{}})}}catch(e){}}
  renderAud()}}
function route(){
 if(!HOST){setMode();return}
 setMode();
 const v=location.hash.slice(1);const k=VIEWS.includes(v)?v:"teams";stopTimer();stopActs();
 {const ci=VIEWS.indexOf(k);document.querySelectorAll("#nav a").forEach(a=>{const vi=VIEWS.indexOf(a.getAttribute("href").slice(1));a.classList.toggle("done",vi<ci);if(vi===ci){a.setAttribute("aria-current","page");const n=$("nav");if(n.scrollHeight>n.clientHeight){const t=a.offsetTop;if(t<n.scrollTop||t>n.scrollTop+n.clientHeight-48)n.scrollTop=t-n.clientHeight/2}}else a.removeAttribute("aria-current")})}
 if(S.view!==k)S.tv=null;S.view=k;oaHeal();save();drawBar();AUTO=true;V[k]();AUTO=false;}
const NAVHEAD={teams:"Get ready","trivia-rules":"Round 1 · Jingle Brains","freethrow-rules":"Round 2 · Snowball Showdown","checkout-rules":"Round 3 · Santa's Shopping Spree","oneaway-rules":"Round 4 · Sleigh Ride Price Guess","snowhead-rules":"Round 5 · Don't Drop the Snow",thanks:"Wrap up"};
const navItem=x=>x.v==="teams"?["👥","Teams"]:x.v==="thanks"?["🎉","Thanks for playing"]:x.rules?["📜","Rules"]:x.s==="Gifts"?["🎁","Pick gifts"]:x.s==="Swap"?["🔁","Gift swap"]:["🎮",x.v==="trivia"?"Questions":"Play"];
$("nav").innerHTML=STEPS.map(x=>{const[ic,l]=navItem(x);return`${NAVHEAD[x.v]?`<p class="grp">${esc(NAVHEAD[x.v])}</p>`:""}<a href="#${x.v}" class="${x.s?"sw":""}"><span class="ic" aria-hidden="true">${ic}</span><span class="lb">${esc(l)}</span></a>`}).join("");
window.addEventListener("hashchange",route);
if(bc)bc.onmessage=e=>{if(!HOST)apply(e.data)};
setInterval(()=>{if(HOST)push()},2000);
setInterval(tickAud,250);
window.addEventListener("storage",e=>{if(!HOST&&e.key===STORE+"-live"&&e.newValue){try{apply(JSON.parse(e.newValue))}catch(x){}}});
route();
}
