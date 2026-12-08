{
const R=window.SALLES;
const C={A:'var(--red)',B:'var(--blue)',C:'#d99a00',D:'var(--green)'};
const LINES=[['A','Fondations','Premiers pas'],['B','Modèles et adressage','Parler la langue IP'],['C','Acheminement','Comment ça circule'],['D','Services et défense','Ce qui tourne dessus']];
const LABS={osi:"Lab : remets les couches OSI dans l'ordre",bin:'Lab : convertisseur binaire',subnet:'Lab : entraîneur de sous-réseaux',hs:'Lab : la poignée de main TCP',term:'Lab : terminal simulé'};
const XPQ=10,XPR=5,XPL=30,NEED=2,KEY='reseau101-v2';
let S={q:{},lab:{},rem:{},miss:{}};
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&d.q)S=Object.assign(S,d);}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\s\-_'"’«»]/g,'').replace(/\.$/,'');
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=id=>document.getElementById(id);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));

const flat=i=>{const o=[];R[i].tasks.forEach((t,ti)=>t.qs.forEach((q,qi)=>o.push({id:`${i}-${ti}-${qi}`,ti,qi,q})));return o};
const items=i=>{const F=flat(i);let d=F.filter(f=>S.q[f.id]).length,t=F.length;if(R[i].lab){t++;if(S.lab[R[i].lab])d++}return[d,t]};
const done=i=>{const[d,t]=items(i);return d===t};
const open=i=>i===0||done(i-1);
const NQ=R.reduce((a,r,i)=>a+flat(i).length,0),NL=R.filter(r=>r.lab).length,MAX=NQ*XPQ+NL*XPL;

function stats(){const xp=Object.values(S.q).reduce((a,v)=>a+(v.x||0),0)+Object.keys(S.lab).length*XPL;
 const n=Object.keys(S.q).length+Object.keys(S.lab).length,tot=NQ+NL;
 const RK=[[0,'Débutant'],[.15,'Apprenti'],[.35,'Technicien réseau'],[.6,'Administrateur'],[.85,'Analyste SOC']];
 $('xp').textContent=xp;$('rank').textContent=RK.filter(r=>xp>=r[0]*MAX).pop()[1];
 const p=Math.round(n/tot*100);$('pct').textContent=p+' % du parcours';$('bar').style.width=p+'%'}

const LOCK='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';

function map(){$('lines').innerHTML=LINES.map(([k,n,s])=>`<div class="ln" style="--c:${C[k]}"><div class="lname"><i>${k}</i><div>${n}<small>${s}</small></div></div><div class="track">${R.map((r,i)=>[r,i]).filter(([r])=>r.l===k).map(([r,i])=>{const[d,t]=items(i),op=open(i);const cl=!op?'lock':d===t?'done':d?'part':'';return`<button type="button" class="st ${cl}" style="--p:${Math.round(d/t*100)}%" data-r="${i}"><span class="dot">${!op?LOCK:d===t?'✓':i+1}</span><span><span class="nm">${r.t}</span><br><span class="pg">${op?`${d} / ${t}`:'Fermée'}</span></span></button>`}).join('')}</div></div>`).join('');
 document.querySelectorAll('.st').forEach(b=>b.onclick=()=>location.hash='salle-'+(+b.dataset.r+1))}

