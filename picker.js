(()=>{const API='https://manjeet-assistant.manjeetgupta812111.workers.dev',$=i=>document.getElementById(i);
// name, watts, socket or RAM type, has built-in graphics
const P={Processor:[['AMD Ryzen 5 5600GT',65,'AM4',1],['AMD Ryzen 5 5600',65,'AM4'],['AMD Ryzen 7 5700X',65,'AM4'],['AMD Ryzen 5 7600',65,'AM5',1],['AMD Ryzen 7 7800X3D',120,'AM5',1]],
Motherboard:[['A520M motherboard',0,'AM4 DDR4'],['MSI B550M motherboard',0,'AM4 DDR4'],['B650M motherboard',0,'AM5 DDR5']],
Memory:[['16GB (2x8GB) DDR4 3200',0,'DDR4'],['32GB (2x16GB) DDR4 3200',0,'DDR4'],['16GB (2x8GB) DDR5 6000',0,'DDR5'],['32GB (2x16GB) DDR5 6000',0,'DDR5']],
'Graphics card':[['None (built-in graphics)',0],['RTX 3060 12GB',170],['RX 7600 8GB',165],['RTX 5060 8GB',145],['RX 9060 XT 16GB',160],['RTX 5070 12GB',250]],
Storage:[['512GB NVMe SSD',0],['1TB NVMe SSD',0],['2TB NVMe SSD',0]],
'Power supply':[['MSI MAG A550BN 550W',550],['MSI MAG A650BN 650W',650],['750W 80+ Gold PSU',750]],
Cooler:[['Stock cooler (in the box)',0],['DeepCool AK400 cooler',0]],
Cabinet:[['Airflow cabinet under 2000',0],['Airflow mesh cabinet under 3000',0]]};
const presets={40:[0,0,0,0,0,0,0,0],60:[1,1,0,2,0,0,0,0],80:[1,1,0,1,1,1,0,1]},keys=Object.keys(P),sel={},price={};
const rows=$('rows');
keys.forEach(k=>{const r=document.createElement('div');r.className='pr';r.innerHTML=`<b>${k}</b><select aria-label="${k}"><option value="">Choose…</option></select><div class="shops"></div><input type="number" min="0" placeholder="₹ price" aria-label="${k} price">`;
const s=r.querySelector('select');P[k].forEach((p,i)=>s.add(new Option(p[0],i)));s.onchange=()=>{sel[k]=s.value===''?null:P[k][s.value];update()};r.querySelector('input').oninput=e=>{price[k]=Number(e.target.value)||0;update()};rows.appendChild(r)});
function update(){keys.forEach((k,i)=>{const box=rows.children[i].querySelector('.shops'),p=sel[k];box.textContent='';if(!p||/^(None|Stock)/.test(p[0]))return;const q=encodeURIComponent(p[0]);
[['Amazon',`https://www.amazon.in/s?k=${q}`],['Flipkart',`https://www.flipkart.com/search?q=${q}`],['MD',`https://mdcomputers.in/index.php?route=product/search&search=${q}`],['Vedant',`https://www.vedantcomputers.com/index.php?route=product/search&search=${q}`]].forEach(([n,u])=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.textContent=n;box.appendChild(a)})});
const c=sel.Processor,m=sel.Motherboard,r=sel.Memory,g=sel['Graphics card'],u=sel['Power supply'],bad=[];
const need=Math.round(((c?c[1]:0)+(g?g[1]:0)+90)*1.4);
if(c&&m&&!m[2].startsWith(c[2]))bad.push('The processor and motherboard sockets don’t match.');
if(m&&r&&!m[2].endsWith(r[2]))bad.push('The memory type doesn’t fit this motherboard.');
if(c&&g&&!g[1]&&!c[3])bad.push('This processor has no built-in graphics, so add a graphics card.');
if(u&&u[1]<need)bad.push(`Use a power supply of at least ${need}W.`);
const st=$('status');st.className=bad.length?'bad':'good';st.textContent=bad.length?'⚠ '+bad.join(' '):Object.values(sel).filter(Boolean).length?'✔ No problems found in these basic checks':'Pick a preset or choose parts';
$('watts').textContent=c||g?need+'W suggested PSU':'';$('total').textContent='₹'+Object.values(price).reduce((a,b)=>a+b,0).toLocaleString('en-IN')}
document.querySelectorAll('#builds .tab').forEach(t=>t.addEventListener('click',()=>{keys.forEach((k,i)=>{const s=rows.children[i].querySelector('select');s.value=presets[t.dataset.b][i];sel[k]=P[k][s.value]});update()}));
$('bud').oninput=e=>$('budv').textContent='₹'+Number(e.target.value).toLocaleString('en-IN');
$('rq').onsubmit=async e=>{e.preventDefault();const msg=$('rqm');let token='';try{token=localStorage.getItem('token')||''}catch(x){}
if(!token){msg.textContent='Please sign in first (top menu), then send.';return}
const uses=[...document.querySelectorAll('#uses input:checked')].map(i=>i.value).join(', '),parts=$('inc').checked?keys.map(k=>sel[k]&&sel[k][0]).filter(Boolean).join(' / '):'';
msg.textContent='Sending…';try{const r=await fetch(API+'/api/request',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({budget:$('bud').value,use:[uses,$('notes').value,parts].filter(Boolean).join(' | '),discord:$('dc').value})}),d=await r.json();if(!r.ok)throw new Error(d.error);e.target.reset();$('budv').textContent='₹60,000';msg.textContent='✅ Request sent! I’ll reply on Discord.'}catch(x){msg.textContent=x.message}};
update()})();
