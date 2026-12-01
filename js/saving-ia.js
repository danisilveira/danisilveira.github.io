/* ============ LAB · SAVING DE IA ============ */
(()=>{
const $i=s=>document.querySelector(s);
const PRE={
 ref:{n:'Caso de referência',v:{V:10000,T:12,Ch:60,Hfte:140,eh:4,eC:50,eT:30,s:55,h:30,f:8,R:3,Rd:3,eia:1.5,k:4,Tin:3000,Tout:800,Pin:3,Pout:15,rg:10,fx:5.5,Finfra:6000,Fsust:9000,Setup:180000,aH:50,aA:30,Hire:3,Vroe:120,Cdes:20000}},
 n1:{n:'Atendimento N1',v:{V:30000,T:6,Ch:45,Hfte:140,eh:3,eC:20,eT:10,s:45,h:35,f:12,R:1.5,Rd:1.5,eia:2,k:2,Tin:2500,Tout:400,Pin:3,Pout:15,rg:10,fx:5.5,Finfra:8000,Fsust:12000,Setup:220000,aH:40,aA:30,Hire:4,Vroe:90,Cdes:15000}},
 cc:{n:'Conciliação financeira',v:{V:4000,T:20,Ch:75,Hfte:140,eh:5,eC:200,eT:40,s:60,h:30,f:6,R:4,Rd:4,eia:1,k:3,Tin:6000,Tout:1000,Pin:3,Pout:15,rg:10,fx:5.5,Finfra:5000,Fsust:8000,Setup:160000,aH:50,aA:20,Hire:2,Vroe:150,Cdes:25000}}};
const G=[
 ['O processo hoje',[['V','Volume por mês','transações'],['T','Tempo manual por caso','min'],['Ch','Custo da hora do analista','R$/h, com encargos'],['Hfte','Horas produtivas por pessoa','h/mês'],['eh','Erro humano','% dos casos'],['eC','Custo em caixa por erro','R$ · multa, estorno'],['eT','Retrabalho por erro','min']]],
 ['Com IA',[['s','Resolvidos sem toque humano','% · STP'],['h','Seguem após revisão humana','% · HITL'],['=m','Continuam manuais','% · fora do escopo'],['f','Falha da IA, refeito do zero','% dos casos com IA'],['R','Tempo de revisão','min por caso'],['Rd','Tempo perdido antes de desistir','min por falha'],['eia','Erro que passa sem revisão','% dos casos STP']]],
 ['Custo da IA',[['=ctx','Tokens por transação','R$, ver detalhe abaixo'],['Finfra','Licenças e infraestrutura','R$/mês'],['Fsust','Sustentação e governança','R$/mês'],['Setup','Implantação','R$, uma vez']],[['k','Chamadas ao modelo','por transação'],['Tin','Tokens de entrada','por chamada'],['Tout','Tokens de saída','por chamada'],['Pin','Preço de entrada','US$ por 1M'],['Pout','Preço de saída','US$ por 1M'],['rg','Retentativas','% de chamadas extras'],['fx','Câmbio','R$ por US$']]],
 ['Destino das horas liberadas',[['aH','Corte de quadro','% · hard saving'],['aA','Contratação evitada','% · cost avoidance'],['=aR','Reinvestidas','% · outra atividade'],['Hire','Contratações previstas','pessoas'],['Vroe','Valor da hora reinvestida','R$/h'],['Cdes','Rescisão por pessoa','R$ · aviso, FGTS, férias']]]];
const RAMP=[.4,.7];
let X={...PRE.ref.v};

const R=v=>{const a=Math.abs(v),s=v<-.5?'−':'';return a>=1e6?`${s}R$ ${F(a/1e6,2)} mi`:a>=1e4?`${s}R$ ${F(a/1e3,1)} mil`:`${s}R$ ${F(a,0)}`};
const R2=v=>'R$ '+(+v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const P=v=>F(v*100,1)+'%';
const ctx=X=>(X.Tin*X.Pin+X.Tout*X.Pout)/1e6*X.k*(1+X.rg/100)*X.fx;

/* motor: um mês com fator de ramp-up a; f opcional para a sensibilidade */
function mon(X,a,f){f=f??X.f/100;const V=X.V,T=X.T,c=X.Ch/60,eh=X.eh/100,eia=X.eia/100,s=a*X.s/100,h=a*X.h/100,m=Math.max(0,1-s-h);
 const NS=V*s*(1-f),NH=V*h*(1-f),NF=V*(s+h)*f,NM=V*m;
 const eA=V*eh,eB=(NM+NH+NF)*eh+NS*eia;               // erros antes e depois
 const LA=V*T+eA*X.eT,LB=NM*T+NH*X.R+NF*(T+X.Rd)+eB*X.eT; // minutos de trabalho humano, retrabalho de erro incluído
 const Hl=(LA-LB)/60,Ctok=V*(s+h)*ctx(X),Cfix=X.Finfra+X.Fsust;
 const bruto=V*(s+h)*T*c,cH=NH*X.R*c,cF=NF*(T+X.Rd)*c,dEt=(eA-eB)*X.eT*c,dEc=(eA-eB)*X.eC;
 const liq=bruto-cH-cF-Ctok-Cfix+dEt+dEc;
 const H=Math.max(Hl,0),aH=X.aH/100,aA=X.aA/100,aR=Math.max(0,1-aH-aA);
 const hh=H*aH,fH=Math.floor(hh/X.Hfte+1e-9),hard=fH*X.Hfte*X.Ch;
 const ah=H*aA,fA=Math.min(ah/X.Hfte,X.Hire),avoid=fA*X.Hfte*X.Ch,roeH=H*aR,roe=roeH*X.Vroe,unr=(hh-fH*X.Hfte)+(ah-fA*X.Hfte);
 const fin=hard+dEc-Ctok-Cfix; // só corte de quadro e erro em caixa chegam ao P&L
 return {NS,NH,NF,NM,Hl,H,Ctok,Cfix,bruto,cH,cF,dE:dEt+dEc,dEc,liq,fH,fA,hard,avoid,roeH,roe,unr,fin,eco:fin+avoid+roe,uAS:(LA*c+eA*X.eC)/V,uIA:(Ctok+Cfix+cH)/Math.max(NS+NH,1)}}
/* fluxo mês a mês: ramp-up, e rescisão cobrada no mês de cada corte */
function flows(X,n=36){let mx=0;const o=[];for(let t=1;t<=n;t++){const r=mon(X,t<=RAMP.length?RAMP[t-1]:1),cut=Math.max(0,r.fH-mx);mx=Math.max(mx,r.fH);const sev=cut*X.Cdes;o.push({...r,sev,Ff:r.fin-sev,Fe:r.eco-sev})}return o}
const payback=(fl,k)=>{let acc=-X.Setup;if(acc>=0)return 0;for(let t=0;t<fl.length;t++){const p=acc;acc+=fl[t][k];if(acc>=0)return t+(-p)/fl[t][k]}return null};
const roi=(fl,k)=>X.Setup?(fl.slice(0,12).reduce((s,x)=>s+x[k],0)-X.Setup)/X.Setup:0;

/* gráficos */
function wf(r){const it=[['Saving bruto',r.bruto,1],['Revisão humana',-r.cH],['Refazer falhas',-r.cF],['Tokens',-r.Ctok],['Custos fixos',-r.Cfix],['Erros evitados',r.dE],['Saving líquido',r.liq,1]];
 let run=0;const B=it.map(([n,v,t])=>{const y0=t?0:run,y1=t?v:run+v;run=y1;return {n,v,t,y0,y1}});
 const W=560,H=230,l=6,rr=6,tp=22,bt=40,vs=B.flatMap(b=>[b.y0,b.y1]),mx=Math.max(...vs,0),mn=Math.min(...vs,0),Y=v=>tp+(H-tp-bt)*(mx-v)/((mx-mn)||1),bw=(W-l-rr)/B.length;
 return `<svg class="ep-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Do saving bruto de ${R(r.bruto)} ao líquido de ${R(r.liq)}"><line x1="${l}" x2="${W-rr}" y1="${Y(0)}" y2="${Y(0)}" stroke="#1f211d"/>${B.map((b,i)=>{const x=l+i*bw+bw*.14,w=bw*.72,y=Math.min(Y(b.y0),Y(b.y1)),h=Math.max(Math.abs(Y(b.y0)-Y(b.y1)),1),col=b.t?'#2459d3':b.v<0?'#d9573a':'#4a8a55',[w1,...w2]=b.n.split(' ');
  return `${i&&i<B.length?`<line x1="${l+i*bw-bw*.14}" x2="${x}" y1="${Y(b.y0)}" y2="${Y(b.y0)}" stroke="#9a9a90" stroke-dasharray="2 2"/>`:''}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/><text x="${x+w/2}" y="${y-5}" text-anchor="middle">${b.t?R(b.v):(b.v<0?'':'+')+R(b.v)}</text><text x="${x+w/2}" y="${H-bt+15}" text-anchor="middle">${w1}</text><text x="${x+w/2}" y="${H-bt+27}" text-anchor="middle">${w2.join(' ')}</text>`}).join('')}</svg>`}
function pbc(fl){const N=24;let a=-X.Setup,b=-X.Setup;const A=[a],B=[b];for(let t=0;t<N;t++){a+=fl[t].Ff;b+=fl[t].Fe;A.push(a);B.push(b)}
 const W=560,H=210,l=66,rr=10,tp=12,bt=24,mx=Math.max(...A,...B,0),mn=Math.min(...A,...B,0),x=i=>l+i*(W-l-rr)/N,y=v=>tp+(H-tp-bt)*(mx-v)/((mx-mn)||1),pl=S=>S.map((v,i)=>`${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('L');
 return `<svg class="ep-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Acumulado financeiro e econômico em 24 meses">${[mn,0,mx].map(v=>`<line x1="${l}" x2="${W-rr}" y1="${y(v)}" y2="${y(v)}" stroke="${v===0?'#1f211d':'#dcd5c7'}"/><text x="${l-6}" y="${y(v)+3}" text-anchor="end">${R(v)}</text>`).join('')}<path d="M${pl(B)}" fill="none" stroke="#4a8a55" stroke-width="2" stroke-dasharray="5 3"/><path d="M${pl(A)}" fill="none" stroke="#2459d3" stroke-width="2.2"/>${[0,6,12,18,24].map(i=>`<text x="${x(i)}" y="${H-7}" text-anchor="middle">mês ${i}</text>`).join('')}</svg>`}
function fbc(){const S=[];for(let f=0;f<=.4001;f+=.0025){const r=mon(X,1,f);S.push([f,r.fin,r.liq])}
 const W=560,H=200,l=66,rr=10,tp=12,bt=24,vs=S.flatMap(s=>[s[1],s[2]]),mx=Math.max(...vs,0),mn=Math.min(...vs,0),x=f=>l+f/.4*(W-l-rr),y=v=>tp+(H-tp-bt)*(mx-v)/((mx-mn)||1),cf=Math.min(X.f/100,.4);
 return `<svg class="ep-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Saving mensal conforme a taxa de falha da IA">${[mn,0,mx].map(v=>`<line x1="${l}" x2="${W-rr}" y1="${y(v)}" y2="${y(v)}" stroke="${v===0?'#1f211d':'#dcd5c7'}"/><text x="${l-6}" y="${y(v)+3}" text-anchor="end">${R(v)}</text>`).join('')}<path d="M${S.map(s=>`${x(s[0]).toFixed(1)} ${y(s[2]).toFixed(1)}`).join('L')}" fill="none" stroke="#9a9a90" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M${S.map(s=>`${x(s[0]).toFixed(1)} ${y(s[1]).toFixed(1)}`).join('L')}" fill="none" stroke="#2459d3" stroke-width="2.2"/><line x1="${x(cf)}" x2="${x(cf)}" y1="${tp}" y2="${H-bt}" stroke="#d9573a" stroke-dasharray="3 3"/><text x="${x(cf)+4}" y="${tp+10}" fill="#b03d22">hoje: ${F(X.f,1)}%</text>${[0,.1,.2,.3,.4].map(f=>`<text x="${x(f)}" y="${H-7}" text-anchor="middle">${f*100}%</text>`).join('')}</svg>`}

/* entradas */
const fi=([id,lb,u])=>id[0]==='='?`<div class="fi"><span>${lb}<small>${u}</small></span><output id="ia-${id.slice(1)}"></output></div>`:`<label class="fi"><span>${lb}<small>${u}</small></span><input type="number" inputmode="decimal" data-k="${id}" value="${X[id]}" step="any" min="0"></label>`;
$i('#ia-in').innerHTML=G.map(([lg,L,D])=>`<fieldset><legend>${lg}</legend>${L.map(fi).join('')}${D?`<details><summary>como chegar no custo de tokens</summary>${D.map(fi).join('')}</details><p class="ia-note">Ramp-up: a IA assume 40% do volume previsto no mês 1, 70% no mês 2 e 100% a partir do mês 3.</p>`:''}</fieldset>`).join('');
$i('#ia-pre').innerHTML=Object.entries(PRE).map(([k,p])=>`<option value="${k}">${p.n}</option>`).join('');

function out(){
 $i('#ia-m').textContent=F(Math.max(0,100-X.s-X.h),1)+'%';$i('#ia-aR').textContent=F(Math.max(0,100-X.aH-X.aA),1)+'%';$i('#ia-ctx').textContent=R2(ctx(X));
 const r=mon(X,1),fl=flows(X),pf=payback(fl,'Ff'),pe=payback(fl,'Fe'),rf=roi(fl,'Ff'),re=roi(fl,'Fe'),sev=fl.reduce((s,x)=>s+x.sev,0),e12=fl.slice(0,12),roe12=e12.reduce((s,x)=>s+x.roe,0),eco12=e12.reduce((s,x)=>s+x.Fe,0);
 const cls=r.fin<=0||pf==null||pf>24?'r':pf>12?'y':'g',pm=v=>v==null?'> 36 meses':`${F(v,1)} meses`;
 const vd=`${pf==null?'<b>Não se paga em 36 meses no P&L.</b>':`<b>Paga-se em ${pm(pf)} no P&L.</b>`} De ${R(r.bruto)} de saving bruto por mês, ${R(r.liq)} sobrevivem aos custos da IA e ${r.fin>0?`${R(r.fin)} chegam ao caixa`:'nada chega ao caixa'}.`;
 $i('#ia-live').textContent=vd.replace(/<[^>]+>/g,'');
 const al=[];
 if(r.Hl<=0)al.push([3,'A IA consome mais horas humanas do que libera.']);
 if(r.fin<=0)al.push([3,'Não sobra caixa: o caso depende de valor que não é dinheiro.']);
 if(pf==null||pf>24)al.push([2,'Payback acima de 24 meses. Modelos e preços mudam antes disso.']);
 if(X.f>15)al.push([2,'Falha acima de 15%. Reveja quais casos a IA deveria pegar.']);
 if(X.R>.5*X.T)al.push([1,'Revisar custa mais da metade de fazer do zero.']);
 if(r.Cfix>.3*r.bruto)al.push([1,'Custos fixos passam de 30% do saving bruto: o caso não escala para baixo.']);
 if(eco12>0&&roe12>.5*eco12)al.push([1,'Mais da metade do valor econômico vem de horas reinvestidas, que não são caixa.']);
 if(r.H>0&&r.unr>.1*r.H)al.push([1,`${F(r.unr,0)} horas por mês ficam sem destino: sobram do arredondamento de pessoas ou passam do teto de contratações.`]);
 if(sev>0)al.push([0,`Os cortes custam ${R(sev)} em rescisões, cobradas no mês de cada corte.`]);
 const seg=[['Corte de quadro',r.fH*X.Hfte,'#2459d3',r.hard,'sim',`${r.fH} ${r.fH===1?'pessoa':'pessoas'}`],['Contratação evitada',r.fA*X.Hfte,'#8a6fd1',r.avoid,'não',`${F(r.fA,2)} pessoas`],['Reinvestidas',r.roeH,'#4a8a55',r.roe,'não','—'],['Sem destino',r.unr,'#dcd5c7',r.unr*X.Ch,'não','a custo']];
 $i('#ia-out').innerHTML=`<div class="verd ${cls}">${vd}</div>
 <div class="ep-kpi ia-kpi"><div><b>${R(r.bruto)}</b><span>saving bruto por mês · a conta antiga</span></div><div><b>${R(r.liq)}</b><span>saving líquido · ${r.bruto>0?P(r.liq/r.bruto):'—'} do bruto</span></div><div><b>${R(r.fin)}</b><span>no P&L por mês · ${r.fH} ${r.fH===1?'pessoa':'pessoas'}</span></div><div><b>${pm(pf)}</b><span>payback no P&L · econômico: ${pm(pe)}</span></div><div><b>${P(rf)}</b><span>ROI em 12 meses · econômico: ${P(re)}</span></div><div><b>${R2(r.uIA)}</b><span>por caso resolvido pela IA · manual: ${R2(r.uAS)}</span></div></div>
 <div class="ep-two"><div class="ep-box"><span class="mono">do bruto ao líquido, por mês</span>${wf(r)}</div>
  <div class="ep-box"><span class="mono">para onde vão as ${F(r.H,0)} horas liberadas</span><div class="dst">${seg.map(s=>s[1]>.5?`<i style="flex:${s[1]};background:${s[2]}" title="${s[0]}"></i>`:'').join('')}</div>
  <div class="mx"><table class="sv ia-dt"><thead><tr><th>destino</th><th class="n">h/mês</th><th class="n">pessoas</th><th class="n">R$/mês</th><th class="n">caixa</th></tr></thead><tbody>${seg.map(s=>`<tr><td><i class="sw2" style="background:${s[2]}"></i>${s[0]}</td><td class="n">${F(s[1],0)}</td><td class="n">${s[5]}</td><td class="n">${R(s[3])}</td><td class="n">${s[4]}</td></tr>`).join('')}</tbody></table></div>
  <p class="hint">Só o corte de quadro vira caixa, e só em pessoas inteiras. Contratação evitada é custo que não acontece; hora reinvestida vale pelo que produz.</p></div></div>
 <div class="ep-two"><div class="ep-box"><span class="mono">acumulado em 24 meses, com ramp-up</span>${pbc(fl)}<p class="hint"><b style="color:#2459d3">━</b> P&L &nbsp; <b style="color:#4a8a55">╍</b> valor econômico. Começa em −${R(X.Setup).replace('R$ ','R$ ')} de implantação.</p></div>
  <div class="ep-box"><span class="mono">e se a IA falhar mais?</span>${fbc()}<p class="hint"><b style="color:#2459d3">━</b> P&L &nbsp; <b style="color:#9a9a90">╍</b> saving líquido. O líquido cai em linha reta; o que chega ao caixa cai em degraus, porque o corte acontece em pessoas inteiras.</p></div></div>
 <div class="ep-box"><span class="mono">riscos do business case</span><ul class="ia-al">${al.length?al.sort((a,b)=>b[0]-a[0]).map(a=>`<li class="l${a[0]}">${a[1]}</li>`).join(''):'<li class="l0">Nenhum alerta neste cenário.</li>'}</ul></div>`}

const inp=$i('#ia-in');
inp.addEventListener('input',e=>{const t=e.target.closest('[data-k]');if(!t)return;const k=t.dataset.k,v=parseFloat(t.value);if(isNaN(v)||v<0)return;X[k]=v;
 const fix=(a,b)=>{if(X[a]+X[b]>100){X[b]=Math.max(0,100-X[a]);inp.querySelector(`[data-k="${b}"]`).value=X[b]}};
 if(k==='s')fix('s','h');if(k==='h')fix('h','s');if(k==='aH')fix('aH','aA');if(k==='aA')fix('aA','aH');
 if(k==='f')X.f=Math.min(X.f,99);if((k==='R'||k==='Rd')&&X[k]>X.T){X[k]=X.T;t.value=X.T}
 out()});
$i('#ia-pre').addEventListener('change',e=>{X={...PRE[e.target.value].v};inp.querySelectorAll('[data-k]').forEach(i=>i.value=X[i.dataset.k]);out()});
out();
})();