function room(i){const r=R[i];$('roomIn').style.setProperty('--c',C[r.l]);
 if(!open(i)){let p=0;while(open(p+1)&&p+1<i)p++;
  $('roomIn').innerHTML=`<div class="crumbs"><button type="button" id="back">← Plan du métro</button></div><div class="rhead"><p class="small">Ligne ${r.l} · Salle ${i+1}</p><h1>${r.t}</h1></div><div class="task locked"><p><b>Station fermée.</b> Termine d'abord la salle ${p+1} « ${R[p].t} » : toutes ses questions et son lab.</p><button type="button" class="pri" data-go="${p+1}">Aller à la salle ${p+1}</button></div>`;
  $('back').onclick=()=>location.hash='';document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.hash='salle-'+b.dataset.go);window.scrollTo(0,0);return}
 $('roomIn').innerHTML=`<div class="crumbs"><button type="button" id="back">← Plan du métro</button>${i>0?`<button type="button" data-go="${i}">← Salle ${i}</button>`:''}</div>
 <div class="rhead"><p class="small">Ligne ${r.l} · Salle ${i+1} sur ${R.length} · <span id="rp"></span></p><h1>${r.t}</h1>
 <p class="small">Les questions se débloquent dans l'ordre. Une erreur ouvre ${NEED} questions de renfort sur le même thème avant de pouvoir réessayer.</p></div>
 <div id="qa"></div>
 ${r.lab?`<article class="task lab"><h3><i>⚑</i>${LABS[r.lab]}</h3><div id="labBox"></div><div class="fb ok" id="labFb">${S.lab[r.lab]?'✓ Lab réussi · +'+XPL+' XP':''}</div></article>`:''}
 <div class="next" id="nx"></div>`;
 $('back').onclick=()=>location.hash='';
 document.querySelectorAll('.crumbs [data-go]').forEach(b=>b.onclick=()=>location.hash='salle-'+b.dataset.go);
 qa(i,false);
 if(r.lab)LAB[r.lab]($('labBox'),()=>{if(!S.lab[r.lab]){S.lab[r.lab]=1;save();$('labFb').textContent='✓ Lab réussi · +'+XPL+' XP';upd(i)}});
 upd(i);window.scrollTo(0,0)}

function remBox(id,tk){const st=S.rem[id],k=st.order[st.pos%st.order.length],f=tk.rf[k],a=st.ans;
 return`<div class="rem"><p class="remt"><b>Renfort</b> · ${st.got} / ${NEED} réussies</p><div class="score">${Array.from({length:NEED},(_,j)=>`<i class="${j<st.got?'f':''}"></i>`).join('')}</div>
 <p class="remq">${f[0]}</p><div class="chs">${f[1].map((c,j)=>`<button type="button" class="ch ${a==null?'':j===f[2]?'good':j===a?'badc':'dim'}" data-c="${j}" ${a==null?'':'disabled'}>${c}</button>`).join('')}</div>
 ${a==null?'':`<p class="fb ${a===f[2]?'ok':'no'}">${a===f[2]?'✓ Exact.':'✗ La bonne réponse était : <b>'+f[1][f[2]]+'</b>.'} ${f[3]}</p><button type="button" class="pri" id="remNext">${a===f[2]&&st.got>=NEED?'Retour à la question':'Question suivante'}</button>`}</div>`}

