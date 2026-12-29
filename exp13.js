(function(){
var E=(S.exp&&typeof S.exp==='object')?S.exp:null;
if(!E){E={};S.exp=E}
['p2','p3','p4','p5','p6','p7'].forEach(function(k){if(!E[k]||typeof E[k]!=='object'||Array.isArray(E[k]))E[k]={}});
if(typeof E.coins!=='number'||!isFinite(E.coins)||E.coins<0)E.coins=0;
if(typeof E.crystals!=='number'||!isFinite(E.crystals)||E.crystals<0)E.crystals=0;
['food','steel','fuel'].forEach(function(k){if(typeof S.res[k]!=='number'||!isFinite(S.res[k])||S.res[k]<0)S.res[k]=0});
['inf','armor','arty','drone'].forEach(function(k){if(typeof S.troops[k]!=='number'||!isFinite(S.troops[k])||S.troops[k]<0)S.troops[k]=0;S.troops[k]=Math.floor(S.troops[k])});
if(!S.last||S.last>Date.now())S.last=Date.now();
var P=E.p2;if(typeof P.wounded!=='number'||!isFinite(P.wounded)||P.wounded<0)P.wounded=0;P.wounded=Math.floor(P.wounded);
if(typeof checkB2==='function'&&!checkB2.__audit){var prevCheckB2=checkB2;checkB2=function(){var before=P.wounded;prevCheckB2();var delta=P.wounded-before;if(delta>0){var sub=Math.min(delta,S.troops.inf);S.troops.inf-=sub;P.wounded=before+sub;save()}};checkB2.__audit=1}
window.healAll=function(){var cap=20+((P.hosp||1)*10);var n=Math.min(P.wounded,cap,Math.floor(S.res.food/5));if(n<=0){toast(P.wounded<=0?'Hospital vazio: nenhum ferido.':'Sem suprimentos para curar (5 por soldado).');return}S.res.food-=n*5;P.wounded-=n;S.troops.inf+=n;save();toast(n+' soldados curados e de volta a Infantaria.');render()};
window.askHelp=function(){if(!E.joined){toast('Entre na alianca primeiro.');return}var today=new Date().toDateString();if(E.helpDay!==today){E.helpDay=today;E.helpCount=0}if((E.helpCount||0)>=3){toast('Ajuda da alianca: limite de 3 por dia atingido. Volte amanha!');return}E.helpCount=(E.helpCount||0)+1;gain({food:60,steel:40});E.coins+=5;save();toast('Aliados enviaram ajuda ('+E.helpCount+'/3 hoje): +60 suprimentos, +40 aco, +5 moedas.');render()};
if(typeof useItem==='function'&&!useItem.__audit){var prevUseItem=useItem;useItem=function(id){if(id==='acelerador'){var queue=S.upgrade||S.train||P.research;if(!queue){toast('Nenhuma fila ativa: acelerador NAO foi gasto.');return}}if(id==='kit'&&P.wounded<=0){toast('Nenhum ferido: kit medico NAO foi gasto.');return}prevUseItem(id)};useItem.__audit=1}
if(typeof startMarch==='function'&&!startMarch.__audit){var prevStartMarch=startMarch;startMarch=function(id){var today=new Date().toDateString();var t=(typeof TARGETS!=='undefined')?TARGETS.find(function(x){return x.id===id}):null;if(t&&t.type==='ally'){if(!E.allyVisit||typeof E.allyVisit!=='object')E.allyVisit={};if(E.allyVisit[id]===today){toast('Ja visitou esta base aliada hoje. Recompensa de exploracao renova amanha.');return}E.allyVisit[id]=today;save()}prevStartMarch(id)};startMarch.__audit=1}
if(typeof collectAllTasks==='function'&&!collectAllTasks.__audit){var prevCollect=collectAllTasks;collectAllTasks=function(){if(window.__collecting)return;window.__collecting=1;try{prevCollect()}finally{window.__collecting=0}};collectAllTasks.__audit=1}
window.addEventListener('beforeunload',function(){try{save()}catch(e){}});
document.addEventListener('visibilitychange',function(){if(document.hidden)try{save()}catch(e){}});
S.auditV=2;save();render();})();

(function(){function clean(o,d){if(!o||typeof o!=='object'||d>6)return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==='number'&&!isFinite(v))o[k]=0;else if(v&&typeof v==='object')clean(v,d+1)})}clean(S,0);save();render()})();

(function(){var E=S.exp;['donations','battleWins','hordeBest','chapter'].forEach(function(k){if(typeof E[k]!=='number'||!isFinite(E[k]))E[k]=(k==='chapter'?1:0)});save();render()})();
