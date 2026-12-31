(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
var CATS={landprep:'Land preparation',planting:'Planting',boundary:'Fencing & boundary',construction:'Construction',farm:'Around the farm',board:'Project board',borewell:'Borewell',camera:'Farm camera'};
function fmt(d){var p=d.split('-');return parseInt(p[2],10)+' '+MONTHS[+p[1]-1].slice(0,3)+' '+p[0]}
function cat(c){return CATS[c]||c}
var PH=window.PHOTOS||[], VD=window.VIDEOS||[];

/* nav */
var nav=$('#nav');
function navState(){nav.classList.toggle('solid',window.scrollY>60)}
addEventListener('scroll',navState,{passive:true});navState();

/* slide viewer */
(function(){
  var N=18,i=0,img=$('#slideImg'),cnt=$('#slideCount'),th=$('#slideThumbs');
  function src(k){return 'assets/slides/slide-'+String(k+1).padStart(2,'0')+'.jpg'}
  for(var k=0;k<N;k++){(function(k){
    var b=document.createElement('button');b.innerHTML='<img loading="lazy" alt="Slide '+(k+1)+'" src="'+src(k)+'">';
    b.onclick=function(){go(k)};th.appendChild(b);
  })(k)}
  function go(n){
    i=(n+N)%N;img.src=src(i);img.alt='Proposal slide '+(i+1);cnt.textContent=(i+1)+' / '+N;
    [].forEach.call(th.children,function(b,j){b.classList.toggle('on',j===i)});
    var on=th.children[i];th.scrollTo({left:on.offsetLeft-th.clientWidth/2+on.clientWidth/2,behavior:'smooth'});
  }
  $('#viewer .prev').onclick=function(){go(i-1)};
  $('#viewer .next').onclick=function(){go(i+1)};
  $('#viewer').addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
  var x0=null;img.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  img.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));x0=null});
  go(0);
})();

/* bars (species mix + project board counts) */
function bars(box,rows,max){
  rows.forEach(function(s){
    var d=document.createElement('div');d.className='bar';
    d.innerHTML='<div class="nm"><b>'+s[0]+'</b><i>'+s[1]+'</i></div><div class="track"><div class="fill" data-w="'+(s[2]/max*100)+'"></div></div><div class="q">'+s[2].toLocaleString('en-IN')+'<small>'+s[3]+'</small></div>';
    box.appendChild(d);
  });
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){[].forEach.call(box.querySelectorAll('.fill'),function(f){f.style.width=f.dataset.w+'%'});io.disconnect()}})},{threshold:.2});
  io.observe(box);
}
(function(){
  var S=[['Grafted tamarind','Tamarindus indica',17500,35],['Grafted lemon','Citrus limon',5000,10],['Grafted amla (Indian gooseberry)','Phyllanthus emblica',5000,10],['Jamun (Java plum)','Syzygium cumini',5000,10],['Custard apple','Annona squamosa',5000,10],['Wood apple','Limonia acidissima',5000,10],['Cashew','Anacardium occidentale',2500,5],['Karonda','Carissa carandas',2500,5],['Barbados cherry (acerola)','Malpighia emarginata',2500,5]];
  bars($('#speciesBars'),S.map(function(s){return [s[0],s[1],s[2],s[3]+'%']}),17500);
  /* counts printed on the project board photographed 28 Dec 2026 (total 2,880) */
  var B=[['Tamarind','Tamarindus indica',1015],['Custard apple','Annona squamosa',441],['Lemon tree','Citrus limon',435],['Wood apple','Limonia acidissima',370],['Barbados cherry','Malpighia emarginata',220],['Amla','Phyllanthus emblica',197],['Jamun','Syzygium cumini',96],['Karonda','Carissa carandas',64],['Cashew','Anacardium occidentale',42]];
  var T=B.reduce(function(a,b){return a+b[2]},0);
  bars($('#boardBars'),B.map(function(s){return [s[0],s[1],s[2],(s[2]/T*100).toFixed(1)+'%']}),1015);
  /* A link or card shows only when its address is filled in here. Add facebook once confirmed. */
  var PROFILE={youtube:'https://www.youtube.com/@b.m.nagabhushana4644',facebook:'',reddyArticle:'https://www.thenewsminute.com/karnataka/narayana-reddy-b-luru-farmer-who-earned-global-praise-organic-farming-passes-away-94996',reddyFoundation:'https://www.youtube.com/@narayanareddyfoundation'};
  Object.keys(PROFILE).forEach(function(k){
    var a=$('#link-'+k);if(!a||!PROFILE[k])return;
    a.href=PROFILE[k];a.hidden=false;
    var card=$('#card-'+k);if(card)card.hidden=false;
  });
})();