function qa(i,focus){const r=R[i],F=flat(i),act=F.findIndex(f=>!S.q[f.id]);
 $('qa').innerHTML=r.tasks.map((tk,ti)=>{const first=F.findIndex(f=>f.ti===ti);
  if(act!==-1&&first>act)return`<article class="task locked"><h3><i>${ti+1}</i>${tk.h}</h3><p class="small">${LOCK} Tâche verrouillée : valide d'abord les questions précédentes.</p></article>`;
  return`<article class="task"><h3><i>${ti+1}</i>${tk.h}</h3>${tk.c}${tk.qs.map((q,qi)=>{const id=`${i}-${ti}-${qi}`,k=F.findIndex(f=>f.id===id),v=S.q[id];
   if(v)return`<div class="q solved"><label>${q[0]}</label><div class="row"><input value="${esc(v.v)}" disabled aria-label="Ta réponse"></div><div class="fb ok">✓ Validé · +${v.x} XP${v.x<XPQ?' (après renfort)':''}</div></div>`;
   if(k!==act)return`<div class="q lockq small">${LOCK} Question ${qi+1} verrouillée</div>`;
   const rem=S.rem[id];
   return`<div class="q act" data-id="${id}"><label for="ans">${q[0]}</label><div class="row"><input id="ans" autocomplete="off" spellcheck="false" placeholder="Ta réponse" ${rem?'disabled':''}><button type="button" class="pri" id="chk" ${rem?'disabled':''}>Valider</button><button type="button" id="hb">Indice</button></div>
   <div class="fb ${rem?'no':''}" id="fb">${rem?`Mauvaise réponse. Avant de réessayer, réussis ${NEED} questions de renfort sur « ${tk.h} ».`:S.miss[id]?'Renfort validé. À toi : réessaie la question.':''}</div>${rem?remBox(id,tk):''}</div>`}).join('')}</article>`}).join('')
  +(act===-1?`<p class="donemsg"><b>Toutes les questions de la salle sont validées.</b>${r.lab&&!S.lab[r.lab]?' Termine le lab ci-dessous pour ouvrir la station suivante.':''}</p>`:'');
 if(act===-1)return;
 const{id,q,ti}=F[act],tk=r.tasks[ti],inp=$('ans'),fb=$('fb');
 const check=()=>{const v=inp.value.trim();if(!v)return;
  if(q[1].map(norm).includes(norm(v))){S.q[id]={v,x:S.miss[id]?XPR:XPQ};delete S.rem[id];save();qa(i,true);upd(i)}
  else{S.miss[id]=1;S.rem[id]={got:0,pos:0,ans:null,order:shuffle(tk.rf.map((_,j)=>j))};save();qa(i,false);const b=document.querySelector('.rem');if(b)b.scrollIntoView({block:'nearest',behavior:'smooth'})}};
 $('chk').onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()};
 $('hb').onclick=()=>{if(!document.querySelector('.act .hint'))fb.insertAdjacentHTML('beforebegin',`<div class="hint">Indice : ${q[2]}</div>`)};
 const st=S.rem[id];
 if(st){document.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{const f=tk.rf[st.order[st.pos%st.order.length]],c=+b.dataset.c;st.ans=c;if(c===f[2])st.got++;save();qa(i,false)});
  const nb=$('remNext');if(nb){nb.onclick=()=>{st.pos++;st.ans=null;if(st.got>=NEED){delete S.rem[id];save();qa(i,true)}else{save();qa(i,false)}};nb.focus({preventScroll:true})}}
 else if(focus)inp.focus({preventScroll:false})}

function upd(i){const[d,t]=items(i);$('rp').textContent=`${d} / ${t} validés`;stats();
 $('nx').innerHTML=i<R.length-1?(done(i)?`<button type="button" class="pri" data-go="${i+2}">Salle suivante : ${R[i+1].t} →</button>`:`<span class="small">${LOCK} La salle ${i+2} s'ouvre quand celle-ci est terminée (${d} / ${t}).</span>`):(done(i)?'<b>Dernière station atteinte. Bravo, tu as fait tout le parcours !</b>':'');
 $('nx').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.hash='salle-'+b.dataset.go)}

const LAB={
osi(box,win){const L=['Physique','Liaison de données','Réseau','Transport','Session','Présentation','Application'];let built=[];
 const draw=()=>{box.innerHTML=`<p>Clique les couches de la <b>1</b> (la plus basse) à la <b>7</b>.</p><div class="chips">${shuffle(L).map(x=>`<button type="button" class="chip ${built.includes(x)?'used':''}">${x}</button>`).join('')}</div><div class="stack7">${built.map((x,k)=>`<div>${k+1} · ${x}</div>`).join('')}</div>${built.length===7?'<p><b>Pile complète !</b></p><button type="button" id="osiR">Rejouer</button>':''}`;
  box.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{if(b.textContent===L[built.length]){built.push(b.textContent);draw();if(built.length===7)win()}else{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}});
  const rr=box.querySelector('#osiR');if(rr)rr.onclick=()=>{built=[];draw()}};draw()},
