
const $=s=>document.querySelector(s),POS=['GOL','ZAG','LD','LE','VOL','MC','MEI','PE','PD','ATA'],ST=['RIT','CHU','PAS','DRI','DEF','FIS'];
const GRP={GOL:'GOL',ZAG:'DEF',LD:'DEF',LE:'DEF',VOL:'MEI',MC:'MEI',MEI:'MEI',PE:'ATA',PD:'ATA',ATA:'ATA'};
const BIAS={GOL:[-25,-35,-10,-15,0,5],ZAG:[-8,-20,-5,-12,10,8],LD:[5,-12,2,2,2,0],LE:[5,-12,2,2,2,0],VOL:[-5,-8,6,0,8,6],MC:[-2,-5,8,5,-2,0],MEI:[0,2,8,9,-12,-6],PE:[10,2,2,9,-18,-10],PD:[10,2,2,9,-18,-10],ATA:[6,10,-2,4,-22,2]};
const NUMS=[10,9,11,7,8,5,4,3,2,6,1,17,20,23],AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const tierOf=r=>r<65?'bronze':r<75?'prata':r<85?'ouro':'especial',cl=v=>Math.max(30,Math.min(99,Math.round(v)));
const genStats=(r,pos,rnd)=>BIAS[pos].map(b=>cl(r+b+(rnd()*12-6)));
const seeded=()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647};
const UN=(()=>{const u=[...NUMS];for(let n=1;u.length<80;n++)if(!u.includes(n))u.push(n);return u})();
function seed(){const rnd=seeded(),names=[...REAL,...AZ.split('').map((l,i)=>l+'.'+AZ[(i+1)%26]+'.')];
 return names.map((n,i)=>{const pos=POS[(i*3+Math.floor(i/10))%10];return{id:i+1,name:n,rating:60,pos,tier:'bronze',stats:[60,60,60,60,60,60],sk:1,wf:1,foot:'D',num:UN[i],img:''}})}
const defCh=()=>({year:2026,next:8,teams:['SG Sistemas','DB1 Global Software','TecnoSpeed','Benner','Axion','GetCard','Elotech'].map((n,i)=>({id:i+1,name:n})),games:[]});
const newT=n=>({n,size:7,gk:true,f:'',ids:[]});
let PS=null,curTab='jog';
const KEY='fut-sg-sports-v2';let S={players:seed(),next:200,t:{A:newT('Time A'),B:newT('Time B')},ch:defCh()};
try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&x.players&&x.t)S=x}catch(e){}
const save=()=>{PS=null;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!save.w){save.w=1;setTimeout(()=>toast('Não foi possível guardar neste navegador (armazenamento cheio ou bloqueado). Use fotos menores.'),0)}}schedPush()};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ini=n=>n.replace(/\./g,' ').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const byId=id=>S.players.find(p=>p.id===id);
const sc=([d,m,a])=>(d-m)**2+(m-a)**2;
const forms=m=>{const o=[];for(let a=1;a<=4;a++)for(let k=1;k<=5;k++){const d=m-a-k;if(d>=1&&d<=5)o.push([d,k,a])}return o.sort((x,y)=>sc(x)-sc(y)).map(x=>x.join('-'))};
function normT(T){T.size=Math.max(4,Math.min(11,+T.size||7));if(T.gk===undefined)T.gk=T.f!=='4-2-1';const o=forms(T.size-(T.gk?1:0));if(!o.includes(T.f))T.f=o[0];T.ids=(T.ids||[]).slice(0,T.size);while(T.ids.length<T.size)T.ids.push(null);return T}
const fixAll=()=>{PS=null;normT(S.t.A);normT(S.t.B);if(!S.ch)S.ch=defCh();if(!S.matches)S.matches=[];if(!S.nm)S.nm=1;if(!S.game)S.game={when:'',place:'',limit:14,conf:[],out:[]};if(!S.cfg)S.cfg={};S.players.forEach(p=>{if(p.tier==='auto')p.tier='bronze';if(p.tier==='fogo')p.tier='especial'});if(!S.results)S.results=[];if(!S.rn)S.rn=1};fixAll();
const PF='M80 0C99.2 0 118.4 3.4 134.4 9.2L148.8 17.2C155.2 20.7 158.4 25.3 160 32.2L160 197.8C160 202.4 158.4 205.8 155.2 208.1L86.4 227.7C83.2 228.8 81.6 230 80 230C78.4 230 76.8 228.8 73.6 227.7L4.8 208.1C1.6 205.8 0 202.4 0 197.8L0 32.2C1.6 25.3 4.8 20.7 11.2 17.2L25.6 9.2C41.6 3.4 60.8 0 80 0Z';
const ORN='<path class="or" d="M0 86L8 94L0 102ZM160 86L152 94L160 102ZM0 118L5 123L0 128ZM160 118L155 123L160 128ZM0 68L4 72L0 76ZM160 68L156 72L160 76ZM80 1.5L86 7.5L80 13.5L74 7.5Z"/><path class="or" d="M80 228L75 222.5L80 217L85 222.5Z"/><path class="o2" d="M22 12L44 6M138 12L116 6"/>';
const card=(p,k)=>{const t=tr(p),l=p.name.length,n=esc(p.name);return`<div class="cw ${t}"><div class="c ${t}" data-id="${p.id}"${k?` tabindex="0" role="button" aria-label="${n}, ${p.pos}, overall ${p.rating}. Abrir carta"`:''}><i class="fc"></i><i class="mb"></i><i class="pt"></i><svg class="fr" viewBox="0 0 160 230" aria-hidden="true"><path class="o1" d="${PF}" transform="translate(4 5.75) scale(.95)"/><path class="o2" d="${PF}" transform="translate(9 13) scale(.887)"/>${ORN}</svg><div class="rt"><b>${p.rating}</b><span>${p.pos}</span><u><i>SG</i></u></div><div class="ph">${p.img?`<img src="${esc(p.img)}" alt="Foto de ${n}">`:`<em aria-hidden="true">${esc(ini(p.name))}</em>`}</div><div class="sd"><span title="Melhor perna">${p.foot}</span><span title="Habilidades e perna fraca">${p.sk}·${p.wf}</span></div><div class="nm"><span class="${l>15?'x2':l>11?'x1':''}">${n}</span></div><div class="st">${p.stats.map((v,i)=>`<i><small>${ST[i]}</small><b>${v}</b></i>`).join('')}</div><div class="gl"></div><div class="ch">${crest(p)}<span class="n">${p.num||'-'}</span>${p.h?`<span class="ht">${(+p.h).toFixed(2).replace('.',',')} m</span>`:''}</div></div></div>`};

