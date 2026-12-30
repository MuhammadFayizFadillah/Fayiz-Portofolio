/* hero.js
   Efek blob lime yang mengikuti kursor di bagian hero. */

(function(){
  var hero=document.getElementById('hero'),base=document.getElementById('base'),rev=document.getElementById('reveal');
  rev.innerHTML=base.innerHTML;
  var photo=rev.querySelector('.photo'); if(photo) photo.style.filter='none';
  var N=6,pts=[],tx=0,ty=0,idle=true,t=0;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(var i=0;i<N;i++) pts.push({x:hero.clientWidth*.5,y:hero.clientHeight*.55});
  function pos(e){var r=hero.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;idle=false}
  hero.addEventListener('pointermove',pos);
  hero.addEventListener('pointerdown',pos);
  hero.addEventListener('pointerleave',function(){idle=true});
  function tick(){
    var w=hero.clientWidth,h=hero.clientHeight;
    if(idle){t+=.012;tx=w*(.5+.3*Math.sin(t));ty=h*(.58+.18*Math.cos(t*1.3))}
    var px=tx,py=ty;
    for(var i=0;i<N;i++){
      var p=pts[i],k=reduce?1:.3-i*.035;
      p.x+=(px-p.x)*k;p.y+=(py-p.y)*k;px=p.x;py=p.y;
      rev.style.setProperty('--x'+i,p.x+'px');rev.style.setProperty('--y'+i,p.y+'px');
    }
    if(!reduce) requestAnimationFrame(tick);
  }
  tick();
})();
