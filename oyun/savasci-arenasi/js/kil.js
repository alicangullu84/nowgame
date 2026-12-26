/* KİL: Now Game oyunlarının ortak "parlak oyuncak" görünümü (Three.js r128 üstüne).
   Yuvarlak köşeli parçalar, stüdyo yansıması, yüz ifadeleri. Dosyasız, hepsi burada üretilir. */
window.KIL=function(T,renderer,opt){
  'use strict';
  opt=opt||{};
  var K={},lin=opt.linear!==false,cache={};
  K.c=function(h){var c=new T.Color(h);return lin?c.convertSRGBToLinear():c};
  /* yumuşak stüdyo ışığı: parlak oyuncak yansıması */
  K.env=function(up,down){
    var s=new T.Scene(),g=new T.SphereGeometry(10,32,16),p=g.attributes.position,col=[],a=K.c(up||0xbfd9ff),b=K.c(down||0x6a5a4a),c=new T.Color();
    for(var i=0;i<p.count;i++){c.copy(b).lerp(a,Math.max(0,Math.min(1,p.getY(i)/20+0.55)));col.push(c.r,c.g,c.b)}
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));
    s.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
    function lamp(x,y,z,w,h,k){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k*0.97),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)}
    lamp(3,7,4,4,2.6,4.5);lamp(-7,3,3,1.6,4,2.4);lamp(5,2,-7,3,1.6,1.8);
    var pm=new T.PMREMGenerator(renderer),t=pm.fromScene(s,0.035).texture;pm.dispose();return t;
  };
  K.all=[];
  K.mat=function(h,o){o=o||{};var m=new T.MeshStandardMaterial(Object.assign({color:h&&h.isColor?h:K.c(h),roughness:0.36,metalness:0,envMapIntensity:0.5},o));if(opt.track){m.userData.e=m.envMapIntensity;K.all.push(m)}return m};
  K.envLevel=function(k){for(var i=0;i<K.all.length;i++)K.all[i].envMapIntensity=K.all[i].userData.e*k};
  K.glow=function(h,o){return new T.MeshBasicMaterial(Object.assign({color:K.c(h)},o||{}))};
  /* yuvarlak köşeli kutu */
  K.rb=function(w,h,d,r,seg){
    seg=seg||3;r=Math.min(r===undefined?0.2:r,w/2,h/2,d/2);
    var key=[w,h,d,r,seg].map(function(v){return +v.toFixed(3)}).join();
    if(cache[key])return cache[key];
    var g=K.rbNew(w,h,d,r,seg);g.userData.shared=true;return (cache[key]=g);
  };
  K.rbNew=function(w,h,d,r,seg){
    seg=seg||3;r=Math.min(r,w/2,h/2,d/2);
    var n=seg*2+1,g=new T.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,q=g.attributes.normal,v=new T.Vector3();
    for(var i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i);var sx=v.x<0?-1:1,sy=v.y<0?-1:1,sz=v.z<0?-1:1;
      /* orta hatta kalan köşeler düz yüzeye otursun */
      if(Math.abs(v.x)<0.51/n)v.x=0;if(Math.abs(v.y)<0.51/n)v.y=0;if(Math.abs(v.z)<0.51/n)v.z=0;
      v.normalize();q.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,sx*(w/2-r)+v.x*r,sy*(h/2-r)+v.y*r,sz*(d/2-r)+v.z*r);
    }
    return g;
  };
  var SP=new T.SphereGeometry(1,24,18);SP.userData.shared=true;K.SPH=SP;
  K.add=function(par,geo,mat,x,y,z,shadow){var m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=shadow!==false;m.receiveShadow=shadow!==false;par.add(m);return m};
  K.box=function(par,mat,w,h,d,x,y,z,r,shadow){return K.add(par,K.rb(w,h,d,r),mat,x,y,z,shadow)};
  K.ball=function(par,mat,rx,ry,rz,x,y,z,shadow){var m=K.add(par,SP,mat,x,y,z,shadow);m.scale.set(rx,ry,rz);return m};
  K.cap=function(par,mat,r,len,x,y,z,shadow){ /* uçları yuvarlak çubuk, +y yönünde */
    var k='c'+r+','+len,g=cache[k];
    if(!g){var pt=[],i;for(i=0;i<=6;i++){var a=-Math.PI/2+i/6*Math.PI/2;pt.push(new T.Vector2(Math.max(1e-4,Math.cos(a)*r),Math.sin(a)*r))}
      for(i=0;i<=6;i++){a=i/6*Math.PI/2;pt.push(new T.Vector2(Math.max(1e-4,Math.cos(a)*r),len+Math.sin(a)*r))}
      g=cache[k]=new T.LatheGeometry(pt,14);g.userData.shared=true}
    return K.add(par,g,mat,x,y,z,shadow);
  };
  /* yüz: iri gözler, kaş ve ağız. mood: mutlu, saskin, endise */
  var Mw=K.mat(0xffffff,{roughness:0.18}),Mb=K.mat(0x171522,{roughness:0.12}),Mg=K.glow(0xffffff),Mm=K.mat(0x5a2320,{roughness:0.6}),Mt=K.mat(0xff7a5c,{roughness:0.5});
  K.face=function(par,o){ /* yüz +z yönüne bakar */
    var g=new T.Group(),s=o.size||1,e=[],br=[],F={g:g,mood:'mutlu',t:Math.random()*4,look:new T.Vector2()};
    g.position.set(o.x||0,o.y||0,o.z||0);par.add(g);
    for(var i=-1;i<=1;i+=2){
      var q=new T.Group();q.position.set(i*0.36*s,0.16*s,0);g.add(q);
      K.ball(q,Mw,0.27*s,0.31*s,0.12*s,0,0,0,false);
      var pu=new T.Group();q.add(pu);
      K.ball(pu,Mb,0.17*s,0.2*s,0.07*s,-i*0.04*s,-0.01*s,0.075*s,false);
      K.ball(pu,Mg,0.055*s,0.065*s,0.03*s,-i*0.04*s+0.06*s,0.08*s,0.135*s,false);
      e.push({q:q,p:pu});
      var b=K.box(g,o.brow||Mb,0.3*s,0.075*s,0.07*s,i*0.37*s,0.58*s,0.03*s,0.035*s,false);br.push({m:b,s:i});
    }
    var sm=new T.Mesh(cache['m'+s]||(cache['m'+s]=new T.TorusGeometry(0.2*s,0.045*s,8,20,Math.PI)),Mm);sm.rotation.z=Math.PI;sm.position.set(0,-0.2*s,0.03*s);g.add(sm);
    var op=new T.Group();op.position.set(0,-0.3*s,0.02*s);g.add(op);
    K.ball(op,Mm,0.17*s,0.2*s,0.06*s,0,0,0,false);K.ball(op,Mt,0.1*s,0.08*s,0.04*s,0,-0.09*s,0.04*s,false);
    F.set=function(m){F.mood=m};
    F.update=function(dt){
      F.t+=dt;var bl=(F.t%3.4)<0.13?0.1:1,sh=F.mood==='saskin',wo=F.mood==='endise',k=Math.min(1,dt*12);
      for(var j=0;j<2;j++){
        var ty=bl*(sh?1.16:1);e[j].q.scale.y+=(ty-e[j].q.scale.y)*Math.min(1,dt*30);
        var ps=sh?0.78:1;e[j].p.scale.x+=(ps-e[j].p.scale.x)*k;e[j].p.scale.y=e[j].p.scale.x;
        e[j].p.position.x+=(F.look.x*0.08*s-e[j].p.position.x)*k;e[j].p.position.y+=(F.look.y*0.08*s-e[j].p.position.y)*k;
        var B=br[j];B.m.position.y+=((sh?0.68:wo?0.6:0.56)*s-B.m.position.y)*k;B.m.rotation.z+=((wo||sh?-B.s*0.38:B.s*-0.1)-B.m.rotation.z)*k;
      }
      sm.visible=!sh;op.visible=sh;sm.rotation.z=wo?0:Math.PI;sm.position.y=(wo?-0.38:-0.2)*s;
    };
    F.update(1);return F;
  };
  /* dört köşeli parıltı ve yumuşak nokta */
  K.starTex=function(){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d');x.fillStyle='#fff';x.beginPath();x.moveTo(32,1);x.quadraticCurveTo(35,29,63,32);x.quadraticCurveTo(35,35,32,63);x.quadraticCurveTo(29,35,1,32);x.quadraticCurveTo(29,29,32,1);x.fill();return new T.CanvasTexture(c)};
  K.puff=function(par,mat,s){var g=new T.Group();[[0,0,0,1],[1.05,-0.15,0.1,0.72],[-1.1,-0.2,0,0.68],[0.45,0.4,-0.1,0.72],[-0.5,0.32,0.15,0.62],[1.8,-0.35,0,0.42],[-1.8,-0.38,0,0.4]].forEach(function(q){K.ball(g,mat,q[3],q[3]*0.82,q[3]*0.8,q[0],q[1],q[2],false)});g.scale.setScalar(s||1);par.add(g);return g};
  return K;
};
