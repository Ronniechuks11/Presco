const PH='2349025698856';
const wa=t=>'https://wa.me/'+PH+(t?'?text='+encodeURIComponent(t):'');
document.querySelectorAll('.wal').forEach(a=>a.href=wa('Hello Presco Automotive, I would like to enquire about a car.'));
const $=id=>document.getElementById(id);
window.addEventListener('load',()=>setTimeout(()=>$('pre').classList.add('done'),1400));
let tk=0;
function onScroll(){const y=scrollY;$('hd').classList.toggle('s',y>60);
const h=document.documentElement.scrollHeight-innerHeight;$('bar').style.width=(h>0?y/h*100:0)+'%';
if(y<innerHeight*1.2){$('hw').style.transform='translateY('+(y*.28)+'px)';const hc=document.querySelector('.hc');hc.style.transform='translateY('+(y*.14)+'px)';hc.style.opacity=Math.max(0,1-y/(innerHeight*.75))}tk=0}
addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(onScroll)}},{passive:true});
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.lab,.st,.sd,.fl,.ei>div,.eq>div,.eq form,.strip,.ft .fi').forEach(e=>{e.classList.add('rv');rio.observe(e)});
$('mt').onclick=()=>{$('mt').classList.toggle('on');$('mm').classList.toggle('open');document.body.style.overflow=$('mm').classList.contains('open')?'hidden':''};
document.querySelectorAll('#mm a').forEach(a=>a.addEventListener('click',()=>{$('mt').classList.remove('on');$('mm').classList.remove('open');document.body.style.overflow=''}));
const byId=id=>cars.find(c=>c.id===id);
document.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{})});
$('hbg').style.backgroundImage='url('+byId('gle').images[0]+')';
$('evi').src=byId('is250').images[0];
const all=[].concat(...cars.map(c=>c.images.slice(0,2)));
$('tr').innerHTML=all.concat(all).map(s=>'<img src="'+s+'" alt="" loading="lazy">').join('');
cars.forEach(c=>{const o=document.createElement('option');o.value=c.name;o.textContent=c.name;$('sel').appendChild(o)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
function render(f){$('grid').innerHTML=cars.filter(c=>f==='all'||c.cat===f).map(c=>
'<article class="card" data-id="'+c.id+'"><div class="ci"><img src="'+c.images[0]+'" alt="'+c.name+'" loading="lazy"><span class="cn">'+c.images.length+' photos</span></div><div class="cb"><div class="ct">'+c.tag+'</div><h3 class="cm">'+c.name+'</h3><div class="cs">'+c.chips.map(x=>'<span>'+x+'</span>').join('')+'</div><div class="cf"><b>Price on request</b><i>View details →</i></div></div></article>').join('');
document.querySelectorAll('.card').forEach((e,i)=>{e.style.transitionDelay=((i%3)*90)+'ms';io.observe(e);e.onclick=()=>openCar(e.dataset.id)})}
render('all');
$('fl').onclick=e=>{const b=e.target.closest('.fb');if(!b)return;document.querySelectorAll('.fb').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(b.dataset.f)};
function openCar(id){const c=byId(id);
$('dc').innerHTML='<div class="gm"><img id="gi" src="'+c.images[0]+'" alt="'+c.name+'"></div><div class="th">'+c.images.map((s,i)=>'<img src="'+s+'" data-i="'+i+'" class="'+(i?'':'on')+'" alt="">').join('')+'</div><div class="db"><div class="ct">'+c.tag+'</div><h3>'+c.name+'</h3><p>'+c.desc+'</p><div class="sg">'+c.specs.map(s=>'<div><small>'+s[0]+'</small><span>'+s[1]+'</span></div>').join('')+'</div><ul class="ft2">'+c.feats.map(f=>'<li>'+f+'</li>').join('')+'</ul><div class="acts"><a class="btn bw" target="_blank" rel="noopener" href="'+wa('Hello Presco Automotive, I am interested in the '+c.name+'. Is it still available?')+'">Ask about this car</a><a class="btn bg" href="tel:+2349025698856">Call now</a></div></div>';
$('dc').querySelector('.th').onclick=e=>{const t=e.target.closest('img');if(!t)return;$('gi').src=c.images[t.dataset.i];$('dc').querySelectorAll('.th img').forEach(x=>x.classList.remove('on'));t.classList.add('on')};
$('ov').classList.add('open');document.body.style.overflow='hidden';$('ov').querySelector('.pn').scrollTop=0}
function closeCar(){$('ov').classList.remove('open');document.body.style.overflow=''}
$('x').onclick=closeCar;$('bd').onclick=closeCar;addEventListener('keydown',e=>e.key==='Escape'&&closeCar());
$('form').onsubmit=e=>{e.preventDefault();const f=e.target;const t='Hello Presco Automotive,\nName: '+f.n.value+(f.p.value?'\nPhone: '+f.p.value:'')+'\nInterest: '+(f.i.value||'General enquiry')+(f.m.value?'\nMessage: '+f.m.value:'');window.open(wa(t),'_blank')};
