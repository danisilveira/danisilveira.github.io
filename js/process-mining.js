/* ============ LAB · PROCESS MINING ============ */
(()=>{
const $p=s=>document.querySelector(s);
// atividades: nome, área, posição no mapa (linha do meio = caminho principal)
const ACT={A:['Receber proposta','Comercial',70,160],B:['Conferir documentos','Cadastro',220,160],C:['Pendência com cliente','Comercial',220,55],X:['Desistência','Comercial',380,55],D:['Análise cadastral','Cadastro',380,160],E:['Aprovação de exceção','Gerência',510,265],F:['Abrir conta','Operações',640,160],I:['Corrigir cadastro','Cadastro',760,265],H:['Enviar boas-vindas','Atendimento',800,160]};
const COL={Comercial:'#f7de6a',Cadastro:'#cfdcff',Gerência:'#d6e6b5',Operações:'#e5d3f0',Atendimento:'#ffd9a8'};
// o processo desenhado (o que o procedimento diz)
const DES=new Set(['A>B','B>C','C>B','C>X','B>D','D>E','D>F','E>F','F>H']);
// espera média até a próxima atividade, em horas
const WAIT={'A>B':6,'B>C':3,'C>B':50,'C>X':120,'B>D':12,'D>E':28,'E>F':5,'D>F':6,'F>H':1,'D>B':22,'F>I':40,'I>H':3};
// rotas do desenho: o caminho principal em linha reta, desvios em ângulo reto acima e abaixo
const RT={'A>B':[[126,160],[164,160]],'B>D':[[276,160],[324,160]],'D>F':[[436,160],[584,160]],'F>H':[[696,160],[744,160]],
 'B>C':[[208,138],[208,77]],'C>B':[[232,77],[232,138]],'C>X':[[276,55],[324,55]],
 'D>E':[[400,182],[400,265],[454,265]],'E>F':[[566,265],[620,265],[620,182]],'D>B':[[360,182],[360,215],[240,215],[240,182]],
 'F>I':[[660,182],[660,265],[704,265]],'I>H':[[790,243],[790,182]]};
const LB={'A>B':[145,152,'middle'],'B>D':[300,152,'middle'],'D>F':[510,152,'middle'],'F>H':[720,152,'middle'],'B>C':[203,110,'end'],'C>B':[237,110,'start'],'C>X':[300,47,'middle'],
 'D>E':[405,228,'start'],'E>F':[615,228,'end'],'D>B':[300,229,'middle'],'F>I':[665,228,'start'],'I>H':[796,214,'start']};
// geração do log: caminhos com suas probabilidades (o log é a fonte; mapa e variantes saem dele)
const PATHS=[['ABDFH',40],['ABDEFH',12],['ABCBDFH',16],['ABCBCBDFH',6],['ABCX',4],['ABCBCX',3],['ABDBDFH',8],['ABDFIH',7],['ABCBDBDFH',2],['ABDEFIH',2]];
let sd=7;const rnd=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const N=600,T0=Date.UTC(2025,6,1,11),LOG=[];
for(let c=1;c<=N;c++){let r=rnd()*100,p=PATHS[0][0];for(const [q,w] of PATHS){if(r<w){p=q;break}r-=w}
 let ts=T0+rnd()*90*864e5;for(let i=0;i<p.length;i++){if(i){const k=p[i-1]+'>'+p[i];ts+=WAIT[k]*(.35+rnd()*1.3)*36e5}LOG.push({c,a:p[i],ts})}}
// mineração: casos, variantes, conexões
const CASES={};LOG.forEach(e=>(CASES[e.c]=CASES[e.c]||[]).push(e));
const CL=Object.values(CASES).map(ev=>{const s=ev.map(e=>e.a).join('');return {ev,s,lt:(ev[ev.length-1].ts-ev[0].ts)/36e5,edges:ev.slice(1).map((e,i)=>({k:ev[i].a+'>'+e.a,w:(e.ts-ev[i].ts)/36e5})),rw:new Set(s).size<s.length}});
const ED={};CL.forEach(cs=>{const seen=new Set();cs.edges.forEach(x=>{const d=ED[x.k]||(ED[x.k]={k:x.k,n:0,cases:0,w:0});d.n++;d.w+=x.w;if(!seen.has(x.k)){d.cases++;seen.add(x.k)}})});Object.values(ED).forEach(d=>d.mw=d.w/d.n);
const NODE={};LOG.forEach(e=>NODE[e.a]=(NODE[e.a]||0)+1);
const VAR=Object.values(CL.reduce((m,cs)=>{const v=m[cs.s]||(m[cs.s]={s:cs.s,n:0,lt:[]});v.n++;v.lt.push(cs.lt);return m},{})).sort((a,b)=>b.n-a.n);
VAR.forEach(v=>{v.mlt=v.lt.reduce((a,b)=>a+b,0)/v.lt.length;v.ok=[...v.s].slice(1).every((a,i)=>DES.has(v.s[i]+'>'+a))});
const med=a=>{const s=a.slice().sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const dur=h=>h>=24?`${F(h/24,1)} d`:`${F(h,0)} h`;
const pc=n=>F(n/N*100,0)+'%';

let mode='freq',thr=0,sv=null;
const MODES={freq:'Frequência',time:'Tempo',dev:'Desvios'};
function map(){const W=112,H=44,maxN=Math.max(...Object.values(ED).map(d=>d.n)),maxW=Math.max(...Object.values(ED).filter(d=>d.cases>=N*.02).map(d=>d.mw)),V=sv!=null?VAR[sv]:null,ve=V?new Set([...V.s].slice(1).map((a,i)=>V.s[i]+'>'+a)):null;
 const vis=Object.values(ED).filter(d=>d.cases/N*100>=thr||(ve&&ve.has(d.k)));
 const act=new Set(vis.flatMap(d=>d.k.split('>')));
 const heat=w=>{const t=Math.min(w/maxW,1);return `rgb(${Math.round(190+(217-190)*t)},${Math.round(184-(184-87)*t)},${Math.round(170-(170-58)*t)})`};
 return `<svg class="pm-svg" viewBox="0 0 880 300" role="img" aria-label="Mapa do processo minerado"><defs>${['k','r','g','h'].map(i=>`<marker id="pm${i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${{k:'#3a3c36',r:'#d9573a',g:'#c2bcae',h:'#b8552e'}[i]}"/></marker>`).join('')}</defs>
 <text x="70" y="128" text-anchor="middle" class="pm-tag">início</text><text x="800" y="128" text-anchor="middle" class="pm-tag">fim</text><text x="380" y="23" text-anchor="middle" class="pm-tag">fim</text>
 ${vis.map(d=>{const dev=!DES.has(d.k),on=!ve||ve.has(d.k),sw=1.5+6*d.n/maxN,[lx,ly,an]=LB[d.k];let col='#3a3c36',mk='k',lab=F(d.n,0);
  if(mode==='time'){col=heat(d.mw);mk='h';lab=dur(d.mw)}if(mode==='dev'){col=dev?'#d9573a':'#c2bcae';mk=dev?'r':'g';lab=dev?`${d.cases} casos`:''}
  return `<g style="opacity:${on?1:.1}"><polyline points="${RT[d.k].map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${sw.toFixed(1)}" stroke-linejoin="round" stroke-linecap="round" ${mode==='dev'&&dev?'stroke-dasharray="7 4"':''} marker-end="url(#pm${mk})"><title>${ACT[d.k[0]][0]} → ${ACT[d.k[2]][0]}: ${d.n} passagens, ${d.cases} casos, espera média ${dur(d.mw)}</title></polyline>${lab?`<text x="${lx}" y="${ly}" text-anchor="${an}" class="pm-el${mode==='dev'&&dev?' r':''}">${lab}</text>`:''}</g>`}).join('')}
 ${Object.entries(ACT).map(([k,[n,ar,x,y]])=>{const on=act.has(k),dm=V&&!V.s.includes(k),end=k==='H'||k==='X';return `<g transform="translate(${x} ${y})" style="opacity:${!on||dm?.22:1}"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="3" fill="${COL[ar]}" stroke="#1f211d" stroke-width="${end?2:1}"/><text y="-3" text-anchor="middle" class="pm-nn">${n}</text><text y="13" text-anchor="middle" class="pm-nc">${F(NODE[k],0)} · ${ar}</text></g>`}).join('')}</svg>`}
function render(){
 const lts=CL.map(c=>c.lt),okN=CL.filter(c=>VAR.find(v=>v.s===c.s).ok).length,rw=CL.filter(c=>c.rw);
 $p('#pm-kpi').innerHTML=`<div><b>${N}</b><span>casos no trimestre</span></div><div><b>${VAR.length}</b><span>variantes de caminho</span></div><div><b>${dur(med(lts))}</b><span>lead time mediano</span></div><div><b>${pc(okN)}</b><span>seguem o processo desenhado</span></div><div><b>${pc(rw.length)}</b><span>têm retrabalho</span></div>`;
 let h='';
 if(mode==='freq'){const t=VAR[0],p1=Math.round(t.n/N*100);h=`O caminho mais comum cobre só <b>${p1}% dos casos</b>. Os outros ${100-p1}% se espalham por ${VAR.length-1} variantes. O procedimento tem um caminho principal; o processo real tem vários.`}
 if(mode==='time'){const wc=CL.filter(c=>c.s.includes('C')&&!c.s.includes('X')),nc=CL.filter(c=>!c.s.includes('C')),ex=med(wc.map(c=>c.lt))-med(nc.map(c=>c.lt)),pend=CL.filter(c=>c.s.includes('C')),des=pend.filter(c=>c.s.includes('X'));
  h=`A espera mais longa é a <b>pendência com o cliente</b>: ${dur(ED['C>B'].mw)} em média até o documento voltar. Quando há pendência, a conta leva ${dur(ex)} a mais para abrir, e <b>${F(des.length/pend.length*100,0)}% desses clientes desistem</b> no caminho.`}
 if(mode==='dev'){const db=ED['D>B']?ED['D>B'].cases:0,fi=ED['F>I']?ED['F>I'].cases:0;h=`${pc(N-okN)} dos casos fogem do processo desenhado, e quase sempre por retrabalho. <b>${db} propostas voltaram da análise para a conferência</b> e <b>${fi} contas precisaram de correção de cadastro depois de abertas</b>. O prazo médio não mostra isso; o caminho mostra.`}
 $p('#pm-h').innerHTML=`<b>${MODES[mode]}</b><p>${h}</p>`;
 $p('#pm-mode').innerHTML=Object.entries(MODES).map(([k,v])=>`<button data-m="${k}" aria-pressed="${k===mode}">${v}</button>`).join('');
 $p('#pm-tv').textContent=thr+'%';
 $p('#pm-map').innerHTML=map()+`<div class="legend2">${mode==='freq'?'<span>espessura e número = quantas vezes os casos passaram de uma atividade para a outra</span>':mode==='time'?'<span>cor e número = espera média entre as atividades; quanto mais vermelho, mais longa</span>':'<span><i style="background:#c2bcae;height:3px;border:0"></i>previsto no procedimento</span><span><i style="background:#d9573a;height:3px;border:0"></i>fora do procedimento</span>'}${sv!=null?' <button class="clr" data-vx>mostrar todas as variantes</button>':''}</div>`;
 $p('#pm-vl').innerHTML=VAR.map((v,i)=>`<li><button data-v="${i}" aria-pressed="${sv===i}" class="${v.ok?'':'off'}"><span class="pm-vs">${[...v.s].map(a=>`<i style="background:${COL[ACT[a][1]]}" title="${ACT[a][0]}">${a}</i>`).join('')}</span><span class="pm-vm">${pc(v.n)} · ${dur(v.mlt)}${v.ok?'':' · fora do desenho'}</span></button></li>`).join('');
}
$p('#pm-log').innerHTML=`<p class="hint" style="margin:6px 0">${F(LOG.length,0)} eventos de ${N} casos. Cada linha é uma atividade registrada no sistema; é tudo o que a mineração precisa: caso, atividade e data/hora.</p><div class="mx"><table class="sv"><thead><tr><th>caso</th><th>atividade</th><th>área</th><th>data e hora</th></tr></thead><tbody>${LOG.slice(0,12).map(e=>{const d=new Date(e.ts);return `<tr><td>PJ-${String(e.c).padStart(4,'0')}</td><td>${ACT[e.a][0]}</td><td>${ACT[e.a][1]}</td><td style="font-family:'DM Mono',monospace;font-size:.74rem">${d.toLocaleDateString('pt-BR',{timeZone:'UTC'})} ${d.toLocaleTimeString('pt-BR',{timeZone:'UTC',hour:'2-digit',minute:'2-digit'})}</td></tr>`}).join('')}</tbody></table></div><p class="hint">Legenda das letras nas variantes: ${Object.entries(ACT).map(([k,v])=>`${k} = ${v[0]}`).join(' · ')}.</p>`;
const app=$p('#pm-app');
app.addEventListener('click',e=>{const m=e.target.closest('[data-m]');if(m){mode=m.dataset.m;render();$p(`[data-m="${mode}"]`).focus();return}
 const v=e.target.closest('[data-v]');if(v){const i=+v.dataset.v;sv=sv===i?null:i;render();$p(`#pm-vl [data-v="${i}"]`).focus();return}
 if(e.target.closest('[data-vx]')){sv=null;render()}});
$p('#pm-t').addEventListener('input',e=>{thr=+e.target.value;render()});
render();
})();
