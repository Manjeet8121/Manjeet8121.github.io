(()=>{const API='https://manjeet-assistant.manjeetgupta812111.workers.dev';
async function call(path,body,token){const r=await fetch(API+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});const d=await r.json();if(!r.ok)throw new Error(d.error);return d}
const el=(t,x,p)=>{const e=document.createElement(t);if(x)e.textContent=x;if(p)p.appendChild(e);return e};
let me='';try{me=localStorage.getItem('user')||''}catch(e){}
const btn=el('button',me?'👤 '+me:'Sign in',document.querySelector('nav'));btn.type='button';
btn.style.cssText='font:600 .9rem sans-serif;padding:6px 12px;cursor:pointer';
const d=el('dialog','',document.body);d.style.cssText='margin:auto;padding:20px;width:min(320px,90vw);border:3px solid #d9e64a;background:#10261f;color:#fff';
el('h3','Your account',d);const n=el('input','',d),p=el('input','',d),msg=el('p','Use a nickname, not your real name. Don’t reuse a password.',d);
n.placeholder='Username';p.placeholder='Password (8+ characters)';p.type='password';n.style.cssText=p.style.cssText='width:100%;padding:8px;margin:5px 0;font-size:16px';
const row=el('div','',d),mk=(t,f)=>{const b=el('button',t,row);b.type='button';b.style.cssText='padding:7px 12px;margin:0 6px 6px 0;cursor:pointer';b.onclick=f;return b};
const set=(name,token)=>{me=name;try{localStorage.setItem('user',name);localStorage.setItem('token',token)}catch(e){}btn.textContent=name?'👤 '+name:'Sign in'};
const go=path=>async()=>{msg.textContent='Please wait…';try{const r=await call(path,{name:n.value.trim(),password:p.value});set(r.name,r.token);p.value='';d.close()}catch(e){msg.textContent=e.message}};
mk('Sign in',go('/api/login'));mk('Create account',go('/api/signup'));mk('Sign out',()=>{set('','');msg.textContent='Signed out.'});mk('Close',()=>d.close());
btn.onclick=()=>d.showModal();
call('/api/config').then(c=>{if(!c.announcement)return;const a=el('div',c.announcement);a.style.cssText='background:#d9e64a;color:#10261f;text-align:center;padding:8px;font-weight:600';document.body.prepend(a)}).catch(()=>{})})();