/* lightbox */
var lb=$('#lb'),lbBody=$('#lbBody'),lbCap=$('#lbCap'),lbList=[],lbI=0;
function lbShow(){
  var it=lbList[lbI];lbBody.innerHTML='';
  if(it.video){var v=document.createElement('video');v.src=it.src;v.poster=it.poster||'';v.controls=true;v.autoplay=true;v.playsInline=true;lbBody.appendChild(v)}
  else{var im=new Image();im.src=it.src;im.alt=it.cap||'';lbBody.appendChild(im)}
  lbCap.textContent=it.cap||'';
  var multi=lbList.length>1;$('.lb-prev').style.display=$('.lb-next').style.display=multi?'':'none';
}
function lbOpen(list,i){lbList=list;lbI=i;lb.hidden=false;document.body.style.overflow='hidden';lbShow()}
function lbClose(){lb.hidden=true;lbBody.innerHTML='';document.body.style.overflow=''}
function lbStep(d){lbI=(lbI+d+lbList.length)%lbList.length;lbShow()}
$('.lb-x').onclick=lbClose;$('.lb-prev').onclick=function(){lbStep(-1)};$('.lb-next').onclick=function(){lbStep(1)};
lb.addEventListener('click',function(e){if(e.target===lb||e.target===lbBody)lbClose()});
addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')lbStep(-1);if(e.key==='ArrowRight')lbStep(1)});
document.querySelectorAll('.zoom').forEach(function(b){b.onclick=function(){lbOpen([{src:b.dataset.src,cap:b.dataset.cap||'Planting layout plan · 6-acre Nagabhooshan land'}],0)}});

/* gallery */
(function(){
  var chips=$('#chips'),gal=$('#gallery'),cur='all';
  var order=['all','landprep','planting','boundary','construction','farm'];
  var names={all:'All photos',landprep:'Land preparation',planting:'Planting',boundary:'Fencing & boundary',construction:'Construction',farm:'Around the farm'};
  order.forEach(function(k){var b=document.createElement('button');b.textContent=names[k];b.dataset.k=k;b.onclick=function(){cur=k;render()};chips.appendChild(b)});
  function render(){
    [].forEach.call(chips.children,function(b){b.classList.toggle('on',b.dataset.k===cur)});
    gal.innerHTML='';
    var list=PH.filter(function(p){return cur==='all'||p.c===cur||(cur==='boundary'&&p.c==='borewell')});
    var groups={};list.forEach(function(p){var m=p.d.slice(0,7);(groups[m]=groups[m]||[]).push(p)});
    Object.keys(groups).sort().forEach(function(m){
      var items=groups[m],y=m.slice(0,4),mo=+m.slice(5);
      var sec=document.createElement('div');sec.className='gmonth';
      sec.innerHTML='<h3>'+MONTHS[mo-1]+' '+y+' <small>'+items.length+' photos</small></h3><div class="grid"></div>';
      var grid=sec.querySelector('.grid');
      items.forEach(function(p){
        var b=document.createElement('button');
        b.innerHTML='<img loading="lazy" width="'+p.w+'" height="'+p.h+'" alt="'+cat(p.c)+', '+fmt(p.d)+'" src="assets/thumb/'+p.n+'.jpg"><span>'+fmt(p.d)+'</span>';
        b.onclick=function(){var L=list.map(function(q){return {src:'assets/img/'+q.n+'.jpg',cap:cat(q.c)+' · '+fmt(q.d)}});lbOpen(L,list.indexOf(p))};
        grid.appendChild(b);
      });
      gal.appendChild(sec);
    });
  }
  render();
})();

