(function(){
"use strict";
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}

var panels=$$('.panel'), total=panels.length, cur=0, busy=false;
var dotsBox=$('#dots'), pgCur=$('#pgCur'), pgTot=$('#pgTot'), hint=$('#hint');

panels[0].classList.add('active');

panels.forEach(function(p,i){
  var d=document.createElement('button');
  d.className='dot';
  d.setAttribute('data-title',p.getAttribute('data-title')||('Section '+(i+1)));
  d.setAttribute('aria-label','Go to '+(p.getAttribute('data-title')||('section '+(i+1))));
  d.addEventListener('click',function(){goTo(i)});
  dotsBox.appendChild(d);
});
var dots=$$('.dot',dotsBox);
pgTot.textContent=('0'+total).slice(-2);

function render(){
  panels.forEach(function(p,i){p.classList.toggle('active',i===cur)});
  dots.forEach(function(d,i){d.classList.toggle('on',i===cur)});
  pgCur.textContent=('0'+(cur+1)).slice(-2);
}

function goTo(n,dir){
  n=Math.max(0,Math.min(total-1,n));
  if(busy||n===cur)return;
  dir=(typeof dir==='number')?dir:(n>cur?1:-1);
  var old=panels[cur];
  old.classList.remove('active');
  old.classList.add(dir>0?'exit-up':'exit-down');
  setTimeout(function(){old.classList.remove('exit-up','exit-down')},900);
  cur=n;
  panels[cur].classList.add('active');
  render();
  busy=true;
  setTimeout(function(){busy=false},900);
  hint.classList.add('hide');
  if(panels[cur].id==='p-about')runCounters();
}
render();

var lastWheel=0;
window.addEventListener('wheel',function(e){
  var now=Date.now();
  if(now-lastWheel<1000)return;
  if(Math.abs(e.deltaY)<12)return;
  lastWheel=now;
  goTo(cur+(e.deltaY>0?1:-1),e.deltaY>0?1:-1);
},{passive:true});

var tY=null;
window.addEventListener('touchstart',function(e){tY=e.touches[0].clientY},{passive:true});
window.addEventListener('touchend',function(e){
  if(tY===null)return;
  var dy=tY-e.changedTouches[0].clientY;
  tY=null;
  if(Math.abs(dy)<50)return;
  goTo(cur+(dy>0?1:-1),dy>0?1:-1);
},{passive:true});

window.addEventListener('keydown',function(e){
  var k=e.key;
  if(k==='ArrowDown'||k==='PageDown'||k===' '){e.preventDefault();goTo(cur+1,1)}
  else if(k==='ArrowUp'||k==='PageUp'){e.preventDefault();goTo(cur-1,-1)}
  else if(k==='Home'){goTo(0)}
  else if(k==='End'){goTo(total-1)}
});

$('#arrUp').addEventListener('click',function(){goTo(cur-1,-1)});
$('#arrDn').addEventListener('click',function(){goTo(cur+1,1)});

$$('[data-go]').forEach(function(a){
  a.addEventListener('click',function(e){
    e.preventDefault();
    goTo(parseInt(a.getAttribute('data-go'),10));
  });
});

var counted=false;
function runCounters(){
  if(counted)return;counted=true;
  $$('.num[data-count]').forEach(function(el){
    var target=parseInt(el.getAttribute('data-count'),10),start=null,dur=1400;
    function tick(t){
      if(!start)start=t;
      var p=Math.min((t-start)/dur,1);
      var eased=1-Math.pow(1-p,3);
      el.textContent=Math.round(target*eased)+(p===1?'+':'');
      if(p<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

var words=['ERPNext Consultant','Software Developer','Data Analyst','SQL Report Builder','Automation Engineer'];
var typerEl=$('#typerText'),wi=0,ci=0,del=false;
function type(){
  var word=words[wi];
  typerEl.textContent=word.slice(0,ci);
  var wait=del?45:95;
  if(!del&&ci===word.length){wait=1600;del=true}
  else if(del&&ci===0){del=false;wi=(wi+1)%words.length;wait=350}
  else{ci+=del?-1:1}
  setTimeout(type,wait);
}
setTimeout(type,3000);

var skills=['ERPNext','Frappe','Python','JavaScript','SQL Server','Oracle','MariaDB','ASP.NET MVC','Power BI','Flutter','Google Sheets','Automation','REST APIs','VAT Accounting','Dashboards'];
var mq=$('#mqTrack'),mhtml='';
for(var r=0;r<2;r++){skills.forEach(function(s){mhtml+='<span>'+s+'</span>'})}
mq.innerHTML=mhtml;

var pf=$('#ptField');
if(pf){
  for(var i=0;i<26;i++){
    var sp=document.createElement('span');
    sp.className='pt';
    var sz=(Math.random()*3+2).toFixed(1);
    sp.style.cssText='left:'+(Math.random()*100).toFixed(1)+'%;top:'+(Math.random()*100).toFixed(1)+'%;width:'+sz+'px;height:'+sz+'px;--d:'+(Math.random()*5+3).toFixed(1)+'s;--dl:'+(Math.random()*4).toFixed(1)+'s';
    pf.appendChild(sp);
  }
}

var triColors=['rgba(124,92,255,.5)','rgba(34,211,238,.5)','rgba(255,92,168,.45)','rgba(255,255,255,.14)'];
['g1','g2','g3','f1','f2'].forEach(function(id){
  var g=document.getElementById(id);
  if(!g)return;
  for(var j=0;j<6;j++){
    var t=document.createElement('span');
    t.className='tri';
    var ts=(Math.random()*26+10).toFixed(0);
    t.style.cssText='left:'+(Math.random()*80).toFixed(1)+'%;top:'+(Math.random()*80).toFixed(1)+'%;width:'+ts+'px;height:'+ts+'px;background:'+triColors[Math.floor(Math.random()*triColors.length)]+';--r:'+(Math.random()*360).toFixed(0)+'deg;--d:'+(Math.random()*3+2).toFixed(1)+'s;--dl:'+(Math.random()*2).toFixed(1)+'s';
    g.appendChild(t);
  }
});

if(window.matchMedia('(pointer:fine)').matches){
  var cd=$('.cursor-dot'),cr=$('.cursor-ring'),mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
  var heroInner=$('#heroInner');
  window.addEventListener('mousemove',function(e){
    mx=e.clientX;my=e.clientY;
    cd.style.left=mx+'px';cd.style.top=my+'px';
    if(heroInner&&cur===0){
      heroInner.style.transform='translate('+((mx/innerWidth-.5)*14)+'px,'+((my/innerHeight-.5)*10)+'px)';
    }
  },{passive:true});
  (function loop(){
    rx+=(mx-rx)*.16;ry+=(my-ry)*.16;
    cr.style.left=rx+'px';cr.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();
  $$('a,button,.dot,.svc,.work,.tag,.stat,.quote,.step,.clink').forEach(function(el){
    el.addEventListener('mouseenter',function(){document.body.classList.add('hovering')});
    el.addEventListener('mouseleave',function(){document.body.classList.remove('hovering')});
  });
}

$$('.svc').forEach(function(card){
  card.addEventListener('mousemove',function(e){
    var rc=card.getBoundingClientRect();
    card.style.setProperty('--mx',(e.clientX-rc.left)+'px');
    card.style.setProperty('--my',(e.clientY-rc.top)+'px');
  });
});

})();
