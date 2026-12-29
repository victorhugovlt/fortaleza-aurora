(function(){
var css=document.createElement('style');css.id='fixLayout';css.textContent='
html,body{overflow-x:hidden!important;max-width:100vw}
#app{overflow-x:hidden!important;padding-bottom:110px!important}
header{position:static!important;top:auto!important}
main{padding:12px 12px 24px!important;overflow-x:hidden}
.card{clear:both!important;overflow:hidden!important;position:relative!important;margin-bottom:12px!important}
.row{align-items:flex-start!important;min-width:0}
.grow{min-width:0!important;overflow-wrap:break-word}
.name,.desc,.meta,.sub{overflow-wrap:break-word;word-break:normal;line-height:1.35}
.btns{flex-wrap:wrap!important;clear:both}
.btns button{flex:1 1 140px!important;min-width:0!important;white-space:normal!important;line-height:1.25;min-height:44px}
button{white-space:normal}
canvas,img,svg{max-width:100%!important;height:auto}
.wideimg{overflow:hidden!important;clear:both}
.heroimg{overflow:hidden!important}
.res,.hud2{grid-template-columns:repeat(4,minmax(0,1fr))!important}
.res div,.hud2 div{min-width:0;overflow:hidden}
.res b,.hud2 b{font-size:13px!important;overflow-wrap:break-word}
nav{z-index:9999!important;box-shadow:0 -4px 18px rgba(0,0,0,.45)}
nav button{flex:1 1 0!important;min-width:0!important;padding:4px 0!important}
#toast{bottom:96px!important;z-index:10001!important;pointer-events:none}
input{max-width:100%!important}
h2{clear:both;line-height:1.2}
@media(max-width:420px){.brand b{font-size:16px}.res small,.hud2 small{font-size:8px}.heroimg{flex-basis:68px;width:68px}}
';document.head.appendChild(css);
function dedupe(){['nextStep','p2hub','p3hub','p4hub','p5hub','p6hub','p7hub'].forEach(function(id){var els=document.querySelectorAll('#'+id);for(var i=1;i<els.length;i++)els[i].remove()});var hud=document.querySelectorAll('header .hud2');for(var j=1;j<hud.length;j++)hud[j].remove()}
var lastScrollAt=0,lastTab=tab,rendering=false;
window.addEventListener('scroll',function(){lastScrollAt=Date.now()},{passive:true});
window.addEventListener('touchmove',function(){lastScrollAt=Date.now()},{passive:true});
var prevRenderFix=render;
render=function(){if(rendering)return;var sameTab=tab===lastTab;var y=window.scrollY;var scrolling=Date.now()-lastScrollAt<1300;
 if(sameTab&&scrolling&&y>60){renderHeader();renderNav();dedupe();return}
 rendering=true;try{prevRenderFix()}finally{rendering=false}
 dedupe();
 if(sameTab&&y>0&&Math.abs(window.scrollY-y)>4)window.scrollTo(0,y);
 lastTab=tab};
var prevGo=go;go=function(t){lastTab=t;lastScrollAt=0;prevGo(t);window.scrollTo(0,0);dedupe()};
dedupe();render();
})();
