(()=>{const API='https://manjeet-assistant.manjeetgupta812111.workers.dev',$=i=>document.getElementById(i);
const L=s=>s.split(',').map(x=>x.trim()).filter(Boolean);
// Processors: [name, watts, socket, has built-in graphics]
const cpu=(brand,sock,list)=>L(list).map(n=>{const m=brand+' '+n,ig=brand.startsWith('Intel')?!/\dK?F\b/.test(n):sock==='AM5'?!/F\b/.test(n):/\d(G|GE|GT)\b/.test(n);return[m,/(9\d{3}X3D|900|950|i9|Ultra 9)/.test(n)?170:/(K|X)\b/.test(n)?125:65,sock,ig]});
const CPU=[
...cpu('AMD','AM4','Athlon 3000G,Ryzen 3 1200,Ryzen 5 1600,Ryzen 7 1700,Ryzen 3 2200G,Ryzen 5 2400G,Ryzen 5 2600,Ryzen 7 2700X,Ryzen 3 3100,Ryzen 3 3200G,Ryzen 3 3300X,Ryzen 5 3400G,Ryzen 5 3500X,Ryzen 5 3600,Ryzen 5 3600X,Ryzen 7 3700X,Ryzen 7 3800X,Ryzen 9 3900X,Ryzen 9 3950X,Ryzen 3 4100,Ryzen 5 4500,Ryzen 5 4600G,Ryzen 7 4700G,Ryzen 5 5500,Ryzen 5 5500GT,Ryzen 5 5600,Ryzen 5 5600G,Ryzen 5 5600GT,Ryzen 5 5600T,Ryzen 5 5600X,Ryzen 5 5600X3D,Ryzen 7 5700,Ryzen 7 5700G,Ryzen 7 5700X,Ryzen 7 5700X3D,Ryzen 7 5800X,Ryzen 7 5800X3D,Ryzen 9 5900X,Ryzen 9 5950X'),
...cpu('AMD','AM5','Ryzen 5 7500F,Ryzen 5 7600,Ryzen 5 7600X,Ryzen 5 7600X3D,Ryzen 7 7700,Ryzen 7 7700X,Ryzen 7 7800X3D,Ryzen 9 7900,Ryzen 9 7900X,Ryzen 9 7900X3D,Ryzen 9 7950X,Ryzen 9 7950X3D,Ryzen 5 8400F,Ryzen 5 8500G,Ryzen 5 8600G,Ryzen 7 8700F,Ryzen 7 8700G,Ryzen 5 9600,Ryzen 5 9600X,Ryzen 7 9700X,Ryzen 7 9800X3D,Ryzen 9 9900X,Ryzen 9 9900X3D,Ryzen 9 9950X,Ryzen 9 9950X3D'),
...cpu('Intel Core','LGA1151','i3-8100,i5-8400,i5-8600K,i7-8700,i7-8700K,i3-9100F,i5-9400F,i5-9600K,i7-9700K,i9-9900K'),
...cpu('Intel Core','LGA1200','i3-10100,i3-10100F,i5-10400,i5-10400F,i5-10600K,i7-10700,i7-10700K,i9-10900K,i5-11400,i5-11400F,i5-11600K,i7-11700,i7-11700K,i9-11900K'),
...cpu('Intel Core','LGA1700','i3-12100,i3-12100F,i5-12400,i5-12400F,i5-12600K,i5-12600KF,i7-12700,i7-12700K,i9-12900K,i3-13100,i3-13100F,i5-13400,i5-13400F,i5-13600K,i5-13600KF,i7-13700,i7-13700K,i9-13900K,i3-14100,i3-14100F,i5-14400,i5-14400F,i5-14600K,i5-14600KF,i7-14700,i7-14700K,i7-14700KF,i9-14900,i9-14900K,i9-14900KF'),
...cpu('Intel Core','LGA1851','Ultra 5 225,Ultra 5 225F,Ultra 5 245K,Ultra 5 245KF,Ultra 7 265,Ultra 7 265K,Ultra 7 265KF,Ultra 9 285,Ultra 9 285K')];
const mb=(type,list)=>L(list).map(n=>[n+' motherboard',0,type]);
const MB=[...mb('AM4 DDR4','A320M,A520M,B350,B450M,B450,B550M,B550,X470,X570'),...mb('AM5 DDR5','A620M,B650M,B650,B650E,X670,X670E,B840M,B850M,B850,X870,X870E'),...mb('LGA1151 DDR4','H310M,B360M,B365M,Z390'),...mb('LGA1200 DDR4','H410M,B460M,H510M,B560M,Z490,Z590'),...mb('LGA1700 DDR4','H610M DDR4,B660M DDR4,B760M DDR4,Z690 DDR4,Z790 DDR4'),...mb('LGA1700 DDR5','H610M DDR5,B660M DDR5,B760M DDR5,B760 DDR5,Z690 DDR5,Z790 DDR5'),...mb('LGA1851 DDR5','H810M,B860M,B860,Z890')];
const RAM=['DDR4','DDR5'].flatMap(t=>L(t==='DDR4'?'8GB (1x8GB) 3200,16GB (2x8GB) 3200,16GB (2x8GB) 3600,32GB (2x16GB) 3200,32GB (2x16GB) 3600,64GB (2x32GB) 3200':'16GB (2x8GB) 5200,16GB (2x8GB) 6000,32GB (2x16GB) 5600,32GB (2x16GB) 6000,64GB (2x32GB) 6000,96GB (2x48GB) 6000').map(n=>[n+' '+t,0,t]));
// Graphics cards: models sold new or commonly found used
const gpu=(w,list)=>L(list).map(n=>[n,w]);
const GPU=[['None (built-in graphics)',0],...gpu(75,'GT 730 2GB,GT 1030 2GB,GTX 1050 Ti 4GB,GTX 1650 4GB,RTX 3050 6GB,RX 6400 4GB'),...gpu(130,'GTX 1060 6GB,GTX 1660 Super 6GB,GTX 1660 Ti 6GB,RTX 3050 8GB,RTX 4060 8GB,RTX 5050 8GB,RX 580 8GB,RX 5500 XT 8GB,RX 6500 XT 4GB,RX 6600 8GB,RX 7600 8GB,RX 9060 XT 8GB,RX 9060 XT 16GB,Arc A580 8GB,Arc B570 10GB'),...gpu(190,'GTX 1070 8GB,GTX 1080 8GB,RTX 2060 6GB,RTX 2060 Super 8GB,RTX 2070 Super 8GB,RTX 3060 12GB,RTX 3060 Ti 8GB,RTX 4060 Ti 8GB,RTX 4060 Ti 16GB,RTX 5060 8GB,RTX 5060 Ti 8GB,RTX 5060 Ti 16GB,RX 5700 XT 8GB,RX 6650 XT 8GB,RX 6700 XT 12GB,RX 7600 XT 16GB,Arc A750 8GB,Arc A770 16GB,Arc B580 12GB'),...gpu(270,'RTX 2080 Ti 11GB,RTX 3070 8GB,RTX 3070 Ti 8GB,RTX 4070 12GB,RTX 4070 Super 12GB,RTX 4070 Ti Super 16GB,RTX 5070 12GB,RX 6750 XT 12GB,RX 6800 16GB,RX 7700 XT 12GB,RX 7800 XT 16GB,RX 9070 16GB'),...gpu(360,'RTX 3080 10GB,RTX 3090 24GB,RTX 4080 Super 16GB,RTX 5070 Ti 16GB,RTX 5080 16GB,RX 6800 XT 16GB,RX 6900 XT 16GB,RX 7900 XT 20GB,RX 7900 XTX 24GB,RX 9070 XT 16GB'),...gpu(575,'RTX 4090 24GB,RTX 5090 32GB')];
const plain=list=>L(list).map(n=>[n,0]);
const P={Processor:CPU,Motherboard:MB,Memory:RAM,'Graphics card':GPU,
Storage:plain('256GB SATA SSD,512GB SATA SSD,1TB SATA SSD,2TB SATA SSD,256GB NVMe SSD,512GB NVMe SSD,1TB NVMe SSD,2TB NVMe SSD,4TB NVMe SSD,1TB HDD,2TB HDD,4TB HDD'),
'Power supply':L('Ant Esports VS500L 500,Cooler Master MWE 450 Bronze 450,Corsair CV550 550,MSI MAG A550BN 550,DeepCool PK550D 550,MSI MAG A650BN 650,Corsair CX650 650,DeepCool PK650D 650,Cooler Master MWE 650 Bronze 650,Corsair RM750e 750,MSI MAG A750GL 750,DeepCool PX850G 850,Corsair RM850e 850,MSI MPG A1000G 1000').map(x=>{const w=+x.split(' ').pop();return[x+'W',w]}),
Cooler:plain('Stock cooler (in the box),DeepCool AG400,DeepCool AK400,DeepCool AK620,Cooler Master Hyper 212,Thermalright Peerless Assassin 120 SE,Thermalright Phantom Spirit 120,Ant Esports ICE-C612,DeepCool LE520 240mm liquid,Cooler Master MasterLiquid 240L,DeepCool LS720 360mm liquid,NZXT Kraken 360 liquid'),
Cabinet:plain('Ant Esports ICE-100,Ant Esports ICE-130AG,Ant Esports ICE-200TG,Ant Esports ICE-511MT,Antec NX200M,Antec AX61,Cooler Master MB311L ARGB,Cooler Master Q300L,Cooler Master TD500 Mesh,Corsair 3000D Airflow,Corsair 4000D Airflow,DeepCool Matrexx 40,DeepCool Matrexx 55,DeepCool CC560,DeepCool CH370,DeepCool CH510,DeepCool CH560,Fractal Pop Air,Fractal Meshify 2,Lian Li Lancool 216,Lian Li O11 Dynamic Evo,Montech Air 100,Montech Air 903,Montech X3 Mesh,MSI MAG Forge 100M,MSI MAG Forge 112R,NZXT H5 Flow,NZXT H6 Flow,Phanteks Eclipse G360A')};
const presets={40:['AMD Ryzen 5 5600GT','A520M motherboard','16GB (2x8GB) 3200 DDR4','None (built-in graphics)','512GB NVMe SSD','MSI MAG A550BN 550W','Stock cooler (in the box)','Ant Esports ICE-100'],
60:['AMD Ryzen 5 5600','B550M motherboard','16GB (2x8GB) 3200 DDR4','RX 7600 8GB','512GB NVMe SSD','MSI MAG A550BN 550W','Stock cooler (in the box)','Ant Esports ICE-130AG'],
80:['AMD Ryzen 5 5600','B550M motherboard','16GB (2x8GB) 3200 DDR4','RTX 3060 12GB','1TB NVMe SSD','MSI MAG A650BN 650W','Stock cooler (in the box)','Ant Esports ICE-200TG']},keys=Object.keys(P),sel={},price={};
const rows=$('rows');
keys.forEach(k=>{const r=document.createElement('div');r.className='pr';r.innerHTML=`<b>${k}</b><div class="cb"><input type="search" placeholder="Search ${k.toLowerCase()}…" aria-label="Search ${k}" autocomplete="off"><div class="dd" hidden></div></div><div class="shops"></div><input type="number" min="0" placeholder="₹ price" aria-label="${k} price">`;
const s=r.querySelector('.cb input'),dd=r.querySelector('.dd');
const pick=p=>{sel[k]=p;s.value=p?p[0]:'';dd.hidden=true;update()};
const list=all=>{const words=all?[]:s.value.toLowerCase().split(/\s+/).filter(Boolean);dd.textContent='';
const add=(t,p)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>pick(p);dd.appendChild(b)};
P[k].filter(p=>words.every(w=>p[0].toLowerCase().split(/[\s\-()]+/).some(t=>t.startsWith(w))||p[0].toLowerCase().includes(w+' '))).forEach(p=>add(p[0],p));
const typed=s.value.trim();if(!all&&typed)add(`Use “${typed}” (not in list, not checked)`,[typed,0,null]);dd.hidden=false};
s.onfocus=()=>{s.select();list(true)};s.oninput=()=>{if(!s.value){sel[k]=null;update()}list()};s.onkeydown=e=>{if(e.key==='Escape')dd.hidden=true;if(e.key==='Enter'){e.preventDefault();const b=dd.querySelector('button');if(b)b.click()}};
r.querySelector('.cb').addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget))dd.hidden=true});
r.querySelector('[type=number]').oninput=e=>{price[k]=Number(e.target.value)||0;update()};rows.appendChild(r)});
function update(){keys.forEach((k,i)=>{const box=rows.children[i].querySelector('.shops'),p=sel[k];box.textContent='';if(!p||/^(None|Stock)/.test(p[0]))return;const q=encodeURIComponent(p[0]);
[['Amazon',`https://www.amazon.in/s?k=${q}`],['Flipkart',`https://www.flipkart.com/search?q=${q}`],['MD',`https://mdcomputers.in/index.php?route=product/search&search=${q}`],['Vedant',`https://www.vedantcomputers.com/index.php?route=product/search&search=${q}`]].forEach(([n,u])=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.textContent=n;box.appendChild(a)})});
const c=sel.Processor,m=sel.Motherboard,r=sel.Memory,g=sel['Graphics card'],u=sel['Power supply'],bad=[];
const need=Math.round(((c?c[1]:0)+(g?g[1]:0)+90)*1.4);
if(c&&m&&c[2]&&m[2]&&!m[2].startsWith(c[2]))bad.push('The processor and motherboard sockets don’t match.');
if(m&&r&&m[2]&&r[2]&&!m[2].endsWith(r[2]))bad.push('The memory type doesn’t fit this motherboard.');
if(c&&c[2]&&g&&g[0].startsWith('None')&&!c[3])bad.push('This processor has no built-in graphics, so add a graphics card.');
if(u&&u[1]&&u[1]<need)bad.push(`Use a power supply of at least ${need}W.`);
const st=$('status');st.className=bad.length?'bad':'good';st.textContent=bad.length?'⚠ '+bad.join(' '):Object.values(sel).filter(Boolean).length?'✔ No problems found in these basic checks':'Pick a preset or choose parts';
$('watts').textContent=c||g?need+'W suggested PSU':'';$('total').textContent='₹'+Object.values(price).reduce((a,b)=>a+b,0).toLocaleString('en-IN')}
document.querySelectorAll('#builds .tab').forEach(t=>t.addEventListener('click',()=>{keys.forEach((k,i)=>{sel[k]=P[k].find(p=>p[0]===presets[t.dataset.b][i])||null;rows.children[i].querySelector('.cb input').value=sel[k]?sel[k][0]:''});update()}));
$('bud').oninput=e=>$('budv').textContent='₹'+Number(e.target.value).toLocaleString('en-IN');
$('rq').onsubmit=async e=>{e.preventDefault();const msg=$('rqm');let token='';try{token=localStorage.getItem('token')||''}catch(x){}
if(!token){msg.textContent='Please sign in first (top menu), then send.';return}
const uses=[...document.querySelectorAll('#uses input:checked')].map(i=>i.value).join(', '),parts=$('inc').checked?keys.map(k=>sel[k]&&sel[k][0]).filter(Boolean).join(' / '):'';
msg.textContent='Sending…';try{const r=await fetch(API+'/api/request',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({budget:$('bud').value,use:[uses,$('notes').value,parts].filter(Boolean).join(' | '),discord:$('dc').value})}),d=await r.json();if(!r.ok)throw new Error(d.error);e.target.reset();$('budv').textContent='₹60,000';msg.textContent='✅ Request sent! I’ll reply on Discord.'}catch(x){msg.textContent=x.message}};
update()})();
