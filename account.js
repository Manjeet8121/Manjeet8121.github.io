(()=>{const API='https://manjeet-assistant.manjeetgupta812111.workers.dev';
async function call(path,body,token){const r=await fetch(API+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});const d=await r.json();if(!r.ok)throw new Error(d.error);return d}
const css=document.createElement('style');css.textContent=`
#acbtn{font:600 .9rem inherit;font-family:inherit;padding:7px 16px;border:0;border-radius:20px;background:#d9e64a;color:#10261f;cursor:pointer}
#ac{margin:auto;width:min(380px,calc(100vw - 24px));padding:28px;border:0;border-radius:18px;background:var(--card,#fff);color:var(--ink,#10261f);box-shadow:0 24px 70px #0007}
#ac::backdrop{background:#0008;backdrop-filter:blur(6px)}#ac[open]{animation:pop .3s cubic-bezier(.22,1,.36,1)}@keyframes pop{from{opacity:0;transform:translateY(16px) scale(.96)}}
#ac h3{font-size:1.5rem;text-align:center}#ac .sub{text-align:center;opacity:.7;font-size:.9rem;margin-bottom:16px}
#ac .tabs{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--bg,#eef3f6);margin-bottom:14px}
#ac button{font:600 .95rem inherit;font-family:inherit;cursor:pointer;border:0;border-radius:9px;padding:9px;background:none;color:inherit}
#ac .tabs button{flex:1}#ac .tabs .on{background:var(--card,#fff);box-shadow:0 1px 4px #0003}
#ac label{display:block;font-size:.85rem;font-weight:600;margin:10px 0 4px}#ac input{width:100%;font:16px sans-serif;padding:11px 12px;border:1.5px solid var(--line,#cfe2ee);border-radius:10px;background:var(--bg,#fff);color:inherit}
#ac input:focus{outline:2px solid #1579bd;border-color:transparent}#ac .main{width:100%;margin-top:16px;background:#1579bd;color:#fff;padding:12px}
#ac .x{position:absolute;top:10px;right:12px;font-size:1.3rem;padding:2px 8px}#ac .msg{min-height:1.4em;text-align:center;font-size:.9rem;margin-top:10px;color:#d9534f}
#ac .or{text-align:center;font-size:.8rem;opacity:.6;margin:6px 0 12px}#gbtn{display:flex;justify-content:center}`;document.head.appendChild(css);
let me='';try{me=localStorage.getItem('user')||''}catch(e){}
const btn=document.createElement('button');btn.id='acbtn';btn.type='button';document.querySelector('nav').appendChild(btn);
const d=document.createElement('dialog');d.id='ac';d.innerHTML=`<button class="x" type="button" aria-label="Close">×</button><h3></h3><p class="sub"></p>
<div id="acin"><div id="gwrap" hidden><div id="gbtn"></div><p class="or">or use a nickname</p></div><div class="tabs"><button type="button" class="on">Sign in</button><button type="button">Create account</button></div>
<form><label for="acn">Username</label><input id="acn" autocomplete="username" maxlength="20" placeholder="A nickname, not your real name"><label for="acp">Password</label><input id="acp" type="password" autocomplete="current-password" maxlength="100" placeholder="At least 8 characters"><button class="main">Sign in</button></form></div>
<button id="acout" type="button" class="main">Sign out</button><p class="msg" role="status"></p>`;document.body.appendChild(d);
const q=s=>d.querySelector(s);let mode='/api/login';
const show=()=>{btn.textContent=me?'☰ '+(me.startsWith('g_')?'My menu':me):'☰ Menu';q('h3').textContent=me?'You’re signed in':'Welcome';q('.sub').textContent=me?(me.startsWith('g_')?'Signed in with Google':me):'Sign in to Manjeet’s world';q('#acin').hidden=!!me;q('#acout').hidden=!me;q('.msg').textContent=''};
const set=(n,t)=>{me=n;try{localStorage.setItem('user',n);localStorage.setItem('token',t)}catch(e){}show()};
const tabs=d.querySelectorAll('.tabs button');tabs.forEach((t,i)=>t.onclick=()=>{tabs.forEach(x=>x.classList.toggle('on',x===t));mode=i?'/api/signup':'/api/login';q('form .main').textContent=t.textContent;q('.msg').textContent=''});
const send=async(path,body)=>{q('.msg').textContent='Please wait…';try{const r=await call(path,body);q('#acp').value='';set(r.name,r.token);d.close();await sync(true)}catch(e){q('.msg').textContent=e.message}};
q('form').onsubmit=e=>{e.preventDefault();send(mode,{name:q('#acn').value.trim(),password:q('#acp').value})};
q('.x').onclick=()=>d.close();q('#acout').onclick=()=>set('','');
// Keep the 10 task levels saved to the signed-in account.
const local=()=>{try{return JSON.parse(localStorage.getItem('quests')||'[]')}catch(e){return[]}};let last=JSON.stringify(local()),busy=false;
async function sync(first){let t='';try{t=localStorage.getItem('token')}catch(e){}if(!me||!t||busy)return;busy=true;
try{const mine=local(),r=await call('/api/progress',{quests:mine,reset:!first&&!mine.length&&last!=='[]'},t);
if(r.id.startsWith('g_')&&!r.nickname&&!m.classList.contains('open'))openMenu();
const merged=JSON.stringify(r.quests);last=merged;if(r.quests.length>mine.length){localStorage.setItem('quests',merged);location.reload()}}catch(e){}busy=false}
css.textContent+=`#menu{position:fixed;z-index:45;top:0;bottom:0;right:0;width:min(320px,88vw);overflow-y:auto;padding:20px;background:var(--card,#fff);color:var(--ink,#10261f);box-shadow:-12px 0 40px #0006;transform:translateX(105%);visibility:hidden;transition:transform .35s cubic-bezier(.22,1,.36,1),visibility .35s}
#menu.open{transform:none;visibility:visible}#menu h4{margin:18px 0 8px}#menu button,#menu input{font:600 .95rem sans-serif;padding:9px 12px;border-radius:9px;border:1.5px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;cursor:pointer;margin:3px 0}#menu input{width:100%}#menu .bar{height:9px;background:var(--line,#ddd);border-radius:9px}#menu .bar i{display:block;height:100%;background:#5cbd2c;border-radius:9px}#menu .bd{display:inline-block;border:1px solid var(--line,#ccc);border-radius:20px;padding:4px 10px;margin:0 4px 4px 0;font-size:.85rem}#menu ol{padding-left:20px}`;
const m=document.createElement('aside');m.id='menu';m.setAttribute('aria-label','Profile menu');document.body.appendChild(m);
const add=(t,x,p=m)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;p.appendChild(e);return e};
async function openMenu(){m.textContent='';m.classList.add('open');add('button','✕ Close').onclick=()=>m.classList.remove('open');
let t='';try{t=localStorage.getItem('token')}catch(e){}
const mine=add('div'),board=add('div');
if(!me){add('h4','Your profile',mine);add('button','Sign in or create account',mine).onclick=()=>{m.classList.remove('open');show();d.showModal()}}
else call('/api/me',null,t).then(p=>{add('h4',p.nickname?'👤 '+p.nickname:'Choose a nickname',mine);const i=add('input',undefined,mine);i.maxLength=20;i.placeholder='New nickname';const note=add('p','',mine);
add('button','Save nickname',mine).onclick=async()=>{try{await call('/api/nickname',{nickname:i.value},t);openMenu()}catch(e){note.textContent=e.message}};
add('h4',`Level ${p.quests.length}/10`,mine);const bar=add('div',undefined,mine);bar.className='bar';add('i','',bar).style.width=p.quests.length*10+'%';
add('h4','Badges',mine);if(!p.badges.length)add('p','Finish tasks to earn badges.',mine);p.badges.forEach(b=>add('span',b.icon+' '+b.name,mine).className='bd');
add('p','',mine);add('button','Sign out',mine).onclick=()=>{try{['user','token','quests'].forEach(k=>localStorage.removeItem(k))}catch(e){}location.reload()}}).catch(e=>{add('p',e.message,mine);add('button','Sign out',mine).onclick=()=>{set('','');openMenu()}});
call('/api/leaderboard').then(({top})=>{add('h4','🏆 First to level 10',board);const o=add('ol',undefined,board);if(!top.length)add('p','Nobody yet. Be the first!',board);top.forEach(u=>add('li',u.name+' · '+u.date,o))}).catch(()=>{})}
addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('open')});
sync(true);setInterval(()=>{if(JSON.stringify(local())!==last)sync(false)},3000);btn.onclick=()=>openMenu();show();
call('/api/config').then(c=>{if(c.announcement){const a=document.createElement('div');a.textContent=c.announcement;a.style.cssText='background:#d9e64a;color:#10261f;text-align:center;padding:8px;font-weight:600';document.body.prepend(a)}
if(!c.googleClientId)return;const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=()=>{google.accounts.id.initialize({client_id:c.googleClientId,callback:r=>send('/api/google',{credential:r.credential})});q('#gwrap').hidden=false;google.accounts.id.renderButton(q('#gbtn'),{theme:'outline',size:'large',shape:'pill',width:280})};document.head.appendChild(s)}).catch(()=>{})})();