/* efeito 3D nas cartas */
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.c');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.transform=`perspective(700px) rotateY(${(x-.5)*18}deg) rotateX(${(.5-y)*18}deg) translateY(-4px)`});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.c');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});

/* abas */
const TABS=['jog','cri','pre','tim','res','mel','com','jgs','cam'];
function tab(t){curTab=t;TABS.forEach(k=>{$('#'+k).hidden=k!==t});document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t));({jog:list,tim:pitch,mel:rank,com:cmp,jgs:()=>{chk();if(!B)bnew()},cam:champ,pre,res:resTab})[t]?.()}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>b.dataset.tab==='cri'?openForm():tab(b.dataset.tab));

/* lista */
$('#fp').innerHTML='<option value="">Todas as posições</option>'+POS.map(p=>`<option>${p}</option>`).join('');
$('#f_p').innerHTML=POS.map(p=>`<option>${p}</option>`).join('');
function list(){const q=$('#q').value.toLowerCase().trim(),fp=$('#fp').value,ft=$('#ft').value;
 const a=S.players.filter(p=>(!q||p.name.toLowerCase().includes(q))&&(!fp||p.pos===fp)&&(!ft||tr(p)===ft));
 a.sort($('#so').value==='n'?(x,y)=>x.name.localeCompare(y.name):(x,y)=>y.rating-x.rating);
 $('#cnt').textContent=a.length+' cartas';
 $('#grid').innerHTML=a.length?a.map(p=>'<div class="gi">'+card(p,1)+pill(p)+'</div>').join(''):'<div class="empty">Nenhum jogador encontrado. Mude os filtros ou crie uma carta.</div>'}
['q','fp','ft','so'].forEach(i=>$('#'+i).oninput=list);
$('#grid').onclick=e=>{const c=e.target.closest('.c');if(c)openForm(byId(+c.dataset.id))};
$('#nova').onclick=()=>openForm();

/* formulário */
$('#sl').innerHTML=ST.map((s,i)=>`<label>${s}<input type="range" min="30" max="99" value="70" data-i="${i}"><output></output></label>`).join('');
let editing=null,curImg='',raw=null;
const cur=()=>({id:editing?editing.id:0,name:$('#f_n').value.trim()||'Sem nome',rating:+$('#f_r').value,pos:$('#f_p').value,tier:$('#f_t').value,stats:[...$('#sl').querySelectorAll('input')].map(i=>+i.value),sk:+$('#f_s').value,wf:+$('#f_w').value,foot:$('#f_f').value,num:+$('#f_c').value||0,h:+$('#f_h').value||0,club:$('#f_cl').value.trim().slice(0,30),cr:curCr,img:curImg});
function sync(){$('#fields').querySelectorAll('input[type=range]').forEach(i=>i.nextElementSibling.textContent=i.value);$('#pv').innerHTML=card(cur());numChk()}
function openForm(p){editing=p||null;const d=p||{name:'',rating:60,pos:'MC',tier:'bronze',club:'',cr:'',stats:[60,60,60,60,60,60],sk:1,wf:1,foot:'D',num:freeNum(),h:0,img:''};curImg=d.img||'';raw=null;
 $('#f_n').value=d.name;$('#f_r').value=d.rating;$('#f_p').value=d.pos;$('#f_t').value=d.tier;$('#f_s').value=d.sk;$('#f_w').value=d.wf;$('#f_f').value=d.foot;$('#f_c').value=d.num;$('#f_h').value=d.h||'';$('#f_cl').value=d.club||'';curCr=d.cr||'';$('#f_cr').value='';$('#f_cs').checked=!!d.img;$('#f_i').value='';$('#f_k').value=0;
 $('#sl').querySelectorAll('input').forEach((i,k)=>i.value=d.stats[k]);$('#del').hidden=$('#tocmp').hidden=!p;tab('cri');sync();window.scrollTo(0,0)}
$('#fields').addEventListener('input',sync);$('#fields').addEventListener('change',sync);
function proc(){if(!raw)return;const W=200,H=216,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true}),s=Math.max(W/raw.width,H/raw.height);x.drawImage(raw,(W-raw.width*s)/2,0,raw.width*s,raw.height*s);
 const tol=+$('#f_k').value;
 if(tol>0){const d=x.getImageData(0,0,W,H),a=d.data,seen=new Uint8Array(W*H),q=[],cs=[[0,0],[W-1,0],[0,H-1],[W-1,H-1]],T=tol*4.4;
  const ref=cs.map(([px,py])=>{const i=(py*W+px)*4;return[a[i],a[i+1],a[i+2]]});
  const near=i=>ref.some(r=>Math.abs(a[i]-r[0])+Math.abs(a[i+1]-r[1])+Math.abs(a[i+2]-r[2])<T);
  cs.forEach(([px,py])=>{q.push(py*W+px);seen[py*W+px]=1});
  while(q.length){const p=q.pop(),i=p*4;if(!near(i))continue;a[i+3]=0;const px=p%W,py=(p/W)|0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=px+dx,ny=py+dy;if(nx<0||ny<0||nx>=W||ny>=H)return;const n=ny*W+nx;if(!seen[n]){seen[n]=1;q.push(n)}})}
  x.putImageData(d,0,0)}
 curImg=c.toDataURL(tol>0?'image/webp':'image/jpeg',.85);sync()}
