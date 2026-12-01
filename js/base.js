/* Funções compartilhadas por todas as partes do site */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const F=(n,d=1)=>(+n).toLocaleString('pt-BR',{maximumFractionDigits:d});
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

(()=>{

/* currículo completo */
const dlg=$('#cv');
document.addEventListener('click',e=>{if(e.target.closest('[data-cv]')){e.preventDefault();dlg.showModal()}if(e.target.closest('[data-close]'))dlg.close()});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

/* faixa: duplica o grupo para o loop não ter emenda; toque pausa no celular */
{const fx=$('.faixa'),g=fx.querySelector('.grp'),c=g.cloneNode(true);c.setAttribute('aria-hidden','true');g.after(c);
 const fp=$('.fx-p'),tog=()=>{const p=fx.classList.toggle('pause');fp.setAttribute('aria-pressed',p);fp.textContent=p?'continuar':'pausar'};fx.addEventListener('click',tog);fp.addEventListener('click',tog)}

/* casos em blocos: abrem no clique, por link interno ou pelo endereço (#gestao, #painel, #comap) */
const setCase=(c,op)=>{const b=c.querySelector('.case-t');b.setAttribute('aria-expanded',op);c.classList.toggle('open',op);c.querySelector('.case-b').hidden=!op;b.textContent=op?'fechar −':'abrir o caso +'};
const openCase=(id,scroll)=>{const c=document.getElementById(id);if(!c||!c.classList.contains('case'))return;setCase(c,true);if(scroll)c.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
document.addEventListener('click',e=>{const h=e.target.closest('.case-h');if(h){const c=h.parentElement;setCase(c,!c.classList.contains('open'));return}
 const o=e.target.closest('[data-open]');if(o){e.preventDefault();openCase(o.dataset.open,true);try{history.replaceState(null,'','#'+o.dataset.open)}catch(_){}}});
addEventListener('hashchange',()=>openCase(location.hash.slice(1),true));
if(location.hash)setTimeout(()=>openCase(location.hash.slice(1),true),60);

})();