bin(box,win){let bits=Array(8).fill(0),tgt=rnd(1,255),streak=0;const W=[128,64,32,16,8,4,2,1];
 const draw=()=>{const v=bits.reduce((a,b,k)=>a+b*W[k],0);box.innerHTML=`<p>Allume les bons bits pour obtenir le nombre cible. 3 réussites pour valider le lab.</p><div class="score">${[0,1,2].map(k=>`<i class="${k<streak?'f':''}"></i>`).join('')}</div><p>Cible : <span class="big">${tgt}</span> &nbsp; Ta valeur : <span class="big">${v}</span></p><div class="bits">${bits.map((b,k)=>`<button type="button" class="${b?'on':''}" data-k="${k}" aria-label="bit de poids ${W[k]}">${b}<small>${W[k]}</small></button>`).join('')}</div><p class="mono">${bits.join('')}</p>`;
  box.querySelectorAll('.bits button').forEach(b=>b.onclick=()=>{bits[+b.dataset.k]^=1;const nv=bits.reduce((a,x,k)=>a+x*W[k],0);if(nv===tgt){streak=Math.min(3,streak+1);if(streak===3)win();setTimeout(()=>{tgt=rnd(1,255);bits=Array(8).fill(0);draw()},700)}draw()})};draw()},
subnet(box,win){let streak=0,cur;const ip2s=n=>[24,16,8,0].map(s=>(n>>>s)&255).join('.');
 const gen=()=>{const p=rnd(20,30),f=[[10,rnd(0,255)],[172,rnd(16,31)],[192,168]][rnd(0,2)],ip=((f[0]<<24)|(f[1]<<16)|(rnd(0,255)<<8)|rnd(1,254))>>>0,m=(~0<<(32-p))>>>0,net=(ip&m)>>>0,bc=(net|~m)>>>0,k=rnd(0,2);
  cur={txt:`${ip2s(ip)}/${p}`,ans:[ip2s(net),ip2s(bc),String(2**(32-p)-2)][k],ask:["l'adresse réseau","l'adresse de broadcast","le nombre d'hôtes utilisables"][k],m:ip2s(m)}};
 const draw=(msg='')=>{box.innerHTML=`<p>Calcule ce qui est demandé. 3 bonnes réponses d'affilée pour valider. Astuce : trouve l'octet intéressant du masque et son nombre magique.</p><div class="score">${[0,1,2].map(k=>`<i class="${k<streak?'f':''}"></i>`).join('')}</div><p>Adresse : <span class="big mono">${cur.txt}</span></p><label for="snIn"><b>Donne ${cur.ask}</b></label><div class="row" style="margin-top:8px"><input id="snIn" autocomplete="off" placeholder="Ta réponse"><button type="button" class="pri" id="snOk">Valider</button><button type="button" id="snSkip">Autre exercice</button></div><div class="fb">${msg}</div>`;
  const inp=box.querySelector('#snIn'),go=()=>{const v=inp.value.trim();if(!v)return;if(v===cur.ans){streak=Math.min(3,streak+1);if(streak===3)win();gen();draw('<span style="color:var(--ok);font-weight:600">✓ Exact !</span>')}else{const c=cur.ans,mk=cur.m;streak=0;gen();draw(`<span style="color:var(--bad)">Raté : la réponse était ${c} (masque ${mk}). Le compteur repart à zéro, nouvel exercice.</span>`)}};
  box.querySelector('#snOk').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};box.querySelector('#snSkip').onclick=()=>{gen();draw()}};gen();draw()},
