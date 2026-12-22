(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fx=$('.fx');for(let i=0;i<18;i++){const e=document.createElement('i');e.style.cssText=`left:${Math.random()*100}%;--s:${8+Math.random()*22}px;--d:${8+Math.random()*10}s;--l:-${Math.random()*15}s`;fx.append(e)}
function show(id,jump){const p=document.getElementById(id);if(!p||!p.dataset.panel)return;
 $$('[data-panel]').forEach(x=>x.classList.toggle('on',x===p));
 $$('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===id));
 const n=+id.split('-')[1];if(n){$$('.orbs button').forEach((b,i)=>b.classList.toggle('lit',i<n));
  document.body.style.setProperty('--a',n==8?'#ff4a38':n==7?'#48b8ff':'#42d977');document.body.style.setProperty('--spin',(34-n*4)+'s')}
 if(jump){history.replaceState(null,'','#'+id);p.scrollIntoView()}}
$$('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab,true));
addEventListener('hashchange',()=>show(location.hash.slice(1),true));
const first=$('[data-panel]');if(first)show(first.id);show(location.hash.slice(1),true);
$$('[data-phase]').forEach(b=>b.onclick=()=>{const n=+b.dataset.phase,s=document.body.style;
 s.setProperty('--v',n*45+'px');s.setProperty('--glow',8+n*14+'px');s.setProperty('--spin',[30,14,6,2][n]+'s');
 $('#fase').textContent=['Marca sellada.','Parcial: 8 de chakra para entrar, +12% de daño.','Fase I: 800 XP, +25% de daño.','Fase II: 2880 XP, +36% de daño.'][n]});
$$('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copiado'}catch{b.textContent='Selecciona el texto'}setTimeout(()=>b.textContent='Copiar',1500)});
let part,timer;const parts=$$('.cuerpo button'),msg=$('#cura');
parts.forEach(b=>b.onclick=()=>{parts.forEach(x=>x.classList.toggle('sel',x===b));part=b;msg.textContent=b.textContent+': mantén pulsado Palma Mística.'});
const palm=$('#palma'),stop=()=>clearInterval(timer);
if(palm){const go=()=>{stop();if(!part){msg.textContent='Primero elige una región.';return}
 timer=setInterval(()=>{const h=Math.min(100,parseInt(part.style.getPropertyValue('--hp'))+2);part.style.setProperty('--hp',h+'%');msg.textContent=h<100?'Canalizando chakra… '+h+'%':'Región recuperada en esta demostración.';if(h==100)stop()},60)};
 palm.onpointerdown=go;['pointerup','pointerleave','pointercancel'].forEach(e=>palm.addEventListener(e,stop));
 palm.onkeydown=e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();go()}};palm.onkeyup=stop}
const sel=$('#injury-select');if(sel){const src={fatiga:['Descanso y sueño','Cierra transformaciones, evita entrenar y duerme una noche completa en el juego.'],herida:['Venda de campo','Cubre la herida primero; mientras esté abierta el cansancio no se recupera.'],leve:['Venda o reposo','Una venda acelera la recuperación. La Palma Mística ayuda con lesiones leves.'],fractura:['Férula y recuperación','Venda antes si hay herida abierta. La férula estabiliza una fractura no crítica de brazo o pierna.'],grave:['Consulta médica','Acude a urgencias o a un médico con estuche de diagnóstico. Estabiliza antes de reparar.'],ausente:['Cirugía y tejido compatible','El reposo y los jutsus no crean miembros; se requiere trasplante o reemplazo.'],sellado:['Desbloqueo por separado','Espera que termine el sello o usa una técnica que lo retire.'],protesis:['Atención de prótesis','La curación biológica no repara una pieza artificial.'],terminal:['Sobrecarga irreversible','La medicina, la cirugía y dormir no cancelan la Octava Puerta.']};
 sel.onchange=()=>{const[t,d]=src[sel.value];$('#injury-result').innerHTML=`<h3>${t}</h3><p>${d}</p>`};sel.onchange()}
})();