/* videos */
(function(){
  var g=$('#vgrid'),list=VD.slice().sort(function(a,b){return a.n<b.n?-1:1});
  var L=list.map(function(v){return {video:1,src:'assets/video/'+v.n+'.mp4',poster:'assets/poster/'+v.n+'.jpg',cap:fmt(v.d)}});
  var last='';
  list.forEach(function(v,i){
    var m=v.d.slice(0,7);
    if(m!==last){last=m;var h=document.createElement('div');h.className='vmonth';h.textContent=MONTHS[+m.slice(5)-1]+' '+m.slice(0,4);g.appendChild(h)}
    var b=document.createElement('button');b.className='vcard';b.setAttribute('aria-label','Play video from '+fmt(v.d));
    var t=Math.floor(v.t/60)+':'+String(v.t%60).padStart(2,'0');
    b.innerHTML='<img loading="lazy" src="assets/poster/'+v.n+'.jpg" alt=""><span class="play"></span><span class="meta"><span>'+fmt(v.d)+'</span><span>'+t+'</span></span>';
    b.onclick=function(){lbOpen(L,i)};
    g.appendChild(b);
  });
})();

/* tunnel */
(function(){
  var stage=$('#stage'),scene=$('#scene'),sec=$('#tunnel');
  var items=PH.filter(function(p){return p.t}).sort(function(a,b){return a.n<b.n?-1:1});
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!items.length){
    sec.style.display='none';var fb=$('#tunFallback');fb.hidden=false;
    fb.innerHTML='<div class="wrap wide"><p class="kicker" style="color:#f5a623">Walk-through</p><h2 style="color:#fff">Through the farm, July to December</h2><div class="grid" style="margin-top:20px"></div></div>';
    items.forEach(function(p){var b=document.createElement('button');b.innerHTML='<img loading="lazy" src="assets/thumb/'+p.n+'.jpg" alt="">';fb.querySelector('.grid').appendChild(b)});
    return;
  }
  var cards=[],SP=520,H=300,N=items.length;
  function build(){
    scene.innerHTML='';cards=[];
    var vw=innerWidth,vh=innerHeight,small=vw<700;
    var Rx=small?vw*0.42:Math.min(vw*0.36,560),Ry=small?vh*0.28:Math.min(vh*0.30,300);
    var h=small?200:H;
    items.forEach(function(p,i){
      var a=i*2.399963; /* golden angle: even spread around the tunnel */
      var x=Math.cos(a)*Rx,y=Math.sin(a)*Ry,z=-i*SP;
      var w=Math.round(h*Math.min(Math.max(p.w/p.h,.6),1.8));
      var el=document.createElement('div');el.className='tcard';
      el.style.width=w+'px';el.style.height=h+'px';
      el.style.marginLeft=-w/2+'px';el.style.marginTop=-h/2+'px';
      var ry=-(x/Rx)*32,rx=(y/Ry)*18;
      el.dataset.t='translate3d('+x.toFixed(0)+'px,'+y.toFixed(0)+'px,'+z+'px) rotateY('+ry.toFixed(1)+'deg) rotateX('+rx.toFixed(1)+'deg)';
      el.style.transform=el.dataset.t;
      el.innerHTML='<img alt="'+cat(p.c)+', '+fmt(p.d)+'" src="assets/thumb/'+p.n+'.jpg" decoding="async">';
      scene.appendChild(el);cards.push({el:el,z:z,p:p,vis:true});
    });
  }
  var depth;
  function frame(){
    var r=sec.getBoundingClientRect(),total=sec.offsetHeight-innerHeight;
    var prog=Math.min(Math.max(-r.top/total,0),1);
    var cam=prog*((N-1)*SP+SP*0.6);
    scene.style.transform='translateZ('+cam.toFixed(1)+'px)';
    var best=null,bd=1e9;
    for(var i=0;i<cards.length;i++){
      var c=cards[i],d=c.z+cam; /* d<0 ahead of the viewer, >0 passed */
      var op;
      if(d>520)op=0;else if(d>180)op=(520-d)/340;else if(d<-3200)op=0;else if(d<-2000)op=(d+3200)/1200;else op=1;
      if(op<=0){if(c.vis){c.el.style.visibility='hidden';c.vis=false}}
      else{if(!c.vis){c.el.style.visibility='';c.vis=true}c.el.style.opacity=op.toFixed(2)}
      var dd=Math.abs(d+420);if(dd<bd){bd=dd;best=c}
    }
    if(best){$('#tunDate').textContent=fmt(best.p.d);$('#tunCat').textContent=cat(best.p.c)}
    $('#tunBar').style.width=(prog*100)+'%';
    tick=false;
  }
  var tick=false;
  function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',req,{passive:true});
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){build();req()},150)});
  build();frame();
})();
})();
