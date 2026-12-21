(function(){
function iniciar(){
var cuerpo=document.getElementById('intencion-cuerpo');
if(!cuerpo)return;
var hoy=new Date();
function edadLuna(d){var sinodico=29.530588853;var ref=Date.UTC(2000,0,6,18,14);return ((d.getTime()-ref)/86400000)%sinodico;}
var edad=edadLuna(hoy); if(edad<0)edad+=29.530588853;
var esLlena=edad>12.5&&edad<17;
var guardada=null;
try{guardada=JSON.parse(localStorage.getItem('lda-intencion')||'null');}catch(e){}
var etapa=edad<3?1:edad<6?2:edad<9?3:edad<12.5?4:5;
var brote='<img src="https://latidosdelalma.github.io/saludo/brote-'+etapa+'-transparente.png" alt="Tu intención creciendo con la luna" style="width:170px;max-width:45%;height:auto;mix-blend-mode:multiply">';
if(guardada&&guardada.texto){
if(esLlena){
cuerpo.innerHTML='<div style="display:flex;gap:22px;align-items:center;text-align:left;flex-wrap:wrap;justify-content:center">'+brote+'<div style="flex:1;min-width:220px"><p>● Luna llena. Esto sembraste en este ciclo:</p><p class="guardada">«'+guardada.texto.replace(/</g,'&lt;')+'»</p><p class="promesa">Mira cómo ha crecido, sin prisa y sin juicio.</p></div></div>';
}else{
cuerpo.innerHTML='<div style="display:flex;gap:22px;align-items:center;text-align:left;flex-wrap:wrap;justify-content:center">'+brote+'<div style="flex:1;min-width:220px"><p class="guardada">Sembrada.</p><p class="guardada" style="font-size:19px">«'+guardada.texto.replace(/</g,'&lt;')+'»</p><p class="promesa">Tu intención está creciendo con la luna. Te la devolveré en luna llena.</p><button class="cambiar" id="intencion-cambiar">Cambiar mi intención</button></div></div>';
document.getElementById('intencion-cambiar').onclick=function(){try{localStorage.removeItem('lda-intencion');}catch(e){}location.reload();};
}
}
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',iniciar);}else{iniciar();}
})();
