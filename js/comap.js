/* ============ LAB · COMAP ============ */
(()=>{
const $c=s=>document.querySelector(s);
const AC={Comercial:'#f7de6a',Compliance:'#f6c6b8','Jurídico':'#e5d3f0','Operações':'#cfdcff',Financeiro:'#d6e6b5',Contabilidade:'#c9e4de',Atendimento:'#ffd9a8',RH:'#f9cfe0',Compras:'#e8e4d6',TI:'#d4d0f5'};
const MAC={cap:'Captar e integrar clientes',ope:'Operar e liquidar',rel:'Atender e reter',pes:'Pessoas',sup:'Suprimentos',fin:'Finanças e controladoria',tec:'Tecnologia'};
const PRIM=['cap','ope','rel'],APOIO=['pes','sup','fin','tec'];
const DOC={ok:['documentação atualizada','ok'],old:['documentação desatualizada','old'],no:['sem documentação','no']};
const AUT={m:'manual',p:'parcial',a:'automatizado'};
// cada processo é um SIPOC estruturado + atributos operacionais
const P=[
 {id:'c1',n:'Prospectar e propor',a:'Comercial',m:'cap',in:['Interesse do cliente'],out:['Proposta aceita'],pe:18,doc:'ok',sy:['CRM'],au:'p',cr:1,rg:'',ix:'Propostas aceitas ÷ enviadas'},
 {id:'c2',n:'Onboarding e KYC',a:'Compliance',m:'cap',in:['Proposta aceita','Documentos do cliente'],out:['Cliente aprovado no KYC','Cadastro do cliente'],pe:4,doc:'old',sy:['Plataforma de KYC','E-mail'],au:'p',cr:1,rg:'PLD / KYC',ix:'Tempo médio de aprovação de cadastro'},
 {id:'c3',n:'Formalizar contrato',a:'Jurídico',m:'cap',in:['Cliente aprovado no KYC'],out:['Contrato assinado'],pe:2,doc:'ok',sy:['Assinatura eletrônica'],au:'a',cr:1,rg:'CVM',ix:'Contratos assinados em até 2 dias'},
 {id:'o1',n:'Executar ordens',a:'Operações',m:'ope',in:['Ordem do cliente','Contrato assinado','Cadastro do cliente'],out:['Ordem executada'],pe:6,doc:'ok',sy:['Core de investimentos'],au:'a',cr:1,rg:'CVM',ix:'Ordens executadas sem erro'},
 {id:'o2',n:'Liquidar e custodiar',a:'Operações',m:'ope',in:['Ordem executada','Ajuste solicitado'],out:['Posição liquidada','Nota de corretagem'],pe:3,doc:'old',sy:['Core de investimentos','Planilha'],au:'p',cr:1,rg:'CVM',ix:'Liquidações no prazo'},
 {id:'o3',n:'Calcular e faturar taxas',a:'Financeiro',m:'ope',in:['Posição liquidada','Contrato assinado'],out:['Fatura de taxas'],pe:1,doc:'no',sy:['Planilha','ERP'],au:'m',cr:1,rg:'',ix:'Faturas sem contestação'},
 {id:'a1',n:'Atender clientes',a:'Atendimento',m:'rel',in:['Dúvida ou reclamação','Cadastro do cliente'],out:['Reclamação registrada','Resposta ao cliente'],pe:12,doc:'ok',sy:['CRM','Service desk'],au:'p',cr:1,rg:'Bacen / CVM',ix:'Resolvidos no 1º contato'},
 {id:'a2',n:'Tratar reclamações',a:'Atendimento',m:'rel',in:['Reclamação registrada'],out:['Ajuste solicitado','Resposta formal','Relatório de reclamações'],pe:2,doc:'old',sy:['Service desk','Planilha'],au:'m',cr:1,rg:'Ouvidoria',ix:'Respondidas no prazo regulatório'},
 {id:'h1',n:'Recrutar e selecionar',a:'RH',m:'pes',in:['Necessidade de vaga'],out:['Candidato aprovado'],pe:3,doc:'old',sy:['Sistema de RH','E-mail'],au:'m',cr:0,rg:'',ix:'Tempo médio de vaga aberta'},
 {id:'h2',n:'Admitir e integrar',a:'RH',m:'pes',in:['Candidato aprovado'],out:['Colaborador admitido','Pedido de acesso'],pe:2,doc:'ok',sy:['Sistema de RH'],au:'p',cr:0,rg:'eSocial',ix:'Admissões sem pendência'},
 {id:'h3',n:'Processar folha',a:'RH',m:'pes',in:['Colaborador admitido','Rescisão calculada'],out:['Folha processada'],pe:2,doc:'ok',sy:['Sistema de RH','ERP'],au:'a',cr:1,rg:'eSocial',ix:'Folhas sem reprocesso'},
 {id:'h4',n:'Desligar colaborador',a:'RH',m:'pes',in:['Decisão de desligamento'],out:['Rescisão calculada','Pedido de revogação'],pe:1,doc:'no',sy:['Sistema de RH','Planilha'],au:'m',cr:0,rg:'',ix:'Desligamentos com checklist completo'},
 {id:'s1',n:'Requisitar e cotar',a:'Compras',m:'sup',in:['Necessidade de compra'],out:['Cotação aprovada'],pe:3,doc:'old',sy:['ERP','E-mail'],au:'m',cr:0,rg:'',ix:'Tempo entre requisição e cotação'},
 {id:'s2',n:'Contratar fornecedor',a:'Compras',m:'sup',in:['Cotação aprovada','Proposta do fornecedor'],out:['Pedido de compra'],pe:2,doc:'old',sy:['ERP','Planilha'],au:'m',cr:0,rg:'Risco de terceiros',ix:'Fornecedores homologados ativos'},
 {id:'f1',n:'Pagar fornecedores',a:'Financeiro',m:'fin',in:['Pedido de compra','Nota do fornecedor'],out:['Pagamento efetuado'],pe:3,doc:'ok',sy:['ERP'],au:'a',cr:0,rg:'',ix:'Pagamentos no vencimento'},
 {id:'f2',n:'Receber e conciliar',a:'Financeiro',m:'fin',in:['Fatura de taxas','Pagamento do cliente'],out:['Recebimento conciliado'],pe:2,doc:'old',sy:['ERP','Planilha'],au:'p',cr:1,rg:'',ix:'Diferenças de conciliação em aberto'},
 {id:'f3',n:'Fechar a contabilidade',a:'Contabilidade',m:'fin',in:['Recebimento conciliado','Pagamento efetuado','Folha processada'],out:['Balancete fechado'],pe:4,doc:'ok',sy:['ERP','Planilha'],au:'p',cr:1,rg:'Cosif',ix:'Fechamento em D+5'},
 {id:'f4',n:'Reportar ao regulador',a:'Contabilidade',m:'fin',in:['Balancete fechado','Calendário regulatório'],out:['Relatório regulatório'],pe:1,doc:'no',sy:['Planilha','E-mail'],au:'m',cr:1,rg:'Bacen / CVM',ix:'Envios regulatórios no prazo'},
 {id:'t1',n:'Conceder e revogar acessos',a:'TI',m:'tec',in:['Pedido de acesso','Pedido de revogação'],out:['Acessos atualizados'],pe:2,doc:'no',sy:['Service desk','E-mail'],au:'m',cr:1,rg:'LGPD / segurança',ix:'Acessos revogados em até 24 h'}];
const EXT=[
 {id:'cli',n:'Cliente',ext:1,in:['Nota de corretagem','Resposta ao cliente','Resposta formal','Fatura de taxas'],out:['Interesse do cliente','Documentos do cliente','Ordem do cliente','Pagamento do cliente','Dúvida ou reclamação']},
 {id:'for',n:'Fornecedor',ext:1,in:['Pedido de compra','Pagamento efetuado'],out:['Proposta do fornecedor','Nota do fornecedor']},
 {id:'reg',n:'Regulador',ext:1,in:['Relatório regulatório'],out:[]},
 {id:'ges',n:'Gestores das áreas',ext:1,in:['Acessos atualizados'],out:['Necessidade de vaga','Decisão de desligamento','Necessidade de compra']}];
const ALL=[...EXT,...P],by=Object.fromEntries(ALL.map(p=>[p.id,p]));
const J=[
 {id:'o2c',c:'O2C',n:'Order to Cash',s:[['c1','proposta'],['c2','KYC'],['c3','contrato'],['o1','ordem'],['o2','liquidação'],['o3','faturamento'],['f2','recebimento']]},
 {id:'p2p',c:'P2P',n:'Procure to Pay',s:[['s1','requisição'],['s2','contratação'],['f1','pagamento'],['f3','registro']]},
 {id:'h2r',c:'H2R',n:'Hire to Retire',s:[['h1','atrair'],['h2','admitir'],['t1','dar acesso'],['h3','pagar'],['h4','desligar'],['t1','revogar acesso']]},
 {id:'r2r',c:'R2R',n:'Record to Report',s:[['f2','conciliar'],['f1','pagar'],['f3','fechar'],['f4','reportar']]},
 {id:'i2r',c:'I2R',n:'Issue to Resolution',s:[['a1','registrar'],['a2','investigar'],['o2','corrigir'],['a2','responder']]}];
const jOf=id=>J.filter(j=>j.s.some(x=>x[0]===id)).map(j=>`${j.c} · ${j.n}`);

/* ligações deduzidas do SIPOC: saída de A que é entrada de B */
const ED=[];ALL.forEach(a=>a.out.forEach(o=>ALL.forEach(b=>{if(b!==a&&b.in.includes(o))ED.push({f:a.id,t:b.id,o,h:!a.ext&&!b.ext&&a.a!==b.a})})));
const noCli=[],noSup=[];P.forEach(p=>{p.out.forEach(o=>{if(!ED.some(e=>e.f===p.id&&e.o===o))noCli.push([p.id,o])});p.in.forEach(i=>{if(!ED.some(e=>e.t===p.id&&e.o===i))noSup.push([p.id,i])})});
const SYS=[...new Set(P.flatMap(p=>p.sy))];
const HOT=['Planilha','E-mail'];
const alerts=p=>{const r=[];if(p.doc==='no')r.push('Sem documentação');else if(p.doc==='old')r.push('Documentação desatualizada');
 if(p.rg&&p.doc!=='ok')r.push(`Obrigação regulatória (${p.rg}) sem documentação atualizada`);
 if(p.pe<=2&&p.cr)r.push(`Conhecimento concentrado: ${p.pe} ${p.pe===1?'pessoa':'pessoas'} em processo crítico`);
 const hs=p.sy.filter(s=>HOT.includes(s));if(hs.length)r.push(`Depende de ${hs.join(' e ').toLowerCase()}`);
 noCli.filter(x=>x[0]===p.id).forEach(x=>r.push(`Saída sem cliente: ${x[1]}`));noSup.filter(x=>x[0]===p.id).forEach(x=>r.push(`Entrada sem fornecedor: ${x[1]}`));return r};
const score=p=>(p.doc==='no'?2:p.doc==='old'?1:0)+(p.pe<=2&&p.cr?2:0)+(p.au==='m'?1:0)+(p.sy.some(s=>HOT.includes(s))?1:0)+(p.cr?1:0)+(p.rg&&p.doc!=='ok'?1:0);
const lvl=s=>s>=7?3:s>=5?2:s>=3?1:0;
const docOk=P.filter(p=>p.doc==='ok').length,nAl=P.filter(p=>alerts(p).length).length,nH=ED.filter(e=>e.h).length;

let view='vc',sel=null,jr='o2c',onlyR=false;
const pc=(p,extra='')=>`<button class="pc ${sel===p.id?'sel':''}" data-p="${p.id}" style="background:${AC[p.a]}">${extra}${p.n}<span class="meta"><span class="dd ${DOC[p.doc][1]}" title="${DOC[p.doc][0]}"></span>${p.pe} ${p.pe===1?'pessoa':'pessoas'}</span></button>`;
const V={
 vc:{n:'Cadeia de valor',d:'macroprocessos e processos',h:()=>{const multi=Object.keys(AC).filter(a=>new Set(P.filter(p=>p.a===a).map(p=>p.m)).size>1);return ['Cadeia de valor',`A visão clássica, por macroprocesso: três primários e quatro de apoio. Cor = área responsável; bolinha = documentação. Repare que <b>${multi.join(' e ')}</b> ${multi.length>1?'aparecem':'aparece'} em mais de um macroprocesso: a cadeia não coincide com o organograma.`]},
  r:()=>`<div class="vc">${PRIM.map(m=>`<div><div class="chev">${MAC[m]}</div><div class="col">${P.filter(p=>p.m===m).map(p=>pc(p)).join('')}</div></div>`).join('')}</div>
  <div class="sup">${APOIO.map(m=>`<div class="lb">apoio · ${MAC[m]}</div><div class="row">${P.filter(p=>p.m===m).map(p=>pc(p)).join('')}</div>`).join('')}</div>
  <div class="legend2">${Object.entries(AC).map(([a,c])=>`<span><i style="background:${c}"></i>${a}</span>`).join('')}<span><span class="dd ok"></span> atualizada</span><span><span class="dd old"></span> desatualizada</span><span><span class="dd no"></span> inexistente</span></div>`},
 jr:{n:'Jornadas E2E',d:'O2C, P2P, H2R, R2R e I2R',h:()=>{const j=J.find(x=>x.id===jr),ps=j.s.map(x=>by[x[0]]),u=[...new Set(ps)],ho=ps.slice(1).filter((p,i)=>p.a!==ps[i].a).length,sy=new Set(u.flatMap(p=>p.sy)),nd=u.filter(p=>p.doc!=='ok').length,one=u.filter(p=>p.pe===1),rg=u.filter(p=>p.rg);
   return [`Jornadas ponta a ponta · ${j.c}`,`O <b>${j.n}</b> atravessa ${new Set(u.map(p=>p.a)).size} áreas, com ${ho} passagens de bastão e ${sy.size} sistemas. ${nd} de ${u.length} processos não têm documentação atualizada${one.length?`, e <b>${one.map(p=>p.n.toLowerCase()).join(', ')}</b> ${one.length>1?'dependem':'depende'} de uma única pessoa`:''}${rg.length?`. ${rg.length} ${rg.length>1?'etapas têm':'etapa tem'} obrigação regulatória`:''}.`]},
  r:()=>{const j=J.find(x=>x.id===jr),ps=j.s.map(x=>by[x[0]]),u=[...new Set(ps)],ho=ps.slice(1).filter((p,i)=>p.a!==ps[i].a).length,sy=new Set(u.flatMap(p=>p.sy));
   return `<div class="jsel" role="group" aria-label="Jornada ponta a ponta">${J.map(x=>`<button data-j="${x.id}" aria-pressed="${x.id===jr}" title="${x.n}"><b style="font-family:'DM Mono',monospace">${x.c}</b> · ${x.n}</button>`).join('')}</div>
   <div class="jflow">${ps.map((p,i)=>`<div class="jstep">${i?`<span class="jar ${p.a!==ps[i-1].a?'h':''}" aria-hidden="true">→</span>`:''}${pc(p,`<span class="st">${j.s[i][1]} · ${p.a}</span>`).replace('<span class="meta">',`<span class="sy">${p.sy.join(' · ')}</span><span class="meta">`)}</div>`).join('')}</div>
   <div class="jk"><div><b>${u.length}</b><span>processos</span></div><div><b>${ho}</b><span>passagens de bastão (seta vermelha)</span></div><div><b>${sy.size}</b><span>sistemas tocados</span></div><div><b>${u.reduce((s,p)=>s+p.pe,0)}</b><span>pessoas envolvidas</span></div></div>`}},
 gr:{n:'Conexões',d:'o grafo deduzido do SIPOC',h:()=>['Conexões deduzidas do SIPOC',`Nenhuma seta foi desenhada à mão: cada uma liga uma saída a uma entrada idêntica. São <b>${ED.length} conexões</b>, ${nH} entre áreas diferentes (vermelho). O grafo também acusa o que ficou solto: ${noCli.length} ${noCli.length===1?'saída sem cliente':'saídas sem cliente'} e ${noSup.length} ${noSup.length===1?'entrada sem fornecedor':'entradas sem fornecedor'}.`],
  r:()=>{const G={cli:[75,40],c1:[225,40],c2:[375,40],c3:[525,40],o1:[675,40],a1:[225,115],a2:[375,115],o3:[525,115],o2:[675,115],for:[75,190],s1:[225,190],s2:[375,190],f1:[525,190],f2:[675,190],ges:[75,265],h1:[225,265],h2:[375,265],t1:[525,265],f3:[675,265],h4:[225,340],h3:[375,340],f4:[525,340],reg:[675,340]},W=128,H=34;
   const nb=sel?new Set([sel,...ED.filter(e=>e.f===sel||e.t===sel).flatMap(e=>[e.f,e.t])]):null;
   const path=e=>{const[x1,y1]=G[e.f],[x2,y2]=G[e.t],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,c=()=>Math.min(W/2/Math.max(Math.abs(ux),.01),H/2/Math.max(Math.abs(uy),.01)),a=c(),b=c()+4,sx=x1+ux*a,sy=y1+uy*a,ex=x2-ux*b,ey=y2-uy*b,mx=(sx+ex)/2-uy*L*.13,my=(sy+ey)/2+ux*L*.13;return `M${sx} ${sy}Q${mx} ${my} ${ex} ${ey}`};
   return `<svg class="gsvg" viewBox="0 0 750 380" role="img" aria-label="Grafo de processos com ${ED.length} conexões"><defs><marker id="gk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1f211d"/></marker><marker id="gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d9573a"/></marker></defs>
   ${ED.map(e=>{const on=!sel||e.f===sel||e.t===sel;return `<path class="ge" d="${path(e)}" stroke="${e.h?'#d9573a':'#1f211d'}" marker-end="url(#${e.h?'gr':'gk'})" style="opacity:${on?(sel?1:e.h?.85:.5):.07}"${sel&&on?' stroke-width="2.4"':''}><title>${by[e.f].n} → ${by[e.t].n}: ${e.o}</title></path>`}).join('')}
   ${ALL.map(p=>{const[x,y]=G[p.id],al=!p.ext&&(noCli.some(z=>z[0]===p.id)||noSup.some(z=>z[0]===p.id));return `<g class="gn ${sel===p.id?'sel':''} ${nb&&!nb.has(p.id)?'dim':''}" data-p="${p.id}" tabindex="0" role="button" aria-label="${p.n}" transform="translate(${x} ${y})"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" fill="${p.ext?'#fff':AC[p.a]}" ${p.ext?'rx="16" stroke-dasharray="4 3"':''} ${al?'stroke="#d9573a" stroke-width="2.2" stroke-dasharray="5 3"':''}/><text text-anchor="middle" y="4">${p.n.length>22?p.n.slice(0,21)+'…':p.n}</text></g>`}).join('')}</svg>
   <div class="legend2"><span><i style="background:#1f211d;height:2px;border:0"></i>conexão na mesma área</span><span><i style="background:#d9573a;height:2px;border:0"></i>passagem entre áreas</span><span><i style="border:2px dashed #d9573a;background:#fff"></i>tem saída ou entrada solta</span></div>`}},
 sy:{n:'Sistemas',d:'que sistema sustenta o quê',h:()=>{const c=s=>P.filter(p=>p.sy.includes(s)).length,top=SYS.filter(x=>!HOT.includes(x)).sort((a,b)=>c(b)-c(a))[0],pl=P.filter(p=>p.sy.includes('Planilha')&&p.cr);return ['Processos × sistemas',`O ${top} é o sistema mais compartilhado (${c(top)} processos). Mas a <b>planilha</b> aparece em ${c('Planilha')}, ${pl.length} deles críticos, incluindo ${pl.filter(p=>p.rg).map(p=>p.n.toLowerCase()).slice(0,2).join(' e ')}, que têm obrigação regulatória. São os primeiros candidatos a sistema ou automação.`]},
  r:()=>{const S=SYS.slice().sort((a,b)=>P.filter(p=>p.sy.includes(b)).length-P.filter(p=>p.sy.includes(a)).length);
   return `<div class="mx"><table><thead><tr><th>processo</th>${S.map(s=>`<th class="${HOT.includes(s)?'hot':''}">${s}</th>`).join('')}</tr></thead><tbody>${P.map(p=>`<tr class="${sel===p.id?'sel':''}"><td><button data-p="${p.id}">${p.n}</button></td>${S.map(s=>`<td>${p.sy.includes(s)?`<span class="dt ${HOT.includes(s)?'hot':''}" aria-label="usa ${s}"></span>`:''}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr><td>processos</td>${S.map(s=>`<td>${P.filter(p=>p.sy.includes(s)).length}</td>`).join('')}</tr></tfoot></table></div>
   <div class="legend2"><span><span class="dt" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#1f211d;margin-right:4px"></span>sistema estruturado</span><span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#d9573a;margin-right:4px"></span>planilha ou e-mail</span></div>`}},
 sa:{n:'Saúde',d:'documentação, pessoas e risco',h:()=>{const t=P.slice().sort((a,b)=>score(b)-score(a)).slice(0,3);return ['Saúde dos processos',`Cruzando documentação, número de pessoas, automação e sistemas, os três processos mais frágeis são <b>${t.map(p=>p.n.toLowerCase()).join(', ')}</b>. São críticos para o cliente ou para o regulador, e o conhecimento está na cabeça de poucas pessoas.`]},
  r:()=>{const L=P.slice().sort((a,b)=>score(b)-score(a)).filter(p=>!onlyR||lvl(score(p))>=2);
   return `<label class="only"><input type="checkbox" data-only ${onlyR?'checked':''}> mostrar só risco médio ou alto</label>
   <div class="mx" style="margin-top:8px"><table class="hl"><thead><tr><th>risco</th><th>processo</th><th>pessoas</th><th>documentação</th><th>regulatório</th><th>alertas</th></tr></thead><tbody>${L.map(p=>{const s=score(p),l=lvl(s);return `<tr class="${sel===p.id?'sel':''}"><td><span class="risk r${l}" title="pontuação ${s}">${['baixo','médio','alto','crítico'][l]}</span></td><td><button data-p="${p.id}">${p.n}</button><br><span style="font-size:.7rem;color:var(--muted)">${p.a}${p.cr?' · crítico':''}</span></td><td>${p.pe}</td><td><span class="tg2 ${p.doc}">${['atualizada','desatualizada','inexistente'][['ok','old','no'].indexOf(p.doc)]}</span></td><td style="font-size:.74rem">${p.rg||'—'}</td><td>${alerts(p).length}</td></tr>`}).join('')}</tbody></table></div>
   <p style="font-size:.74rem;color:var(--muted);margin:8px 0 0">Risco = documentação (0 a 2) + conhecimento concentrado em processo crítico (2) + trabalho manual (1) + dependência de planilha ou e-mail (1) + criticidade (1) + obrigação regulatória sem documentação atualizada (1).</p>`}}
};
function det(){const D=$c('#cl-det');
 D.hidden=!sel;D.parentElement.classList.toggle('has-det',!!sel);if(!sel){D.innerHTML='';return}
 const p=by[sel];if(p.ext){const o=ED.filter(e=>e.f===p.id),i=ED.filter(e=>e.t===p.id);D.innerHTML=`<button class="det-x" data-x aria-label="Fechar a ficha">fechar ✕</button><div class="crumb">agente externo</div><h4>${p.n}</h4><div class="sp"><div><b>entrega para</b>${[...new Set(o.map(e=>by[e.t].n))].join('<br>')||'—'}</div><div><b>recebe de</b>${[...new Set(i.map(e=>by[e.f].n))].join('<br>')||'—'}</div></div><p class="emp">Agentes externos aparecem no SIPOC como fornecedores das primeiras entradas e clientes das últimas saídas.</p>`;return}
 const sup=[...new Set(ED.filter(e=>e.t===p.id).map(e=>by[e.f].n))],cli=[...new Set(ED.filter(e=>e.f===p.id).map(e=>by[e.t].n))],nc=noCli.filter(x=>x[0]===p.id).map(x=>x[1]),ns=noSup.filter(x=>x[0]===p.id).map(x=>x[1]),al=alerts(p),jo=jOf(p.id);
 D.innerHTML=`<button class="det-x" data-x aria-label="Fechar a ficha">fechar ✕</button><div class="crumb">${MAC[p.m]} › ${p.a}</div><h4>${p.n}</h4>
 <div class="grid2"><div><b>${p.pe}</b><span>${p.pe===1?'pessoa executa':'pessoas executam'}</span></div><div><b style="font-size:.85rem;padding-top:3px">${DOC[p.doc][0].replace('documentação ','')}</b><span>documentação</span></div><div><b style="font-size:.85rem;padding-top:3px">${AUT[p.au]}</b><span>automação</span></div><div><b style="font-size:.85rem;padding-top:3px">${p.rg||'—'}</b><span>obrigação regulatória</span></div></div>
 <div class="sec">SIPOC</div><div class="sp"><div><b>S · fornecedores</b>${sup.join('<br>')||'—'}${ns.length?'<br><span class="x">sem fornecedor ⚠</span>':''}</div><div><b>I · entradas</b>${p.in.map(x=>ns.includes(x)?`<span class="x">${x}</span>`:x).join('<br>')}</div><div><b>O · saídas</b>${p.out.map(x=>nc.includes(x)?`<span class="x">${x}</span>`:x).join('<br>')}</div><div><b>C · clientes</b>${cli.join('<br>')||'—'}${nc.length?'<br><span class="x">sem cliente ⚠</span>':''}</div></div>
 <div class="sec">sistemas</div><div>${p.sy.map(s=>`<span class="tg2 ${HOT.includes(s)?'no':''}">${s}</span>`).join('')}</div>
 <div class="sec">criticidade</div><div style="font-size:.8rem">${p.cr?'Crítico para o cliente ou para o regulador':'Não crítico'}</div><div class="sec">indicador</div><div style="font-size:.8rem">${p.ix}</div>
 <div class="sec">jornadas ponta a ponta</div><div style="font-size:.8rem">${jo.join('<br>')||'nenhuma'}</div>
 <div class="sec">alertas (${al.length})</div><ul class="al">${al.length?al.map(a=>`<li>${a}</li>`).join(''):'<li class="ok">Nenhum alerta</li>'}</ul>`}
function render(){
 $c('#cl-views').innerHTML=Object.entries(V).map(([k,v])=>`<button class="vw" role="tab" aria-selected="${k===view}" data-v="${k}"><b>${v.n}</b><small>${v.d}</small></button>`).join('');
 const h=V[view].h();$c('#cl-h').innerHTML=`<b>${h[0]}</b>${sel?'':'<span class="pick-hint">clique num processo para abrir a ficha</span>'}<p>${h[1]}</p>`;$c('#cl-cv').innerHTML=V[view].r();det()}
$c('#cl-kpi').innerHTML=`<span><b>${P.length}</b>processos</span><span><b>${ED.length}</b>conexões</span><span><b>${Math.round(docOk/P.length*100)}%</b>documentados</span><span class="w"><b>${nAl}</b>com alerta</span>`;
const app=$c('#cl-app');
app.addEventListener('click',e=>{if(e.target.closest('[data-x]')){sel=null;render();return}const v=e.target.closest('[data-v]');if(v&&v.closest('#cl-views')){view=v.dataset.v;render();return}
 const j=e.target.closest('[data-j]');if(j){jr=j.dataset.j;render();return}
 const p=e.target.closest('[data-p]');if(p){sel=sel===p.dataset.p?null:p.dataset.p;render();if(innerWidth<1100&&sel)$c('#cl-det').scrollIntoView({behavior:'smooth',block:'nearest'})}});
app.addEventListener('change',e=>{if(e.target.matches('[data-only]')){onlyR=e.target.checked;render()}});
app.addEventListener('keydown',e=>{const g=e.target.closest('g[data-p]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 const t=e.target.closest('.vw');if(t){const ks=Object.keys(V),d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();view=ks[(ks.indexOf(view)+d+ks.length)%ks.length];render();$c(`.vw[data-v="${view}"]`).focus()}}});
render();
})();
