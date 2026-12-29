(function(){
var css=document.createElement('style');css.id='fixScrollIOS';css.textContent='*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}html,body{background:#081a10!important;overscroll-behavior-y:none}header{position:static!important;background:#0d2b1a!important;opacity:1!important}nav{background:#0d2b1a!important;opacity:1!important}.card{background:#123524!important;opacity:1!important;transform:none!important}button{opacity:1!important}#toast{background:#000!important;opacity:1!important}main{padding-bottom:130px!important}#screen{position:relative;z-index:1}';document.head.appendChild(css);
function dedupeAll(){var seen={};document.querySelectorAll('[id]').forEach(function(el){if(seen[el.id])el.remove();else seen[el.id]=1})}
var allowUntil=Date.now()+1000,lastTab12=tab;
document.addEventListener('click',function(){allowUntil=Date.now()+600},true);

var prevRender12=render;
render=function(){var now=Date.now();var tabChanged=tab!==lastTab12;if(tabChanged||now<allowUntil){lastTab12=tab;var y=window.scrollY;prevRender12();dedupeAll();if(!tabChanged&&y>0&&Math.abs(window.scrollY-y)>4)window.scrollTo(0,y)}else{renderHeader();renderNav();dedupeAll()}};
var prevGo12=go;go=function(t){allowUntil=Date.now()+800;prevGo12(t);lastTab12=t;dedupeAll()};
dedupeAll();render();})();

var s2=document.createElement('style');s2.textContent='#toast:empty{display:none!important}';document.head.appendChild(s2);