hs(box,win){const st=[['c','SYN','seq=100',"Le client demande l'ouverture et annonce son numéro de séquence."],['s','SYN-ACK','seq=300, ack=101',"Le serveur accepte, accuse réception (100 + 1) et donne son propre numéro."],['c','ACK','ack=301',"Le client confirme (300 + 1). La connexion est établie, les données peuvent circuler."]];let k=-1;
 const draw=()=>{const s=st[k];box.innerHTML=`<p>Fais avancer l'échange pas à pas.</p><div class="hs"><div class="node">Client<br><span class="small">192.168.1.25</span></div><div class="wire">${s?`<span class="pkt" id="pkt" style="left:${s[0]==='c'?'0':'calc(100% - 110px)'}">${s[1]}</span>`:''}</div><div class="node">Serveur<br><span class="small">port 443</span></div></div><p>${s?`<b>${k+1}/3 · ${s[1]}</b> <span class="mono">(${s[2]})</span> — ${s[3]}`:'Prêt.'}</p><button type="button" class="pri" id="hsN">${k<2?'Étape suivante':'Recommencer'}</button>`;
  const p=box.querySelector('#pkt');if(p)requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.left=s[0]==='c'?'calc(100% - 110px)':'0'}));
  box.querySelector('#hsN').onclick=()=>{k=k<2?k+1:-1;draw();if(k===2)win()}};draw()},
