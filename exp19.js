(function(){
var E=S.exp;['donations','battleWins','hordeBest','chapter','coins','crystals'].forEach(function(k){if(typeof E[k]!=='number'||!isFinite(E[k]))E[k]=(k==='chapter'?1:0)});
var css=document.createElement('style');css.textContent='.artBanner img{height:110px!important;object-position:center 30%}.artBanner{margin-bottom:10px}.galGrid{display:none}.galOpen .galGrid{display:grid}.galBtn{width:100%;margin-top:8px}';document.head.appendChild(css);
var ACC={'Herois':'Heróis','Construcoes':'Construções','Cenarios':'Cenários','Icones':'Ícones','Veiculos':'Veículos','Alianca':'Aliança','Regioes':'Regiões','Historia':'História','automatico':'automático','disponiveis':'disponíveis'};
function fix(){
var banners=document.querySelectorAll('#screen .artBanner');banners.forEach(function(b,i){b.style.display=i===0?'':'none'});
document.querySelectorAll('#artGallery,#artGallery2,#artGallery3,#artGallery4').forEach(function(g){if(g.querySelector('.galBtn'))return;var btn=document.createElement('button');btn.className='galBtn ghost';btn.textContent='Mostrar imagens';btn.onclick=function(){g.classList.toggle('galOpen');btn.textContent=g.classList.contains('galOpen')?'Esconder imagens':'Mostrar imagens'};g.appendChild(btn)});
var walker=document.createTreeWalker(document.querySelector('#screen'),NodeFilter.SHOW_TEXT);var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(function(n){var t=n.nodeValue;Object.keys(ACC).forEach(function(k){t=t.split(k).join(ACC[k])});t=t.replace(/Nv\. NaN/g,'Nv. 1').replace(/NaN XP/g,'0 XP');if(t!==n.nodeValue)n.nodeValue=t});
}
var prevRenderFix19=render;render=function(){prevRenderFix19();fix()};
save();render();})();