$('#f_i').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onerror=()=>toast('Não consegui ler esse arquivo. Tente outra foto.');r.onload=()=>{const im=new Image();im.onerror=()=>{curImg='';raw=null;sync();toast('Não consegui abrir essa foto. Use uma imagem JPG ou PNG.')};im.onload=()=>{raw=im;proc();toast('Foto carregada. Marque a autorização da pessoa e salve a carta.')};im.src=r.result};r.readAsDataURL(f)};
$('#f_k').oninput=proc;
$('#rmimg').onclick=()=>{curImg='';raw=null;$('#f_i').value='';$('#f_k').value=0;sync()};
$('#rand').onclick=()=>{const v=genStats(+$('#f_r').value,$('#f_p').value,Math.random);$('#sl').querySelectorAll('input').forEach((i,k)=>i.value=v[k]);$('#f_s').value=1+Math.floor(Math.random()*5);$('#f_w').value=1+Math.floor(Math.random()*5);sync()};
$('#save').onclick=()=>{if(!numChk()){$('#f_c').focus();return}if(curImg&&!$('#f_cs').checked){toast('Para salvar a foto, marque a autorização da pessoa.');$('#f_cs').focus();return}const c=cur();if(editing)Object.assign(byId(editing.id)||editing,c);else{c.id=S.next++;S.players.push(c)}save();tab('jog');toast('Carta salva.')};
$('#del').onclick=()=>{if(!editing||!confirm('Excluir '+editing.name+'?'))return;const id=editing.id;S.players=S.players.filter(p=>p.id!==id);['A','B'].forEach(t=>S.t[t].ids=S.t[t].ids.map(i=>i===id?null:i));save();tab('jog')};
$('#tocmp').onclick=()=>{const id=editing.id;tab('com');$('#ca').value=id;cmp()};

/* campo: times de 4 a 11 jogadores */
function slots(T,t){const L=T.f.split('-').map(Number),G=['DEF','MEI','ATA'],o=[],x0=T.gk?20:10,dx=(43-x0)/2;
 if(T.gk)o.push({g:'GOL',x:6,y:50});
 L.forEach((k,li)=>{for(let i=0;i<k;i++)o.push({g:G[li],x:x0+li*dx,y:(i+1)/(k+1)*100})});
 return o.map(s=>({...s,x:t==='B'?100-s.x:s.x}))}
$('#tps').innerHTML=['A','B'].map(t=>`<div class="tp"><input class="tn" data-t="${t}" aria-label="Nome do time ${t}"><div class="ov" id="ov${t}">0</div><div class="tr"><select class="ts" data-t="${t}" aria-label="Jogadores">${[4,5,6,7,8,9,10,11].map(n=>`<option value="${n}">${n} jogadores</option>`).join('')}</select><select class="tf" data-t="${t}" aria-label="Formação"></select><label><input type="checkbox" class="tg" data-t="${t}"> Goleiro</label></div><small id="nj${t}"></small></div>`).join('');
$('#tps').oninput=e=>{const t=e.target.dataset.t;if(t&&e.target.classList.contains('tn')){S.t[t].n=e.target.value;save()}};
$('#tps').onchange=e=>{const el=e.target,t=el.dataset.t;if(!t)return;const T=S.t[t];if(el.classList.contains('ts'))T.size=+el.value;else if(el.classList.contains('tf'))T.f=el.value;else if(el.classList.contains('tg'))T.gk=el.checked;normT(T);save();pitch()};
$('#clr').onclick=()=>{['A','B'].forEach(t=>S.t[t].ids=Array(S.t[t].size).fill(null));save();pitch()};
function fill(pool){const used=new Set(),sl={A:slots(S.t.A,'A'),B:slots(S.t.B,'B')},mx=Math.max(sl.A.length,sl.B.length),ok=x=>!used.has(x.id);
 ['A','B'].forEach(t=>S.t[t].ids=Array(S.t[t].size).fill(null));
 for(let i=0;i<mx;i++)(i%2?['B','A']:['A','B']).forEach(t=>{if(i>=sl[t].length)return;const g=sl[t][i].g;
  const p=pool.find(x=>ok(x)&&GRP[x.pos]===g)||pool.find(x=>ok(x)&&(g==='GOL'||x.pos!=='GOL'))||pool.find(ok);if(p){used.add(p.id);S.t[t].ids[i]=p.id}})}
$('#auto').onclick=()=>{fill([...S.players].sort((a,b)=>b.rating-a.rating));save();pitch()};

/* melhores */
const val=(p,k)=>{if(k==='r')return p.rating;if(k==='h')return p.sk;if(k==='w')return p.wf;return p.stats[+k]};
function rank(){const k=$('#mk').value,g=$('#mg').value,a=S.players.filter(p=>!g||GRP[p.pos]===g).sort((x,y)=>val(y,k)-val(x,k)||y.rating-x.rating).slice(0,10),mx=(k==='h'||k==='w')?5:/^[0-5r]$/.test(k)?99:Math.max(1,...a.map(p=>val(p,k))),live=false;
 if(!a.length||(live&&val(a[0],k)===0)){$('#pod').innerHTML='';$('#rkl').innerHTML='<div class="empty">Ainda não há dados nesta categoria. Lance uma súmula na aba Pós-jogo.</div>';return}
 $('#pod').innerHTML=[[a[1],2],[a[0],1],[a[2],3]].filter(x=>x[0]).map(([p,n])=>`<div>${n}º lugar ${card(p,1)}<span>${val(p,k)}</span></div>`).join('');
 $('#rkl').innerHTML=a.slice(3).map((p,i)=>`<button class="rk" data-id="${p.id}"><b>${i+4}</b><span>${esc(p.name)} <small style="color:var(--mut)">${p.pos}</small></span><span class="bb"><i style="width:${val(p,k)/mx*100}%"></i></span><b>${val(p,k)}</b></button>`).join('')}
['mk','mg'].forEach(i=>$('#'+i).onchange=rank);
$('#pod').onclick=$('#rkl').onclick=e=>{const c=e.target.closest('[data-id]');if(c)openForm(byId(+c.dataset.id))};

