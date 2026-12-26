// Replaces the site's built-in text with the admin's saved edits.
(()=>{const API='https://manjeet-assistant.manjeetgupta812111.workers.dev';let map={};
const norm=t=>t.replace(/\s+/g,' ').trim(),skip='script,style,textarea,#log,#page';
function node(n){const el=n.parentElement;if(!el||el.closest(skip))return;
if(n._orig===undefined||n.nodeValue!==n._shown){n._orig=n.nodeValue;n._shown=n.nodeValue}
const k=norm(n._orig),next=Object.prototype.hasOwnProperty.call(map,k)?n._orig.replace(n._orig.trim(),()=>map[k]):n._orig;
if(n.nodeValue!==next){n._shown=next;n.nodeValue=next}}
function walk(root){if(root.nodeType===3)return node(root);if(root.nodeType!==1)return;const w=document.createTreeWalker(root,4);let n;while((n=w.nextNode()))if(n.nodeValue.trim())node(n);
[root,...root.querySelectorAll('[placeholder]')].forEach(e=>{if(!e.placeholder)return;e._ph=e._ph??e.placeholder;e.placeholder=map[norm(e._ph)]??e._ph})}
window.siteText={set(m){map=m;walk(document.body)},norm};
new MutationObserver(list=>list.forEach(m=>m.type==='characterData'?node(m.target):m.addedNodes.forEach(walk))).observe(document.body,{childList:true,subtree:true,characterData:true});
window.siteText.ready=fetch(API+'/api/content').then(r=>r.ok?r.json():{}).then(m=>window.siteText.set(m)).catch(()=>{})})();