term(box,win){const used=new Set();const D={'intranet.local':'10.0.0.15','google.com':'142.250.179.110','scada.local':'10.20.0.5','exemple.com':'93.184.215.14'};
 box.innerHTML=`<p>Tape <code>help</code> pour la liste des commandes. Utilise <code>ipconfig</code>, <code>ping</code>, <code>tracert</code> et <code>nslookup</code> au moins une fois pour valider le lab.</p><div class="term" id="tout" role="log" aria-live="polite"></div><div class="tin"><input id="tcmd" autocomplete="off" spellcheck="false" placeholder="ipconfig" aria-label="Commande"><button type="button" class="pri" id="trun">Entrée</button></div>`;
 const out=box.querySelector('#tout'),inp=box.querySelector('#tcmd'),put=t=>{out.appendChild(document.createTextNode(t+'\n'));out.scrollTop=out.scrollHeight};
 const res=h=>/^\d+\.\d+\.\d+\.\d+$/.test(h)?h:D[h.toLowerCase()];
 const cmd={help:()=>'Commandes : ipconfig, ipconfig /all, ping <hôte>, tracert <hôte>, nslookup <nom>, arp -a, netstat -an, clear\nNoms connus : intranet.local, scada.local, google.com, exemple.com',
  ipconfig:a=>'Carte Ethernet Ethernet :\n   Suffixe DNS propre à la connexion : local\n'+(a==='/all'?'   Adresse physique . . . . . . . . : 3C-52-82-4A-1F-07\n   DHCP activé . . . . . . . . . . . : Oui\n':'')+'   Adresse IPv4. . . . . . . . . . . : 192.168.1.25\n   Masque de sous-réseau . . . . . . : 255.255.255.0\n   Passerelle par défaut . . . . . . : 192.168.1.1'+(a==='/all'?'\n   Serveur DHCP . . . . . . . . . . : 192.168.1.1\n   Serveurs DNS . . . . . . . . . .  : 192.168.1.1':''),
  ping:h=>{if(!h)return'Usage : ping <hôte>';const ip=res(h);if(!ip)return`La requête Ping n'a pas pu trouver l'hôte ${h}.`;if(ip==='10.20.0.5')return`Envoi d'une requête 'Ping' ${ip} avec 32 octets de données :\nDélai d'attente de la demande dépassé.\nDélai d'attente de la demande dépassé.\nDélai d'attente de la demande dépassé.\nDélai d'attente de la demande dépassé.\n\nPaquets : envoyés = 4, reçus = 0, perdus = 4 (perte 100%)\n→ Réseau OT isolé par le pare-feu : comportement normal.`;const ms=ip.startsWith('192.168')?1:ip.startsWith('10.')?3:38;return`Envoi d'une requête 'Ping' ${ip} avec 32 octets de données :\n`+[0,1,2,3].map(()=>`Réponse de ${ip} : octets=32 temps=${ms+rnd(0,4)} ms TTL=${ip.startsWith('192.168')?64:ip.startsWith('10.')?63:115}`).join('\n')+`\n\nPaquets : envoyés = 4, reçus = 4, perdus = 0 (perte 0%)`},
  tracert:h=>{if(!h)return'Usage : tracert <hôte>';const ip=res(h);if(!ip)return`Impossible de résoudre le nom ${h}.`;const hops=ip.startsWith('10.')?['192.168.1.1',ip]:['192.168.1.1','10.10.0.1','41.79.216.1','196.49.14.9','72.14.215.85',ip];return`Détermination de l'itinéraire vers ${ip} avec un maximum de 30 sauts :\n\n`+hops.map((x,k)=>`  ${k+1}    ${k*6+1+rnd(0,2)} ms    ${k*6+2+rnd(0,2)} ms    ${k*6+1+rnd(0,3)} ms  ${x}`).join('\n')+'\n\nItinéraire déterminé.'},
  nslookup:h=>{if(!h)return'Usage : nslookup <nom>';const ip=D[h.toLowerCase()];return`Serveur :   box.local\nAddress:  192.168.1.1\n\n`+(ip?`Réponse ne faisant pas autorité :\nNom :    ${h.toLowerCase()}\nAddress:  ${ip}`:`*** box.local ne parvient pas à trouver ${h} : Non-existent domain`)},
  arp:a=>a==='-a'?'Interface : 192.168.1.25 --- 0x7\n  Adresse Internet      Adresse physique      Type\n  192.168.1.1           00-1a-2b-3c-4d-5e     dynamique\n  192.168.1.40          b8-27-eb-12-9a-03     dynamique\n  192.168.1.255         ff-ff-ff-ff-ff-ff     statique':'Usage : arp -a',
  netstat:a=>a==='-an'||a==='-ano'?'Connexions actives\n\n  Proto  Adresse locale         Adresse distante        État\n  TCP    0.0.0.0:135            0.0.0.0:0               LISTENING\n  TCP    0.0.0.0:445            0.0.0.0:0               LISTENING\n  TCP    0.0.0.0:3389           0.0.0.0:0               LISTENING\n  TCP    192.168.1.25:52344     142.250.179.110:443     ESTABLISHED\n  UDP    0.0.0.0:5353           *:*':'Usage : netstat -an'};
 put('Microsoft Windows (simulation)\n');
 const run=()=>{const line=inp.value.trim();inp.value='';if(!line)return;put('C:\\> '+line);const [c,...a]=line.split(/\s+/),k=c.toLowerCase();
  if(k==='clear'||k==='cls'){out.textContent='';return}const f=cmd[k];put(f?f(a.join(' ')):`'${c}' n'est pas reconnu. Tape help.`);put('');
  if(f){used.add(k);if(['ipconfig','ping','tracert','nslookup'].every(x=>used.has(x)))win()}};
 box.querySelector('#trun').onclick=run;inp.onkeydown=e=>{if(e.key==='Enter')run()}}
};

function route(){const m=location.hash.match(/^#salle-(\d+)$/);const i=m?+m[1]-1:-1;
 if(i>=0&&i<R.length){$('map').hidden=true;$('room').hidden=false;room(i)}else{$('room').hidden=true;$('map').hidden=false;map()}stats()}
let arm=0;$('reset').onclick=()=>{const b=$('reset');if(!arm){arm=1;b.textContent='Tout effacer ?';b.classList.add('pri');setTimeout(()=>{arm=0;b.textContent='Recommencer';b.classList.remove('pri')},4000)}else{S={q:{},lab:{},rem:{},miss:{}};save();arm=0;b.textContent='Recommencer';b.classList.remove('pri');route()}};
window.addEventListener('hashchange',route);route();
}