/* comparar */
const avgP=()=>{const n=S.players.length||1,m=f=>Math.round(S.players.reduce((s,p)=>s+f(p),0)/n);return{id:0,name:'Média geral',rating:m(p=>p.rating),pos:'---',tier:'prata',stats:ST.map((s,i)=>m(p=>p.stats[i])),sk:m(p=>p.sk),wf:m(p=>p.wf),foot:'-',num:0,img:''}};
const cp=v=>+v?byId(+v):avgP();
function cmp(){const fill2=(el,def)=>{const v=el.value;el.innerHTML='<option value="0">Média geral</option>'+[...S.players].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}">${esc(p.name)} (${p.rating})</option>`).join('');el.value=v&&[...el.options].some(o=>o.value===v)?v:def};
 if($('#ca').options.length!==S.players.length+1){fill2($('#ca'),String(S.players[0]?.id||0));fill2($('#cb'),String(S.players[1]?.id||0))}
 const a=cp($('#ca').value),b=cp($('#cb').value);
 $('#cmc').innerHTML=card(a)+card(b);
 const R=[['OVR',p=>p.rating,99],...ST.map((s,i)=>[s,p=>p.stats[i],99]),['HAB',p=>p.sk,5],['PF',p=>p.wf,5]];
 $('#cmr').innerHTML=R.map(([n,f,m])=>{const x=f(a),y=f(b);return`<div class="cr"><span class="${x>y?'w':''}">${x}</span><div class="bb ${x>y?'w':''}"><i style="width:${x/m*100}%"></i></div><span>${n}</span><div class="bb ${y>x?'w':''}" style="direction:ltr"><i style="width:${y/m*100}%"></i></div><span class="${y>x?'w':''}">${y}</span></div>`}).join('')}
$('#ca').onchange=$('#cb').onchange=cmp;

