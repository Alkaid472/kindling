(()=>{
const $=s=>document.querySelector(s);const KEY="kindling.board.v1";
const examples=["I want to waste less food at home","Help my neighbours share tools","I keep forgetting to drink water","Learn to code in 30 minutes a day"];
examples.forEach(t=>{const c=document.createElement("span");c.textContent=t;c.onclick=()=>{$("#goal").value=t};$("#chips").appendChild(c)});
let last=0;const GAP=45000;
const status=t=>$("#status").textContent=t;
function sample(goal){return /food|eat|fridge|cook|waste/i.test(goal)?KINDLING_SAMPLES.food:KINDLING_SAMPLES.default}
function parse(txt){const m=txt.match(/\[[\s\S]*\]/);if(!m)throw new Error("no json");const a=JSON.parse(m[0]);
 if(!Array.isArray(a)||!a.length)throw new Error("bad");return a.slice(0,3).map(x=>({title:String(x.title||"Idea"),why:String(x.why||""),steps:(x.steps||[]).slice(0,3).map(String),starter:String(x.starter||"")}))}
async function ask(goal){
 const wait=last+GAP-Date.now();
 for(let w=wait;w>0;w-=1000){status(`Queued (free AI allows one request every 45 s) … ${Math.ceil(w/1000)} s`);await new Promise(r=>setTimeout(r,1000))}
 last=Date.now();status("Asking the AI for three sparks …");
 const prompt=`Goal or problem: "${goal}". Give exactly 3 small, concrete, original project ideas someone could start this week. Reply ONLY with a JSON array of 3 objects with keys: title (max 5 words), why (one sentence), steps (array of 3 short steps), starter (one task doable in 15 minutes).`;
 const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),40000);
 try{const r=await fetch("https://text.pollinations.ai/openai",{method:"POST",headers:{"Content-Type":"application/json"},signal:ctl.signal,
  body:JSON.stringify({model:"openai",messages:[{role:"system",content:"You are Kindling, a practical idea coach. Output strict JSON only."},{role:"user",content:prompt}]})});
  if(!r.ok)throw new Error("HTTP "+r.status);const j=await r.json();return parse(j.choices[0].message.content)}finally{clearTimeout(t)}
}
function card(idea,goal){const d=document.createElement("article");d.className="card";
 d.innerHTML=`<h3></h3><p class="why"></p><ol></ol><div class="starter"><b>15-minute starter:</b> <span></span></div><button>Save to board</button>`;
 d.querySelector("h3").textContent=idea.title;d.querySelector(".why").textContent=idea.why;
 idea.steps.forEach(s=>{const li=document.createElement("li");li.textContent=s;d.querySelector("ol").appendChild(li)});
 d.querySelector(".starter span").textContent=idea.starter;
 d.querySelector("button").onclick=e=>{save({...idea,goal,at:Date.now()});e.target.textContent="Saved ✓";e.target.disabled=true};return d}
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
function save(x){const b=load();b.unshift(x);localStorage.setItem(KEY,JSON.stringify(b.slice(0,30)));render()}
function render(){const b=load(),el=$("#board");el.innerHTML="";if(!b.length){el.innerHTML='<p class="empty">Nothing saved yet. Tap “Save” on an idea.</p>';return}
 b.forEach((x,i)=>{const it=document.createElement("div");it.className="item";const s=document.createElement("div");
  s.innerHTML="<b></b><br><small></small>";s.querySelector("b").textContent=x.title;s.querySelector("small").textContent="Start: "+x.starter;
  const btn=document.createElement("button");btn.textContent="Done";btn.onclick=()=>{const c=load();c.splice(i,1);localStorage.setItem(KEY,JSON.stringify(c));render()};
  it.append(s,btn);el.appendChild(it)})}
$("#f").onsubmit=async e=>{e.preventDefault();const goal=$("#goal").value.trim();if(!goal)return;$("#go").disabled=true;$("#results").innerHTML="";
 let ideas,src="AI";
 if($("#offline").checked){ideas=sample(goal);src="offline demo"}else{try{ideas=await ask(goal)}catch(err){ideas=sample(goal);src="offline fallback (AI unavailable)"}}
 ideas.forEach(i=>$("#results").appendChild(card(i,goal)));status(`Three sparks ready · source: ${src}`);$("#go").disabled=false};
render();
})();
