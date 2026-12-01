/* ============ ESCRITÓRIO DE PROCESSOS ============ */
(()=>{
const $e=s=>document.querySelector(s);
const ORG={
 'Operações':{'Crédito':['Cadastro','Concessão de crédito','Cobrança'],'Serviços':['Câmbio','Conta corrente']},
 'Negócios':{'Varejo':['Relacionamento PF','Relacionamento PJ'],'Produtos':['Investimentos','Seguros']},
 'Administrativo-Financeira':{'Finanças':['Contas a pagar','Tesouraria','Contabilidade'],'Pessoas':['Folha','Recrutamento']},
 'Riscos e Compliance':{'Compliance':['PLD','Ouvidoria'],'Riscos':['Risco operacional']}};
const AR={};Object.entries(ORG).forEach(([d,ss])=>Object.entries(ss).forEach(([s,as])=>as.forEach(a=>AR[a]={d,s})));
// controle 1: projetos (épicos) e as tarefas de pré-levantamento
const TASK=['Kickoff','Workshop','Levantamento de processos','Mapeamento','Levantamento de melhorias'];
const PC=['Backlog','Em andamento','Acompanhando melhorias','Done'];
// controle 2: cada melhoria até o resultado validado
const MC=['Validação da melhoria','Aguardando capacidade','Backlog TI','Em desenvolvimento 0–24%','Em desenvolvimento 25–49%','Em desenvolvimento 50–74%','Em desenvolvimento 75–99%','Validação','Levantamento de resultados','Done'];
const TP={A:'Automação',S:'Integração de sistemas',P:'Padronização',E:'Eliminação de etapa'};
const CH=62,NOW=23;
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],ml=i=>`${MES[(i+120)%12]}/${24+Math.floor(i/12)}`;
const PR=[['e1','Revisão do onboarding PF','Cadastro',3,5],['e2','Esteira de concessão de crédito','Concessão de crédito',2,5],['e3','Régua de cobrança','Cobrança',2,5],['e4','Fechamento contábil','Contabilidade',3,5],['e5','Pagamento a fornecedores','Contas a pagar',2,5],['e6','Tratamento de reclamações','Ouvidoria',2,5],['e7','Monitoramento de PLD','PLD',2,5],['e8','Admissão e folha','Folha',3,5],['e9','Abertura de conta PJ','Relacionamento PJ',2,5],['e10','Contratação de câmbio','Câmbio',1,3],['e11','Aplicações e resgates','Investimentos',1,2],['e12','Sinistros de seguros','Seguros',0,0],['e13','Registro de perdas operacionais','Risco operacional',0,0],['e14','Conciliação da tesouraria','Tesouraria',1,4],['e15','Recrutamento e seleção','Recrutamento',0,0],['e16','Atendimento a associados PF','Relacionamento PF',0,0],['e17','Abertura de conta corrente','Conta corrente',1,1]]
 .map((x,i)=>({id:x[0],k:312+i,n:x[1],a:x[2],c:x[3],t:x[4]}));
const pby=Object.fromEntries(PR.map(p=>[p.id,p]));
// [projeto, melhoria, horas poupadas/mês, coluna, mês da validação, tipo, lead time em dias (Done) ou dias na coluna atual]
const ME=[['e1','Checklist único de documentos do associado',60,9,3,'P',38],['e1','Consulta automática a birôs no cadastro',140,9,5,'S',74],['e1','Fim da dupla digitação entre CRM e core',95,9,6,'S',92],
 ['e2','Parecer de crédito em modelo padrão',80,9,9,'P',41],['e2','Alçada automática até R$ 50 mil',210,9,12,'E',66],['e2','Rating integrado ao sistema de propostas',160,4,null,'S',21],['e2','Painel de propostas paradas por etapa',40,2,null,'S',48],['e2','Simulador de crédito para o associado',60,1,null,'S',63],
 ['e3','Régua de cobrança disparada automaticamente',180,9,14,'A',88],['e3','Fila única de renegociação',70,9,16,'E',35],['e3','Robô de baixa de boletos pagos',120,5,null,'A',12],['e3','Acordo de renegociação com assinatura digital',50,1,null,'S',41],
 ['e4','Conciliação automática de contas transitórias',150,9,4,'A',57],['e4','Calendário de fechamento com responsáveis',30,9,2,'P',22],['e4','Balancete Cosif gerado direto do ERP',110,9,8,'S',103],
 ['e5','Leitura automática de notas fiscais',130,9,13,'A',79],['e5','Aprovação de pagamentos pelo celular',45,9,15,'E',46],['e5','Cadastro de fornecedor com validação de CNPJ',35,7,null,'A',9],['e5','Programação de pagamentos em lote',30,1,null,'A',34],
 ['e6','Classificação de reclamações com IA',100,8,null,'A',18],['e6','Modelos de resposta por tipo de demanda',55,9,17,'P',29],['e6','Alerta de prazo regulatório',25,9,18,'A',33],['e6','Relatório semestral da ouvidoria automatizado',60,3,null,'A',7],['e6','Pesquisa de satisfação após a resposta',15,2,null,'S',55],
 ['e7','Triagem de alertas por nível de risco',170,9,19,'E',61],['e7','Dossiê do associado montado automaticamente',90,6,null,'A',15],['e7','Rascunho da comunicação ao COAF pré-preenchido',40,1,null,'A',72],
 ['e8','Ponto eletrônico integrado à folha',120,9,7,'S',95],['e8','Admissão digital',65,9,10,'E',52],['e8','Conferência automática de eventos da folha',85,9,11,'A',44],
 ['e9','Abertura de conta PJ em um formulário só',110,9,20,'E',58],['e9','Consulta automática à Receita Federal',50,9,21,'S',31],['e9','Limite pré-aprovado na abertura',75,2,null,'S',26],['e9','Kit de boas-vindas PJ automatizado',20,0,null,'A',5]]
 .map((x,i)=>({k:1040+i,p:x[0],n:x[1],h:x[2],c:x[3],mv:x[4],tp:x[5],lt:x[3]===9?x[6]:0,dc:x[3]===9?0:x[6],a:pby[x[0]].a}));
ME.forEach(m=>{m.sm=m.h*CH;m.ac=m.c===9?m.sm*(NOW-m.mv+1):0});

const R=v=>v>=1e6?`R$ ${F(v/1e6,2)} mi`:v>=1e3?`R$ ${F(v/1e3,0)} mil`:`R$ ${F(v,0)}`;
const RS=v=>'R$ '+F(v,0);
const sum=(a,k)=>a.reduce((s,x)=>s+x[k],0);
const pl=(n,s,p)=>`${n} ${n===1?s:p}`;
const avg=(a,k)=>a.length?Math.round(sum(a,k)/a.length):0;

/* ---------- controle 1 e 2: kanbans ---------- */
let hl=null;
function kb1(){
 $e('#kb1').innerHTML=`<div class="az-top"><b>Boards</b> › Projetos (épicos)<span class="az-note">Clique num projeto em Acompanhando melhorias ou Done para ver as melhorias dele no próximo board.</span></div>
 <div class="az-cols">${PC.map((c,i)=>{const L=PR.filter(p=>p.c===i);return `<div class="az-col ${i===2?'key':''}"><h5>${c}<span>${L.length}</span></h5>${L.map(p=>{const n=ME.filter(m=>m.p===p.id),dn=n.filter(m=>m.c===9).length,tag=i>=2?'button':'div';
  return `<${tag} class="wi ${hl===p.id?'on':''}" ${i>=2?`data-pj="${p.id}" aria-pressed="${hl===p.id}"`:''} title="${TASK.map((t,k)=>`${k<p.t?'✓':'○'} ${t}`).join('\n')}"><span class="id">Épico #${p.k}</span>${p.n}<br><span class="tg">${p.a}</span><span class="pg"><i style="width:${p.t/5*100}%"></i></span><span class="ft"><span>tarefas ${p.t}/5</span><span>${i<2?(p.t<5?`próx.: ${TASK[p.t].toLowerCase()}`:''):`${dn}/${n.length} melhorias`}</span></span></${tag}>`}).join('')}</div>`}).join('')}</div>`}
let openL=new Set();
function kb2(){
 const P=hl&&pby[hl],LN=PR.filter(p=>ME.some(m=>m.p===p.id&&m.c<9)),D=ME.filter(m=>m.c===9),hot=i=>i===1||i===2?'hot':'',Dv=P?D.filter(m=>m.p===hl):D,all=LN.every(p=>openL.has(p.id)),BC=['#f7de6a','#cfdcff','#f6c6b8','#d6e6b5','#e5d3f0','#ffd9a8'];
 const wi=m=>`<div class="wi t-${m.tp} ${P&&m.p!==hl?'dim':''}"><span class="id">Melhoria #${m.k}</span>${m.n}${m.c===9?`<br><span class="tg">${pby[m.p].n}</span>`:''}<span class="ft"><span>${m.h} h/mês</span>${m.c===9?`<span>validada ${ml(m.mv)}</span>`:`<span class="${m.dc>30?'late':''}">há ${m.dc} dias</span>`}</span></div>`;
 let row=2;
 const lanes=LN.map((p,r)=>{const n=ME.filter(m=>m.p===p.id),op=openL.has(p.id),dm=P&&p.id!==hl?'dim':'';
  let h=`<button class="sw-band ${dm}" data-ln="${p.id}" aria-expanded="${op}" style="grid-row:${row++};background:${BC[r%BC.length]}"><span class="lbl"><span class="car" aria-hidden="true">${op?'⌄':'›'}</span><b>${p.n}</b><small>${p.a} · ${n.filter(m=>m.c<9).length} abertas · ${n.filter(m=>m.c===9).length} em Done</small></span></button>`;
  if(op){h+=MC.slice(0,9).map((c,i)=>`<div class="sw-c ${hot(i)}" style="grid-row:${row};grid-column:${i+1}">${n.filter(m=>m.c===i).map(wi).join('')}</div>`).join('');row++}
  return h}).join('');
 $e('#kb2').innerHTML=`<div class="az-top"><b>Boards</b> › Melhorias<span class="az-note">${P?`Mostrando as melhorias de <b>${P.n}</b> · <button data-hlx>ver todas</button> · `:'Uma raia por projeto. Clique numa raia para abrir · '}<button data-lnall>${all?'recolher todas':'abrir todas'}</button></span></div>
 <div class="sw-wrap"><div class="sw-row"><div class="sw">${MC.slice(0,9).map((c,i)=>`<div class="sw-h ${hot(i)}" style="grid-row:1;grid-column:${i+1}">${c}<span>${ME.filter(m=>m.c===i).length}</span></div>`).join('')}${lanes}</div>
 <div class="sw-d"><div class="sw-h done">Done<span>${D.length}</span></div><div class="sw-dl">${Dv.map(wi).join('')}${P&&D.length>Dv.length?`<div class="az-more">+ ${pl(D.length-Dv.length,'item','itens')} de outros projetos</div>`:''}</div></div></div></div>
 <div class="az-leg">${Object.entries(TP).map(([k,v])=>`<span><i class="t-${k}" style="border-left:10px solid"></i>${v}</span>`).join('')}<span style="color:var(--red-d)">há mais de 30 dias na coluna</span></div>`}
const st=$e('#gestao');
st.addEventListener('click',e=>{const b=e.target.closest('[data-pj]');if(b){const id=b.dataset.pj;hl=hl===id?null:id;if(hl&&ME.some(m=>m.p===id&&m.c<9))openL.add(id);kb1();kb2();if(hl)$e('#kb2').scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'});$e(`[data-pj="${id}"]`).focus();return}
 const l=e.target.closest('[data-ln]');if(l){const id=l.dataset.ln;openL.has(id)?openL.delete(id):openL.add(id);kb2();$e(`[data-ln="${id}"]`).focus();return}
 if(e.target.closest('[data-lnall]')){const LN=PR.filter(p=>ME.some(m=>m.p===p.id&&m.c<9));LN.every(p=>openL.has(p.id))?openL.clear():LN.forEach(p=>openL.add(p.id));kb2();$e('[data-lnall]').focus();return}
 if(e.target.closest('[data-hlx]')){hl=null;kb1();kb2()}});

/* ---------- o painel ---------- */
let flt={d:'',s:'',a:''},view='ger';
const inF=a=>(!flt.d||AR[a].d===flt.d)&&(!flt.s||AR[a].s===flt.s)&&(!flt.a||a===flt.a);
const scope=()=>{const ms=ME.filter(m=>inF(m.a));return {ms,ps:PR.filter(p=>inF(p.a)),done:ms.filter(m=>m.c===9),open:ms.filter(m=>m.c<9)}};
const lvl=()=>!flt.d?['diretoria',m=>AR[m.a].d,k=>({d:k,s:'',a:''})]:!flt.s?['superintendência',m=>AR[m.a].s,k=>({...flt,s:k})]:!flt.a?['área',m=>m.a,k=>({...flt,a:k})]:['projeto',m=>pby[m.p].n,null];
const bars=(G,fmt,attr)=>{const mx=Math.max(...G.map(g=>g[1]),1);return `<ul class="bars">${G.map(([k,v,c])=>`<li class="${c||''}"><button ${attr?`${attr}="${k}"`:'disabled'}><span class="nm">${k}</span><span class="vl">${fmt(v)}</span><span class="tr"><i style="width:${v/mx*100}%"></i></span></button></li>`).join('')}</ul>`};
const group=(a,f,k)=>{const g={};a.forEach(m=>{const x=f(m);g[x]=(g[x]||0)+(k?m[k]:1)});return Object.entries(g).sort((x,y)=>y[1]-x[1])};
const area=S=>{const W=520,H=190,l=72,r=14,t=14,b=26,mx=Math.max(...S),x=i=>l+i*(W-l-r)/NOW,y=v=>t+(H-t-b)*(1-v/mx),pts=S.map((v,i)=>`${x(i).toFixed(1)} ${y(v).toFixed(1)}`);
 return `<svg class="ep-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Saving acumulado de ${ml(0)} a ${ml(NOW)}: ${R(S[NOW])}">${[0,.5,1].map(f=>`<line x1="${l}" x2="${W-r}" y1="${y(mx*f)}" y2="${y(mx*f)}" stroke="#dcd5c7"/><text x="${l-6}" y="${y(mx*f)+3}" text-anchor="end">${R(mx*f)}</text>`).join('')}<path d="M${x(0)} ${y(0)}L${pts.join('L')}L${x(NOW)} ${y(0)}Z" fill="#dfe8ff"/><path d="M${pts.join('L')}" fill="none" stroke="#2459d3" stroke-width="2"/><circle cx="${x(NOW)}" cy="${y(S[NOW])}" r="3.5" fill="#2459d3"/>${[0,6,12,18,23].map(i=>`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${ml(i)}</text>`).join('')}</svg>`};
const cols=(V,lab)=>{const W=520,H=170,l=10,r=10,t=18,b=24,mx=Math.max(...V,1),bw=(W-l-r)/V.length;
 return `<svg class="ep-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Melhorias validadas por trimestre">${V.map((v,i)=>{const h=(H-t-b)*v/mx,x=l+i*bw+bw*.18;return `<rect x="${x}" y="${H-b-h}" width="${bw*.64}" height="${h}" fill="#2459d3"/><text x="${x+bw*.32}" y="${H-b-h-5}" text-anchor="middle">${v}</text><text x="${x+bw*.32}" y="${H-8}" text-anchor="middle">${lab(i)}</text>`}).join('')}<line x1="${l}" x2="${W-r}" y1="${H-b}" y2="${H-b}" stroke="#1f211d"/></svg>`};
const VN={ger:['Visão gerencial','quanto já voltou'],sav:['Savings','melhoria a melhoria'],prj:['Projetos','como está cada um'],flx:['Fluxo','onde a fila trava']};
const V={
 ger:()=>{const {open,done}=scope(),h=sum(done,'h'),tot=sum(done,'ac'),L=lvl(),G=group(done,L[1],'ac'),S=[...Array(NOW+1)].map((_,t)=>done.filter(m=>m.mv<=t).reduce((s,m)=>s+m.sm*(t-m.mv+1),0)),
  Q=[...Array(8)].map((_,q)=>done.filter(m=>Math.floor(m.mv/3)===q).length),T=group(done,m=>TP[m.tp],'ac').map(([k,v])=>[k,v,'t-'+Object.keys(TP).find(x=>TP[x]===k)]);
  const txt=done.length?`${pl(done.length,'melhoria com resultado validado devolve','melhorias com resultado validado devolvem')} <b>${F(h,0)} horas por mês</b>, ou ${RS(h*CH)} todo mês. Somando mês a mês desde cada validação, o saving acumulado chega a <b>${R(tot)}</b>.${G.length>1?` ${G[0][0]} (${L[0]}) responde por ${Math.round(G[0][1]/tot*100)}% dele.`:''}`:'Nenhuma melhoria deste recorte tem resultado validado ainda, então não há saving para mostrar. A visão de Fluxo mostra em que pé elas estão.';
  return ['Visão gerencial',txt,`<div class="ep-kpi"><div><b>${done.length}</b><span>melhorias com resultado validado</span></div><div><b>${F(h,0)} h</b><span>poupadas por mês</span></div><div><b>${R(h*CH)}</b><span>de saving por mês</span></div><div><b>${R(tot)}</b><span>de saving acumulado</span></div></div>
  ${done.length?`<div class="ep-two"><div class="ep-box"><span class="mono">saving acumulado, mês a mês</span>${area(S)}</div><div class="ep-box"><span class="mono">saving acumulado por ${L[0]}</span>${bars(G,R,L[2]?'data-fk':'')}${L[2]?'<p class="hint">Clique numa barra para descer um nível.</p>':''}</div></div>
  <div class="ep-two"><div class="ep-box"><span class="mono">melhorias validadas por trimestre</span>${cols(Q,q=>`${q%4+1}T${24+Math.floor(q/4)}`)}</div><div class="ep-box"><span class="mono">saving acumulado por tipo de melhoria</span>${bars(T,R)}</div></div>`:''}
  <p class="hint">${pl(open.length,'melhoria segue','melhorias seguem')} no board e ainda não entram na conta.</p>`]},
 sav:()=>{const {done}=scope(),L=done.slice().sort((a,b)=>b.ac-a.ac),tot=sum(L,'ac'),k=Math.max(1,Math.round(L.length*.2)),p=tot?Math.round(sum(L.slice(0,k),'ac')/tot*100):0;
  const txt=L.length?`${k} de ${pl(L.length,'melhoria','melhorias')} respondem por <b>${p}% do saving acumulado</b>. Cada linha é horas poupadas por mês × custo-hora de ${RS(CH)}, somado mês a mês desde a validação.`:'Nenhuma melhoria deste recorte tem resultado validado ainda.';
  return ['Savings',txt,L.length?`<div class="mx"><table class="sv"><thead><tr><th>melhoria</th><th class="hm">tipo</th><th class="n">horas/mês</th><th class="n hm">saving/mês</th><th class="n hm">validada em</th><th class="n">acumulado</th></tr></thead><tbody>${L.map(m=>`<tr><td>${m.n}<small>${pby[m.p].n} · ${m.a}</small></td><td class="hm" style="font-size:.74rem">${TP[m.tp]}</td><td class="n">${F(m.h,0)}</td><td class="n hm">${RS(m.sm)}</td><td class="n hm">${ml(m.mv)}</td><td class="n">${RS(m.ac)}</td></tr>`).join('')}</tbody><tfoot><tr><td>${pl(L.length,'melhoria','melhorias')}</td><td class="hm"></td><td class="n">${F(sum(L,'h'),0)}</td><td class="n hm">${RS(sum(L,'sm'))}</td><td class="hm"></td><td class="n">${RS(tot)}</td></tr></tfoot></table></div>`:'']},
 prj:()=>{const {ps}=scope(),rows=ps.map(p=>{const n=ME.filter(m=>m.p===p.id),d=n.filter(m=>m.c===9);return {p,n:n.length,d:d.length,ac:sum(d,'ac')}}).sort((a,b)=>b.p.c-a.p.c||b.ac-a.ac),cnt=PC.map((_,i)=>ps.filter(p=>p.c===i).length),top=rows.slice().sort((a,b)=>b.ac-a.ac)[0];
  const txt=`${pl(ps.length,'projeto','projetos')} neste recorte: ${cnt[3]} em Done, ${cnt[2]} acompanhando melhorias, ${cnt[1]} em andamento e ${cnt[0]} no backlog.${top&&top.ac?` O que mais gerou saving até agora é <b>${top.p.n}</b>, com ${R(top.ac)}.`:''}`;
  return ['Projetos',txt,`<div class="mx"><table class="sv"><thead><tr><th>projeto</th><th>status</th><th>andamento</th><th class="n">saving acumulado</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.p.n}<small>${r.p.a} · ${AR[r.p.a].s}</small></td><td><span class="stt s${r.p.c}">${PC[r.p.c]}</span></td><td style="font-size:.76rem;white-space:nowrap">${r.p.c>=2?`<span class="mini"><i style="width:${r.d/r.n*100}%"></i></span>${r.d}/${r.n} melhorias`:`<span class="mini"><i style="width:${r.p.t/5*100}%;background:#c99a24"></i></span>tarefas ${r.p.t}/5`}</td><td class="n">${r.ac?RS(r.ac):'—'}</td></tr>`).join('')}</tbody></table></div>`]},
 flx:()=>{const {open,done}=scope(),lt=avg(done,'lt'),late=open.filter(m=>m.dc>30).sort((a,b)=>b.dc-a.dc),lw=late.filter(m=>m.c===1||m.c===2).length,last=done.filter(m=>m.mv>NOW-3).length,
  W=MC.slice(0,9).map((c,i)=>[c,open.filter(m=>m.c===i).length,i===1||i===2?'wait':i>=3&&i<=6?'':'mid']),LT=Object.entries(TP).map(([k,v])=>[v,avg(done.filter(m=>m.tp===k),'lt'),'t-'+k]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  const txt=(done.length?`Do levantamento ao resultado validado, uma melhoria leva em média <b>${lt} dias</b>. `:'')+(late.length?`${pl(late.length,'melhoria está parada','melhorias estão paradas')} há mais de 30 dias na mesma coluna${lw?(lw===late.length?(late.length===1?', em Aguardando capacidade ou Backlog TI':', todas em Aguardando capacidade ou Backlog TI'):`, ${lw} delas em Aguardando capacidade ou Backlog TI`):''}. É ali que a fila trava.`:'Nenhuma melhoria aberta está parada há mais de 30 dias neste recorte.');
  return ['Fluxo',txt,`<div class="ep-kpi"><div><b>${done.length?lt+' d':'—'}</b><span>lead time médio</span></div><div><b>${open.length}</b><span>melhorias abertas no board</span></div><div><b>${late.length}</b><span>paradas há mais de 30 dias</span></div><div><b>${last}</b><span>validadas nos últimos 3 meses</span></div></div>
  <div class="ep-two"><div class="ep-box"><span class="mono">melhorias abertas por coluna</span>${bars(W,v=>v)}</div><div class="ep-box"><span class="mono">lead time médio por tipo (dias)</span>${LT.length?bars(LT,v=>v+' d'):'<p class="hint">Sem melhorias validadas neste recorte.</p>'}</div></div>
  ${late.length?`<div class="mx"><table class="sv"><thead><tr><th>parada há mais de 30 dias</th><th class="hm">coluna</th><th class="n">dias</th></tr></thead><tbody>${late.map(m=>`<tr><td>${m.n}<small>${pby[m.p].n} · ${m.a}</small></td><td class="hm" style="font-size:.76rem">${MC[m.c]}</td><td class="n late">${m.dc}</td></tr>`).join('')}</tbody></table></div>`:''}`]}};

function render(focus){
 const opt=(arr,v)=>`<option value="">Todas</option>`+arr.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('');
 const sups=flt.d?Object.keys(ORG[flt.d]):Object.values(ORG).flatMap(Object.keys),areas=Object.keys(AR).filter(a=>(!flt.d||AR[a].d===flt.d)&&(!flt.s||AR[a].s===flt.s));
 $e('#ep-f').innerHTML=`<label>diretoria<select data-s="d">${opt(Object.keys(ORG),flt.d)}</select></label><label>superintendência<select data-s="s">${opt(sups,flt.s)}</select></label><label>área<select data-s="a">${opt(areas,flt.a)}</select></label>${flt.d?'<button class="clr" data-clr>limpar filtros</button>':''}<span class="ep-path">${[flt.d,flt.s,flt.a].filter(Boolean).join(' › ')||'a cooperativa inteira'}</span>`;
 $e('#ep-tabs').innerHTML=Object.entries(VN).map(([k,v])=>`<button role="tab" data-v="${k}" aria-selected="${k===view}" tabindex="${k===view?0:-1}"><b>${v[0]}</b><small>${v[1]}</small></button>`).join('');
 const h=V[view]();$e('#ep-h').innerHTML=`<b>${h[0]}</b><p>${h[1]}</p>`;$e('#ep-cv').innerHTML=h[2];$e('#ep-live').textContent=h[0]+'. '+$e('#ep-h p').textContent;
 if(focus){const f=$e(focus);if(f)f.focus()}}
const app=$e('#ep-app');
app.addEventListener('change',e=>{const s=e.target.closest('[data-s]');if(!s)return;const k=s.dataset.s,v=s.value;
 if(k==='d')flt={d:v,s:'',a:''};else if(k==='s')flt=v?{d:Object.keys(ORG).find(d=>ORG[d][v]),s:v,a:''}:{...flt,s:'',a:''};else flt=v?{...AR[v],a:v}:{...flt,a:''};
 render(`[data-s="${k}"]`)});
app.addEventListener('click',e=>{const t=e.target.closest('[data-v]');if(t){view=t.dataset.v;render(`[data-v="${view}"]`);return}
 const b=e.target.closest('[data-fk]');if(b){flt=lvl()[2](b.dataset.fk);render();return}
 if(e.target.closest('[data-clr]')){flt={d:'',s:'',a:''};render('[data-s="d"]')}});
app.addEventListener('keydown',e=>{if(!e.target.closest('[data-v]'))return;const ks=Object.keys(VN),d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();view=ks[(ks.indexOf(view)+d+ks.length)%ks.length];render(`[data-v="${view}"]`)});

/* ---------- como o saving é contado ---------- */
(()=>{const x=ME.find(m=>m.n.startsWith('Alçada')),st0=x.mv-Math.round(x.lt/30),n=NOW-x.mv+1,W=640,H=150,l=8,r=8,t=26,b=24,bw=(W-l-r)/(NOW+1),mx=x.ac,y=v=>(H-t-b)*v/mx;
 const svg=`<svg class="ep-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Saving acumulado da melhoria, de zero até ${RS(x.ac)}">${[...Array(NOW+1)].map((_,i)=>{const v=i<x.mv?0:x.sm*(i-x.mv+1),X=l+i*bw+2;return i<x.mv?`<rect x="${X}" y="${H-b-4}" width="${bw-4}" height="4" fill="${i>=st0?'#f2c14e':'#dcd5c7'}"/>`:`<rect x="${X}" y="${H-b-y(v)}" width="${bw-4}" height="${y(v)}" fill="#4a8a55"/>`}).join('')}
  <line x1="${l+x.mv*bw}" x2="${l+x.mv*bw}" y1="10" y2="${H-b}" stroke="#1f211d" stroke-dasharray="3 3"/><text x="${l+x.mv*bw+4}" y="18">Done · ${ml(x.mv)}: começa a contar</text>
  <text x="${l+st0*bw}" y="${H-b-12}">levantada · ${ml(st0)}</text><text x="${W-r}" y="${H-b-y(x.ac)-6}" text-anchor="end">${RS(x.ac)}</text>
  ${[0,6,12,18,23].map(i=>`<text x="${l+i*bw+bw/2}" y="${H-8}" text-anchor="middle">${ml(i)}</text>`).join('')}</svg>`;
 $e('#ep-calc').innerHTML=`<div class="fx"><div class="pt p1"><small>horas poupadas por mês</small>confirmadas com a área</div><span class="op">×</span><div class="pt p2"><small>custo-hora</small>${RS(CH)} (fictício)</div><span class="op">=</span><div class="pt p3"><small>saving do mês</small>soma todo mês depois do Done</div></div>
 <div class="exm"><span class="mono">exemplo do board</span><p><b>${x.n}</b>, do projeto ${pby[x.p].n}. Levantada em ${ml(st0)}, chegou em Done em ${ml(x.mv)}. Desde então devolve ${x.h} horas por mês: ${x.h} × ${RS(CH)} = <b>${RS(x.sm)} por mês</b>. Em ${ml(NOW)} ela soma ${n} meses de saving, ou <b>${RS(x.ac)}</b>.</p>${svg}</div>
 <ul class="rules"><li><b>Só conta o que está em Done</b>A melhoria passou pela validação da entrega e pelo levantamento de resultados. Enquanto está no board, o ganho dela é zero no painel.</li><li><b>O ganho é o realizado</b>As horas são as que a área confirmou no levantamento de resultados, não a estimativa feita no começo do projeto.</li><li><b>Depois, acumula mês a mês</b>Uma melhoria validada continua devolvendo horas todo mês. Por isso o acumulado cresce mesmo nos meses sem entrega nova.</li></ul>`})();

kb1();kb2();render();
})();