/* jogos */
$('#gb').onclick=e=>{const b=e.target.closest('button');if(!b)return;['sor','pac','bat'].forEach(k=>$('#g_'+k).hidden=k!==b.dataset.g);document.querySelectorAll('#gb button').forEach(x=>x.className=x===b?'btn':'btn g')};
let sel=new Set(),B=null,packs=0;
function chk(){const q=$('#sq').value.toLowerCase().trim();$('#chk').innerHTML=[...S.players].filter(p=>!q||p.name.toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<label class="ck"><input type="checkbox" data-id="${p.id}" ${sel.has(p.id)?'checked':''}><b>${p.rating}</b> ${esc(p.name)}</label>`).join('');$('#sn').textContent=sel.size+' presentes'}
$('#sq').oninput=chk;
$('#chk').onchange=e=>{const id=+e.target.dataset.id;e.target.checked?sel.add(id):sel.delete(id);$('#sn').textContent=sel.size+' presentes'};
$('#sclr').onclick=()=>{sel.clear();chk()};
function draw(bal){const k=sel.size;if(k<8||k>22){alert('Marque de 8 a 22 jogadores presentes.');return}const pool=S.players.filter(p=>sel.has(p.id));if(bal)return equilibrar(pool);pool.sort(()=>Math.random()-.5);const h=Math.ceil(k/2);applyTeams(pool.slice(0,h),pool.slice(h));save();tab('tim')}
$('#sbal').onclick=()=>draw(true);$('#sran').onclick=()=>draw(false);
function pull(){const w=S.players.map(p=>Math.exp(-(p.rating-60)/7)),t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t,i=0;while(i<w.length-1&&(r-=w[i])>0)i++;return S.players[i]}
$('#pkb').onclick=()=>{const k=$('#pkp');k.classList.remove('sh');void k.offsetWidth;k.classList.add('sh');$('#pkc').innerHTML='';setTimeout(()=>{k.classList.remove('sh');const p=pull();packs++;$('#pkc').innerHTML=`<div class="rv">${card(p)}</div>`;$('#pkt').textContent=`Pacotes abertos: ${packs}. Saiu ${p.name} (${p.rating}). Cartas mais fortes são mais raras.`},650)};
const BV=[['OVR',p=>p.rating],...ST.map((s,i)=>[s,p=>p.stats[i]]),['HAB',p=>p.sk],['PF',p=>p.wf]];
function bnew(){const p=[...S.players].sort(()=>Math.random()-.5);B={me:p[0],cpu:p[1],rev:false,sc:B?B.sc:[0,0],msg:'Escolha um atributo para disputar.'};bt()}
function bt(){$('#btm').innerHTML=`<div class="cmp">${card(B.me)}${B.rev?card(B.cpu):'<div class="back">?</div>'}</div><p class="sub" style="text-align:center">${B.msg}</p><div class="bar" style="justify-content:center">${B.rev?'<button class="btn" id="bnx">Próxima rodada</button>':BV.map(([n],i)=>`<button class="btn g" data-k="${i}">${n}</button>`).join('')}</div><p style="text-align:center;font:800 28px 'Barlow Condensed'">Você ${B.sc[0]} x ${B.sc[1]} Computador</p>`}
$('#btm').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='bnx')return bnew();if(B.rev)return;const[n,f]=BV[+b.dataset.k],x=f(B.me),y=f(B.cpu);B.rev=true;if(x>y){B.sc[0]++;B.msg=`Você venceu em ${n}: ${x} contra ${y}.`}else if(x<y){B.sc[1]++;B.msg=`O computador venceu em ${n}: ${y} contra ${x}.`}else B.msg=`Empate em ${n}.`;bt()};
$('#brs').onclick=()=>{B=null;bnew()};

/* campeonato */
function champ(){$('#cy').value=S.ch.year;
 $('#ctm').innerHTML=S.ch.teams.map(t=>`<div class="tm"><input data-id="${t.id}" value="${esc(t.name)}" aria-label="Nome da equipe"><button class="btn d" data-x="${t.id}" aria-label="Remover equipe">X</button></div>`).join('');table();fx()}
function table(){const T=S.ch.teams.map(t=>({t,j:0,v:0,e:0,d:0,gp:0,gc:0})),m=Object.fromEntries(T.map(r=>[r.t.id,r]));
 S.ch.games.forEach(g=>{if(g.ga===''||g.gb===''||g.ga==null||g.gb==null)return;const A=m[g.a],Bb=m[g.b];if(!A||!Bb)return;const x=+g.ga,y=+g.gb;A.j++;Bb.j++;A.gp+=x;A.gc+=y;Bb.gp+=y;Bb.gc+=x;if(x>y){A.v++;Bb.d++}else if(x<y){Bb.v++;A.d++}else{A.e++;Bb.e++}});
 T.forEach(r=>{r.p=r.v*3+r.e;r.sg=r.gp-r.gc});T.sort((a,b)=>b.p-a.p||b.sg-a.sg||b.gp-a.gp||a.t.name.localeCompare(b.t.name));
 $('#tb').innerHTML='<tr><th>#</th><th>Equipe</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th></tr>'+T.map((r,i)=>`<tr class="${r.t.id===1?'me':''}"><td>${i+1}</td><td>${esc(r.t.name)}</td><td><b>${r.p}</b></td><td>${r.j}</td><td>${r.v}</td><td>${r.e}</td><td>${r.d}</td><td>${r.gp}</td><td>${r.gc}</td><td>${r.sg}</td></tr>`).join('')}
function fx(){const g=S.ch.games,nm=id=>esc((S.ch.teams.find(t=>t.id===id)||{name:'?'}).name),rs=[...new Set(g.map(x=>x.r))];
 $('#fx').innerHTML=rs.length?rs.map(r=>`<div class="rd"><h4>Rodada ${r}</h4>${g.map((x,i)=>x.r===r?`<div class="gm"><input type="date" data-i="${i}" data-s="dt" value="${x.dt||''}" aria-label="Data do jogo"><span>${nm(x.a)}</span><input type="number" min="0" data-i="${i}" data-s="ga" value="${x.ga}" aria-label="Gols"><b>x</b><input type="number" min="0" data-i="${i}" data-s="gb" value="${x.gb}" aria-label="Gols"><span>${nm(x.b)}</span></div>`:'').join('')}</div>`).join(''):'<div class="empty">Nenhum jogo ainda. Toque em Gerar rodadas.</div>'}
$('#fx').oninput=e=>{const i=e.target.dataset.i;if(i==null)return;S.ch.games[i][e.target.dataset.s]=e.target.value;save();table()};
$('#cy').oninput=e=>{S.ch.year=+e.target.value;save()};
$('#ctm').oninput=e=>{const id=+e.target.dataset.id;if(!id)return;S.ch.teams.find(t=>t.id===id).name=e.target.value;save();table()};
$('#ctm').onchange=fx;
$('#ctm').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const id=+b.dataset.x;if(!confirm('Remover esta equipe e os jogos dela?'))return;S.ch.teams=S.ch.teams.filter(t=>t.id!==id);S.ch.games=S.ch.games.filter(g=>g.a!==id&&g.b!==id);save();champ()};
$('#cadd').onclick=()=>{S.ch.teams.push({id:S.ch.next++,name:'Nova equipe'});save();champ()};
$('#cgen').onclick=()=>{const a=S.ch.teams.map(t=>t.id);if(a.length<2)return;if(S.ch.games.length&&!confirm('Isso apaga os jogos e resultados atuais. Continuar?'))return;
 if(a.length%2)a.push(0);const n=a.length,out=[];
 for(let r=0;r<n-1;r++){for(let i=0;i<n/2;i++){const x=a[i],y=a[n-1-i];if(x&&y)out.push({r:r+1,a:r%2?y:x,b:r%2?x:y,ga:'',gb:''})}a.splice(1,0,a.pop())}
 if($('#cmod').value==='2')out.push(...out.map(g=>({r:g.r+n-1,a:g.b,b:g.a,ga:'',gb:''})));
 S.ch.games=out;save();table();fx()};
const tr=p=>p.tier==='auto'?'bronze':p.tier;
const pill=p=>`<div class="pl"><b>${p.pos}</b><span>${p.rating}</span></div>`;

/* ===== equilibrar times ===== */
function balance(pool){const n=pool.length,cap=[Math.ceil(n/2),Math.floor(n/2)];if(Math.random()<.5)cap.reverse();const T=[[],[]],sum=[0,0],gc=[{},{}],srt=[...pool].sort((a,b)=>b.rating-a.rating);
 [...srt.filter(p=>GRP[p.pos]==='GOL'),...srt.filter(p=>GRP[p.pos]!=='GOL')].forEach(p=>{const g=GRP[p.pos];let best=-1,bs=1e9;[0,1].forEach(t=>{if(T[t].length>=cap[t])return;const s=((gc[t][g]||0)-(gc[1-t][g]||0))*100+Math.abs(sum[t]+p.rating-sum[1-t]);if(s<bs){bs=s;best=t}});T[best].push(p);sum[best]+=p.rating;gc[best][g]=(gc[best][g]||0)+1});
 for(let it=0;it<60;it++){let sw=null,bd=Math.abs(sum[0]-sum[1]);T[0].forEach((x,i)=>T[1].forEach((y,j)=>{if(GRP[x.pos]!==GRP[y.pos])return;const d=Math.abs(sum[0]-sum[1]-2*(x.rating-y.rating));if(d<bd){bd=d;sw=[i,j]}}));if(!sw)break;const[i,j]=sw,x=T[0][i],y=T[1][j];T[0][i]=y;T[1][j]=x;sum[0]+=y.rating-x.rating;sum[1]+=x.rating-y.rating}
 return T}
function place(t,L){const T=S.t[t],sl=slots(T,t),ids=Array(sl.length).fill(null),left=[...L].sort((a,b)=>b.rating-a.rating);
 sl.forEach((s,i)=>{const k=left.findIndex(p=>GRP[p.pos]===s.g);if(k>=0){ids[i]=left[k].id;left.splice(k,1)}});
 sl.forEach((s,i)=>{if(ids[i]==null&&left.length)ids[i]=left.shift().id});T.ids=ids}
function applyTeams(A,B){[['A',A],['B',B]].forEach(([t,L])=>{const T=S.t[t],gk=L.some(p=>GRP[p.pos]==='GOL'),c={DEF:0,MEI:0,ATA:0,GOL:0};L.forEach(p=>c[GRP[p.pos]]++);T.size=L.length;T.gk=gk;
 const tg=[c.DEF+Math.max(0,c.GOL-1),c.MEI,c.ATA],o=forms(L.length-(gk?1:0));T.f=o.map(f=>[f,f.split('-').reduce((s,v,i)=>s+(v-tg[i])**2,0)]).sort((x,y)=>x[1]-y[1])[0][0];normT(T);place(t,L)})}
function equilibrar(pool){const[A,B]=balance(pool);applyTeams(A,B);save();const m=L=>(L.reduce((s,p)=>s+p.rating,0)/L.length).toFixed(1);tab('tim');toast(`Times equilibrados: overall médio ${m(A)} contra ${m(B)}.`)}
function confirmed(){return S.game.conf.slice(0,S.game.limit).map(byId).filter(Boolean)}
function eqConf(){const p=confirmed();if(p.length<8)return toast('Confirme pelo menos 8 jogadores para equilibrar os times.');if(p.length>22)return toast('O campo comporta no máximo 22 jogadores (11 contra 11).');equilibrar(p)}
$('#eqt').onclick=eqConf;$('#eqb').onclick=eqConf;

/* ===== bora pro jogo (presença) ===== */
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null};
function fillMe(sel){const el=$(sel),v=el.value||ls('fut-sg-me')||'';el.innerHTML='<option value="">Escolha seu nome</option>'+[...S.players].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');el.value=v}
function pre(){const g=S.game;$('#gw').value=g.when||'';$('#gp').value=g.place||'';$('#gl').value=g.limit;fillMe('#me');
 const cf=g.conf.slice(0,g.limit),wt=g.conf.slice(g.limit),li=(a,r)=>a.map((id,i)=>{const p=byId(id);return p?`<li>${r?(i+1)+'. ':''}${esc(p.name)}</li>`:''}).join('')||'<li>Ninguém ainda</li>';
 $('#pc').innerHTML=li(cf,1);$('#pw2').innerHTML=li(wt,1);$('#po').innerHTML=li(g.out);$('#pcn').textContent=`${cf.length}/${g.limit}`;
 $('#pwh').textContent=g.when?new Date(g.when).toLocaleString('pt-BR',{weekday:'long',day:'2-digit',month:'long',hour:'2-digit',minute:'2-digit'}):'Defina a data e o horário do próximo jogo';$('#pwp').textContent=g.place||''}
$('#gw').onchange=e=>{S.game.when=e.target.value;save();pre()};$('#gp').onchange=e=>{S.game.place=e.target.value.slice(0,60);save();pre()};
$('#gl').onchange=e=>{S.game.limit=Math.max(2,Math.min(50,+e.target.value||14));save();pre()};
$('#vou').onclick=()=>{const id=+$('#me').value;if(!id)return toast('Escolha seu nome primeiro.');ls('fut-sg-me',id);const g=S.game;g.out=g.out.filter(x=>x!==id);if(!g.conf.includes(id))g.conf.push(id);save();pre();const n=g.conf.indexOf(id);toast(n<g.limit?'Presença confirmada.':`Vagas esgotadas: você entrou na fila de espera (posição ${n-g.limit+1}).`)};
$('#nvou').onclick=()=>{const id=+$('#me').value;if(!id)return toast('Escolha seu nome primeiro.');ls('fut-sg-me',id);const g=S.game,was=g.conf.indexOf(id);g.conf=g.conf.filter(x=>x!==id);if(!g.out.includes(id))g.out.push(id);save();pre();const nx=was>=0&&was<g.limit&&g.conf[g.limit-1];toast(nx&&byId(nx)?`Presença cancelada. ${byId(nx).name} saiu da fila de espera e foi confirmado.`:'Presença cancelada.')};

/* ===== sincronização opcional com o servidor ===== */
let rev=0,api=false,ptm=null;
async function pull(first){try{const r=await fetch('api/state',{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();api=true;
 if(j.state&&j.rev!==rev){if(curTab==='cri')return;rev=j.rev;S=j.state;fixAll();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}const a=document.activeElement;if(curTab!=='cri'&&!document.querySelector('dialog[open]')&&!(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))tab(curTab)}
 else if(!j.state&&first){rev=j.rev;push()}}catch(e){api=false}}
function schedPush(){if(!api)return;clearTimeout(ptm);ptm=setTimeout(()=>{ptm=null;push()},250)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&api&&ptm){clearTimeout(ptm);ptm=null;push()}});
let pushing=false,again=false;
async function push(){if(pushing){again=true;return}pushing=true;try{const r=await fetch('api/state',{method:'PUT',headers:{'Content-Type':'application/json','If-Match':String(rev)},body:JSON.stringify(S)});if(r.status===409){await pull();toast('Outra pessoa alterou os dados agora. Atualizei a tela, tente de novo.')}else if(r.ok)rev=(await r.json()).rev}catch(e){}finally{pushing=false;if(again){again=false;push()}}}

/* ===== avisos, teclado e privacidade ===== */
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),4500)}
$('#aok').onclick=()=>{ls('fut-sg-aviso','1');$('#aviso').hidden=true};
$('nav').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const b=[...document.querySelectorAll('nav button')],i=b.indexOf(document.activeElement);if(i<0)return;b[(i+(e.key==='ArrowRight'?1:-1)+b.length)%b.length].focus();e.preventDefault()});
document.addEventListener('keydown',e=>{const c=e.target;if((e.key==='Enter'||e.key===' ')&&c.classList&&c.classList.contains('c')&&c.getAttribute('role')==='button'){e.preventDefault();c.click()}});
function init(){if(!ls('fut-sg-aviso'))$('#aviso').hidden=false;pull(true);setInterval(()=>{if(api&&!document.hidden)pull()},15000)}
/* ===== camisa única e altura ===== */
const freeNum=()=>{for(let n=1;n<=99;n++)if(!S.players.some(p=>p.num===n))return n;return 0};
function numChk(){const n=+$('#f_c').value,id=editing?editing.id:0,o=n&&S.players.find(p=>p.num===n&&p.id!==id),b=$('#nuw'),el=$('#f_c');
 if(!o){b.hidden=true;b.textContent='';el.removeAttribute('aria-invalid');return true}
 const fr=[];for(let i=1;i<=99;i++)if(!S.players.some(p=>p.num===i&&p.id!==id))fr.push(i);fr.sort((x,y)=>Math.abs(x-n)-Math.abs(y-n));
 b.textContent=`O número ${n} já está em uso por ${o.name}. Números livres perto: ${fr.slice(0,3).join(', ')}.`;b.hidden=false;el.setAttribute('aria-invalid','true');return false}

/* ===== dia do jogo e resultados da semana ===== */
const p2=n=>String(n).padStart(2,'0'),ymd=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,wdn=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
$('#qd').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=+b.dataset.d,now=new Date(),[hh,mm]=((S.game.when||'').slice(11,16)||'20:00').split(':').map(Number),x=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 x.setDate(x.getDate()+(d-x.getDay()+7)%7);x.setHours(hh,mm);if(x<now)x.setDate(x.getDate()+7);S.game.when=`${ymd(x)}T${p2(x.getHours())}:${p2(x.getMinutes())}`;save();pre()};
function resTab(){const g=S.game;$('#rnx').textContent=g.when?'Próximo jogo: '+new Date(g.when).toLocaleString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'Próximo jogo: defina a data na aba Bora pro jogo.';
 if(!$('#rd').value)$('#rd').value=ymd(new Date());if(!$('#ra').value)$('#ra').value=S.t.A.n;if(!$('#rb').value)$('#rb').value=S.t.B.n;rlist()}
function rlist(){const tn=id=>(S.ch.teams.find(t=>t.id===id)||{name:'?'}).name,ok=v=>v!==''&&v!=null,
 it=[...S.matches.map(m=>({d:m.date,a:m.tn[0],b:m.tn[1],ga:m.ga,gb:m.gb,n:'Súmula completa'})),...S.results.map(r=>({d:r.date,a:r.a,b:r.b,ga:r.ga,gb:r.gb,n:r.note,rid:r.id})),...S.ch.games.filter(g=>g.dt&&ok(g.ga)&&ok(g.gb)).map(g=>({d:g.dt,a:tn(g.a),b:tn(g.b),ga:+g.ga,gb:+g.gb,n:'Campeonato SG'}))].filter(x=>x.d).sort((x,y)=>y.d.localeCompare(x.d)),wk={};
 it.forEach(x=>{const d=wdn(x.d),m=new Date(d);m.setDate(d.getDate()-((d.getDay()+6)%7));(wk[ymd(m)]=wk[ymd(m)]||[]).push(x)});
 const f=s=>wdn(s).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
 $('#rl').innerHTML=Object.keys(wk).sort().reverse().map(k=>{const e=wdn(k);e.setDate(e.getDate()+6);return`<h3>Semana de ${f(k)} a ${f(ymd(e))}</h3>`+wk[k].map(x=>`<div class="rr"><span class="wd">${wdn(x.d).toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}</span><strong>${esc(x.a)} ${x.ga} x ${x.gb} ${esc(x.b)}</strong><span class="hint">${esc(x.n||'')}</span>${x.rid?`<button class="btn d" data-r="${x.rid}" aria-label="Excluir resultado">Excluir</button>`:'<span></span>'}</div>`).join('')}).join('')||'<div class="empty">Nenhum resultado ainda. Adicione o primeiro acima.</div>'}
$('#rsave').onclick=()=>{const d=$('#rd').value,a=$('#ra').value.trim().slice(0,30),b=$('#rb').value.trim().slice(0,30);if(!d||!a||!b)return toast('Informe a data e os nomes dos dois times.');
 S.results.push({id:S.rn++,date:d,a,b,ga:+$('#rga').value||0,gb:+$('#rgb').value||0,note:$('#rnote').value.trim().slice(0,80)});save();$('#rga').value=$('#rgb').value=0;$('#rnote').value='';rlist();toast('Resultado salvo.')};
$('#rl').onclick=e=>{const b=e.target.closest('[data-r]');if(b&&confirm('Excluir este resultado?')){S.results=S.results.filter(r=>r.id!==+b.dataset.r);save();rlist()}};

/* ===== time (clube) e escudo ===== */
let curCr='';
const CLM=Object.fromEntries(CLUBS.map(c=>[c[0].toLowerCase(),c]));
const hue=s=>{let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))%360;return h};
const abbr=n=>{const w=n.replace(/[^\p{L}\p{N} ]/gu,' ').split(/\s+/).filter(x=>x.length>1||/\d/.test(x));return(w.length>1?w.map(x=>x[0]).join(''):(w[0]||n)).slice(0,3).toUpperCase()};
function crest(p){if(p.cr)return`<img class="cr" src="${esc(p.cr)}" alt="Escudo: ${esc(p.club||'')}">`;if(!p.club)return'';const c=CLM[p.club.toLowerCase()],h=hue(p.club),c1=c?c[2]:`hsl(${h} 60% 45%)`,c2=c?c[3]:`hsl(${(h+40)%360} 65% 28%)`;
 return`<svg class="cb" viewBox="0 0 24 28" role="img" aria-label="Escudo: ${esc(p.club)}"><title>${esc(p.club)}</title><path d="M2 2h20v13c0 6-5 9-10 11C7 24 2 21 2 15z" fill="${c1}" stroke="#fff" stroke-width="1.4"/><path d="M12 2h10v13c0 6-5 9-10 11z" fill="${c2}"/><text x="12" y="17" text-anchor="middle">${esc(abbr(p.club))}</text></svg>`}
$('#clubs').innerHTML=CLUBS.map(c=>`<option value="${esc(c[0])}" label="${esc(c[1])}"></option>`).join('');
$('#f_cr').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onerror=()=>toast('Não consegui ler esse arquivo.');r.onload=()=>{const im=new Image();im.onerror=()=>toast('Não consegui abrir esse escudo. Use JPG ou PNG.');im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),s=Math.min(96/im.width,96/im.height);x.drawImage(im,(96-im.width*s)/2,(96-im.height*s)/2,im.width*s,im.height*s);curCr=c.toDataURL('image/png');sync()};im.src=r.result};r.readAsDataURL(f)};
$('#crx').onclick=()=>{curCr='';$('#f_cr').value='';sync()};

/* ===== campo escuro com cartas (estilo fut.gg) ===== */
const PSVG='<svg class="pls" viewBox="0 0 150 100" preserveAspectRatio="none" aria-hidden="true"><rect x="3" y="4" width="144" height="92"/><path d="M75 4V96"/><circle cx="75" cy="50" r="11"/><rect x="3" y="28" width="21" height="44"/><rect x="126" y="28" width="21" height="44"/><rect x="3" y="40" width="8" height="20"/><rect x="139" y="40" width="8" height="20"/><text x="36" y="93" text-anchor="middle">FUT SG</text><text x="114" y="93" text-anchor="middle">FUT SG</text></svg>';
let sl0=null;
function pitch(){let h=PSVG,mx=1;
 ['A','B'].forEach(t=>{const T=normT(S.t[t]),sl=slots(T,t),q=s=>document.querySelector(`${s}[data-t=${t}]`);mx=Math.max(mx,...T.f.split('-').map(Number));
  q('.tn').value=T.n;q('.ts').value=T.size;q('.tf').innerHTML=forms(T.size-(T.gk?1:0)).map(f=>`<option>${f}</option>`).join('');q('.tf').value=T.f;q('.tg').checked=T.gk;
  const pl=sl.map((s,i)=>byId(T.ids[i])).filter(Boolean);$('#ov'+t).textContent=pl.length?Math.round(pl.reduce((a,p)=>a+p.rating,0)/pl.length):0;$('#nj'+t).textContent=pl.length+' de '+sl.length+' posições preenchidas';
  h+=sl.map((s,i)=>{const p=byId(T.ids[i]),on=sl0&&sl0.t===t&&sl0.i===i;return`<div class="slot${on?' on':''}" style="left:${s.x}%;top:${s.y}%" data-t="${t}" data-i="${i}"><button class="sbtn" data-t="${t}" data-i="${i}"${p?' draggable="true"':''} aria-label="${esc(T.n)}, posição ${s.g}, ${p?esc(p.name):'vaga livre'}">${p?card(p):'<div class="cw es"><div class="c"><b>SG</b></div></div>'}</button><span class="chip">${s.g}</span>${p?`<button class="x" data-rm aria-label="Remover ${esc(p.name)}">×</button>`:''}</div>`}).join('')});
 const el=$('#pitch');el.style.setProperty('--sf',Math.min(.56,2.5/mx).toFixed(3));el.innerHTML=h;plist()}
function plist(){const q=$('#psq').value.toLowerCase().trim(),gf=$('#psg').value,used=new Set([...S.t.A.ids,...S.t.B.ids]),g=sl0?(slots(S.t[sl0.t],sl0.t)[sl0.i]||{}).g:'';
 const a=S.players.filter(p=>!used.has(p.id)&&(!q||p.name.toLowerCase().includes(q))&&(!gf||GRP[p.pos]===gf)).sort((x,y)=>(GRP[y.pos]===g)-(GRP[x.pos]===g)||y.rating-x.rating);
 $('#psh').textContent=sl0?`Vaga selecionada: ${g}. Toque em um jogador para colocar.`:'Toque em um jogador para colocar na primeira vaga livre da posição, ou arraste até o campo.';
 $('#plist').innerHTML=a.map(p=>`<div class="pc" draggable="true" data-id="${p.id}">${card(p,1)}</div>`).join('')||'<div class="empty">Ninguém disponível.</div>'}
function put(t,i,id){['A','B'].forEach(k=>{const j=S.t[k].ids.indexOf(id);if(j>=0)S.t[k].ids[j]=null});S.t[t].ids[i]=id;save()}
function placeAuto(id){const p=byId(id);if(!p)return;let tg=sl0;
 if(!tg){const g=GRP[p.pos];['A','B'].some(t=>slots(S.t[t],t).some((s,i)=>{if(!S.t[t].ids[i]&&s.g===g){tg={t,i};return true}}));if(!tg)['A','B'].some(t=>S.t[t].ids.some((x,i)=>{if(!x){tg={t,i};return true}}))}
 if(!tg)return toast('Não há vaga livre. Remova alguém no campo ou aumente o time.');put(tg.t,tg.i,id);sl0=null;pitch()}
$('#pitch').onclick=e=>{const s=e.target.closest('.slot');if(!s)return;const t=s.dataset.t,i=+s.dataset.i;if(e.target.closest('[data-rm]')){S.t[t].ids[i]=null;save();pitch();return}sl0=sl0&&sl0.t===t&&sl0.i===i?null:{t,i};pitch()};
$('#plist').onclick=e=>{const c=e.target.closest('.c[data-id]');if(c)placeAuto(+c.dataset.id)};
$('#psq').oninput=plist;$('#psg').onchange=plist;
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('.pc,.sbtn[draggable]');if(!c)return;const sl=c.classList.contains('sbtn');e.dataTransfer.setData('text/plain',JSON.stringify(sl?{id:S.t[c.dataset.t].ids[+c.dataset.i],t:c.dataset.t,i:+c.dataset.i}:{id:+c.dataset.id}));e.dataTransfer.effectAllowed='move'});
$('#pitch').addEventListener('dragover',e=>{if(e.target.closest('.slot'))e.preventDefault()});
$('#pitch').addEventListener('drop',e=>{const s=e.target.closest('.slot');if(!s)return;e.preventDefault();let d;try{d=JSON.parse(e.dataTransfer.getData('text/plain'))}catch(x){return}const t=s.dataset.t,i=+s.dataset.i;
 if(d.t){const cur=S.t[t].ids[i];S.t[d.t].ids[d.i]=cur||null;S.t[t].ids[i]=d.id;save()}else put(t,i,d.id);sl0=null;pitch()});

list();
init();
