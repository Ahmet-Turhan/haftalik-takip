// 3D maskotlar: hepsi kodla modellenir, three.js r128 ister. PET3.stage(canvas) sahneyi, PET3.make(id,look) maskotu kurar.
(function(){
  var T=window.THREE; if(!T)return;
  var V=function(x,y,z){return new T.Vector3(x,y,z);}, PI=Math.PI;
  function mat(c,o){o=o||{};var m=new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:o.r==null?.48:o.r,metalness:o.m||0,envMapIntensity:o.e==null?.75:o.e});
    if(o.glow){m.emissive=new T.Color(o.glow).convertSRGBToLinear();m.emissiveIntensity=o.gi||1;} if(o.op!=null){m.transparent=true;m.opacity=o.op;m.depthWrite=false;} if(o.side)m.side=T.DoubleSide; if(o.vc)m.vertexColors=true; if(CUR&&c===CUR)m.userData.main=1; return m;}
  var CUR=null, TIME={value:0};
  function M(g,m,p,s,r){var x=new T.Mesh(g,typeof m==="string"?mat(m):m); if(p)x.position.set(p[0],p[1],p[2]); if(s)(s.length?x.scale.set(s[0],s[1],s[2]):x.scale.setScalar(s)); if(r)x.rotation.set(r[0],r[1],r[2]); x.castShadow=!(x.material.transparent);x.receiveShadow=true; return x;}
  var G={
    sph:function(r,a){return new T.SphereGeometry(r||1,a||40,a?a*.7|0:30);},
    cyl:function(a,b,h,n){return new T.CylinderGeometry(a,b,h,n||36);}, cone:function(r,h,n){return new T.ConeGeometry(r,h,n||24);},
    tor:function(R,r,arc,n){return new T.TorusGeometry(R,r,20,n||56,arc||PI*2);},
    lathe:function(p,n){return new T.LatheGeometry(p.map(function(q){return new T.Vector2(q[0],q[1]);}),n||48);},
    curve:function(p){return new T.SplineCurve(p.map(function(q){return new T.Vector2(q[0],q[1]);})).getPoints(48).map(function(v){return [Math.max(0,v.x),v.y];});},
    cap:function(r,h){var p=[],i;for(i=0;i<=10;i++){var a=-PI/2+i/10*PI/2;p.push([Math.cos(a)*r,Math.sin(a)*r-h/2]);}for(i=0;i<=10;i++){var b=i/10*PI/2;p.push([Math.cos(b)*r,Math.sin(b)*r+h/2]);}return G.lathe(p,24);},
    rbox:function(w,h,d,r){var s=new T.Shape(),x=-w/2+r,y=-h/2+r,W=w-2*r,H=h-2*r,b=Math.min(r,.12,d*.45);
      s.moveTo(x,y-r+b);s.lineTo(x+W,y-r+b);s.absarc(x+W,y,r-b,-PI/2,0);s.lineTo(x+W+r-b,y+H);s.absarc(x+W,y+H,r-b,0,PI/2);s.lineTo(x,y+H+r-b);s.absarc(x,y+H,r-b,PI/2,PI);s.lineTo(x-r+b,y);s.absarc(x,y,r-b,PI,PI*1.5);
      var g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:6,curveSegments:14});g.translate(0,0,-(d-2*b)/2);return g;},
    shape:function(f,d,b){var s=new T.Shape();f(s);var g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b||.04,bevelSize:b||.04,bevelSegments:5,curveSegments:20});g.translate(0,0,-d/2);return g;},
    tube:function(p,r){return new T.TubeGeometry(new T.CatmullRomCurve3(p.map(function(q){return V(q[0],q[1],q[2]);})),32,r,12);}
  };
  function grp(p,kids){var g=new T.Group(); if(p)g.position.set(p[0],p[1],p[2]); (kids||[]).forEach(function(k){g.add(k);}); return g;}
  var INK=mat("#1C1D2B",{r:.18,e:1.1}), WHT=mat("#ffffff",{r:.3}), BLUSH="#FF8FA3";

  // yüz: gözler (kırpma, mutlu kavis, bakış), yanak, gülüş. s ölçek, dx göz aralığı, tilt yüzey eğimi
  function face(p,o){
    var g=grp(p), L=[], s=o.s||1, dx=o.dx||.3;
    [-1,1].forEach(function(k){
      var e=grp([k*dx,0,0]), open=grp(), ball=M(G.sph(1,28),o.eye||INK,null,[.105*s,.135*s,.06*s]);
      open.add(ball); if(o.iris){ball.material=mat(o.iris[k<0?0:1],{r:.15,e:1.2});open.add(M(G.sph(1,20),INK,[0,0,.022*s],[.058*s,.098*s,.048*s]));} if(o.ring)open.add(M(G.sph(1,20),mat(o.ring,{r:.5}),[0,0,-.02*s],[.125*s,.155*s,.05*s])); if(!o.glow){open.add(M(G.sph(1,12),WHT,[.035*s,.05*s,.052*s],.036*s));open.add(M(G.sph(1,10),WHT,[-.035*s,-.045*s,.052*s],.017*s));}
      var hap=M(G.tor(.1*s,.028*s,PI,24),o.eye||INK,[0,-.03*s,.02*s]); hap.visible=false;
      var cls=M(G.tor(.095*s,.024*s,PI*.8,24),o.eye||INK,[0,.05*s,.025*s],null,[0,0,PI*1.1]); cls.visible=false; e.add(cls);
      e.add(open);e.add(hap);e.rotation.y=k*(o.turn||.18);g.add(e);L.push({o:open,h:hap,c:cls});
      if(o.cheek!==0)g.add(M(G.sph(1,18),mat(o.cheek||BLUSH,{r:.8}),[k*(dx+.17*s),-.15*s,-.03*s-(o.cz||0)],[.09*s,.055*s,.035*s],[0,k*(o.turn||.18)*2,0]));
    });
    var mo=M(G.tor(.085*s,.022*s,PI,20),o.mouth||INK,[0,-.1*s+(o.my||0),.03*s+(o.mz||0)],null,[0,0,PI]); g.add(mo);
    var big=M(G.sph(1,20),o.glow?o.mouth:mat("#7A1F35",{r:.6}),[0,-.13*s+(o.my||0),.015*s+(o.mz||0)],[.095*s,.08*s,.04*s]); big.visible=false; g.add(big);
    var tn=null; if(!o.glow){tn=M(G.sph(1,16),mat("#FF7C93",{r:.5}),[0,-.35,.35],[.62,.5,.7]);big.add(tn);}
    var bk=null,bs; return {g:g,beak:function(x){bk=x;bs=x.scale.clone();},set:function(b,happy,lx,ly,mt){L.forEach(function(q){var sh=!happy&&b<.3;q.h.visible=happy;q.c.visible=sh;q.o.visible=!happy&&!sh;q.o.position.set(lx*.035*s,ly*.03*s,0);});var v=mt>0?mt:happy?1:0;big.visible=v>.06;mo.visible=!big.visible;if(o.beak){big.visible=mo.visible=false;if(bk)bk.scale.set(bs.x*(1+v*.12),bs.y,bs.z*(1+v*.75));} big.scale.set(.095*s*(1-(mt>0?mt*.18:0)),.08*s*Math.max(.18,v)*(mt>0?1.15:1),.04*s);}};
  }
  function limb(col,r,h,p,rot){return M(G.cap(r,h),col,p,null,rot);}
  function feet(col,dx,s,z){return [-1,1].map(function(k){return M(G.sph(1,24),col,[k*dx,.1*s,z||.12],[.19*s,.12*s,.26*s]);});}
  function leafG(){return G.shape(function(s){s.moveTo(0,0);s.bezierCurveTo(.42,.12,.5,.62,0,1);s.bezierCurveTo(-.5,.62,-.42,.12,0,0);},.05,.05);}
  function star5(R,r){return function(s){for(var i=0;i<10;i++){var a=PI/2+i*PI/5,q=i%2?r:R;s[i?"lineTo":"moveTo"](Math.cos(a)*q,Math.sin(a)*q);}s.closePath();};}
  function heart(s){s.moveTo(0,-.55);s.bezierCurveTo(-.9,.05,-.62,.68,-.25,.6);s.bezierCurveTo(-.1,.57,0,.42,0,.36);s.bezierCurveTo(0,.42,.1,.57,.25,.6);s.bezierCurveTo(.62,.68,.9,.05,0,-.55);}

  /* ---------- maskotlar ---------- */
  // her tarif: ad, fiyat, renk seçenekleri [ana, ikinci], build(c1,c2) -> {root, face, hat:[y,z,ölçek], eye:[y,z,dx,ölçek], neck:[y,z,yarıçap], tick(t,h)}
  var P={};
  P.cloud={n:["Pamuk","Puff"],k:["Bulut","Cloud"],price:0,col:[["#FFFFFF","#7CC7FF"],["#FFD9E6","#FF7FA8"],["#D9D4FF","#8F7BFF"],["#5B6684","#FFD34D"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.85,e:.72}),bd=grp([0,1,0]); r.add(bd);
      [[0,0,0,.66],[-.56,-.12,0,.46],[.56,-.12,0,.46],[-.3,.36,-.06,.45],[.28,.42,-.04,.5],[-.86,-.26,0,.27],[.86,-.26,0,.27],[0,-.2,.12,.56]].forEach(function(q){bd.add(M(G.sph(q[3],36),m,[q[0],q[1],q[2]],[1,.95,.9]));});
      var f=face([0,-.02,.67],{dx:.25}); bd.add(f.g);
      var dr=[-.42,0,.42].map(function(x,i){var d=M(G.lathe(G.curve([[0,.2],[.03,.13],[.1,-.02],[.075,-.1],[0,-.13]]),20),mat(b,{r:.2,e:1.2}),[x,.3,.05]);r.add(d);d.userData.p=i/3;return d;});
      return {root:r,body:bd,face:f,hat:[1.86,-.02,.78],eye:[1,.72,.25,1],neck:[.5,.58,.5],tick:function(t){bd.position.y=1+Math.sin(t*1.7)*.07;dr.forEach(function(d){var q=(t*.55+d.userData.p)%1;d.position.y=.42-q*.42;d.scale.setScalar(q<.15?q/.15:1-Math.max(0,q-.8)*5);});}};
    }};
  P.sprout={n:["Filiz","Sprig"],k:["Saksı filizi","Potted sprout"],price:120,col:[["#E8764B","#46B35A"],["#F7F2EA","#2FA36B"],["#3E8FD0","#8BCF3F"],["#FFC24A","#3CA66A"]],
    build:function(a,b){
      var r=grp(),pm=mat(a,{r:.62}),gm=mat(b,{r:.45}),bd=grp(); r.add(bd);
      bd.add(M(G.lathe(G.curve([[0,.08],[.42,.08],[.5,.14],[.6,.5],[.7,.94],[.7,1]]).concat([[.6,1],[.58,.92],[0,.92]])),pm));
      bd.add(M(G.lathe([[.6,.92],[.76,.92],[.79,.96],[.79,1.1],[.76,1.15],[.66,1.15],[.62,1.1],[.6,1]]),pm)); bd.add(M(G.sph(1),mat("#5A3A2C",{r:.95}),[0,1.05,0],[.62,.1,.62]));
      feet(pm,.27,.95,.3).forEach(function(x){r.add(x);});
      var f=face([0,.58,.63],{dx:.22,s:.95,turn:.25}); bd.add(f.g);
      var st=grp([0,1.08,0]); bd.add(st); st.add(M(G.tube([[0,0,0],[.03,.25,0],[-.02,.5,0],[0,.66,0]],.055),gm));
      var lf=[[-1,.9,.62],[1,1.05,.72]].map(function(q){var p=grp([0,.62,0]),l=M(leafG(),gm,[0,0,0],[q[2],q[2]*1.05,.9]);l.rotation.z=-q[0]*1.0;l.rotation.x=.25;p.add(l);st.add(p);return p;});
      var bud=M(G.sph(.12),gm,[0,.7,0],[1,1.3,1]); st.add(bud);
      var fl=grp([0,.82,0]); for(var i=0;i<6;i++){var A=i*PI/3;fl.add(M(G.sph(.15,18),mat("#FF7FB0"),[Math.cos(A)*.18,Math.sin(A)*.18,0],[1,1,.45]));} fl.add(M(G.sph(.12),mat("#FFD34D"),[0,0,.05])); fl.scale.setScalar(.001); st.add(fl); var g=0;
      return {root:r,body:bd,face:f,hat:[1.2,.12,.62],hx:.4,eye:[.58,.66,.22,.95],neck:[.3,.56,.52],tick:function(t,h){st.rotation.z=Math.sin(t*1.5)*.09;lf[0].rotation.z=Math.sin(t*1.9)*.1;lf[1].rotation.z=Math.sin(t*1.9+1)*.1;g+=((h>.1?1:0)-g)*.12;fl.scale.setScalar(Math.max(.001,g*.95));fl.rotation.z=t*.6;}};
    }};
  P.simit={n:["Susam","Sesame"],k:["Simit","Simit"],price:250,col:[["#D98A3D","#7A4322"],["#8A4B2A","#4A2614"],["#F2B45E","#A5622C"],["#FF9EC0","#A84B77"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,1.12,0]),lm=mat(b,{r:.5}); r.add(bd);
      var R=.6,q=.34; bd.add(M(G.tor(R,q,0,72),mat(a,{r:.42}),null,[1,1,.95]));
      var g=G.sph(1,8),N=150,im=new T.InstancedMesh(g,mat("#FFE9BF",{r:.6}),N),o=new T.Object3D(),sd=7,rn=function(){sd=(sd*16807)%2147483647;return sd/2147483647;},n=0;
      while(n<N){var u=rn()*PI*2,v=rn()*PI*2; if(Math.sin(v)<-.75)continue; var cx=Math.cos(u),sy=Math.sin(u),k=(R+q*Math.cos(v)); if(sy>.35&&Math.sin(v)>.35&&Math.abs(cx)<.75)continue;
        o.position.set(cx*k,sy*k,q*.95*Math.sin(v)); var nn=V(cx*Math.cos(v),sy*Math.cos(v),Math.sin(v)); o.lookAt(o.position.clone().add(nn)); o.rotateZ(rn()*PI); o.scale.set(.026,.045,.016); o.updateMatrix(); im.setMatrixAt(n++,o.matrix);} im.castShadow=true; bd.add(im);
      var f=face([0,.64,.33],{dx:.24,s:.92,turn:.1,my:-.02}); bd.add(f.g);
      r.add(limb(lm,.075,.2,[-.3,.2,0])); r.add(limb(lm,.075,.2,[.3,.2,0])); feet(lm,.3,.85,.08).forEach(function(x){r.add(x);});
      var ar=[-1,1].map(function(k){var p=grp([k*.88,-.05,0]);p.add(limb(lm,.07,.32,[k*.1,-.16,0],[0,0,k*.5]));p.add(M(G.sph(.115),lm,[k*.2,-.36,0]));bd.add(p);return p;});
      return {root:r,body:bd,face:f,hat:[2.02,0,.62],eye:[1.76,.4,.24,.95],neck:[.5,.36,.5],tick:function(t,h){bd.rotation.z=Math.sin(t*1.4)*.07;ar[0].rotation.z=-Math.sin(t*2)*.18-h*2;ar[1].rotation.z=Math.sin(t*2)*.18+h*2;}};
    }};
  P.tea={n:["Demli","Brew"],k:["İnce belli çay","Tulip tea glass"],price:400,col:[["#B3240F","#F4C04A"],["#7FB93B","#FFFFFF"],["#8A4A2B","#E7B15A"],["#D8407F","#FFD34D"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,.2,0]),gd=mat(b,{r:.25,m:.35,e:1.2}); r.add(bd);
      r.add(M(G.lathe(G.curve([[0,.02],[.5,.03],[.85,.12],[1,.2]]).concat([[.97,.24],[.8,.17],[.45,.1],[0,.1]])),mat("#FFFFFF",{r:.25}))); r.add(M(G.tor(.985,.025,0,72),gd,[0,.215,0],null,[PI/2,0,0]));
      var pr=[[0,0],[.42,0],[.5,.1],[.52,.3],[.46,.6],[.43,.82],[.5,1.12],[.6,1.42]], out=G.curve(pr);
      var tea=out.filter(function(p){return p[1]>.07&&p[1]<1.18;}).map(function(p){return [p[0]*.9,p[1]];}); tea=[[0,.08]].concat(tea,[[0,1.17]]);
      bd.add(M(G.lathe(tea),mat(a,{r:.2,e:.6})));
      var gl=M(G.lathe(out),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.24,roughness:.05,metalness:0,clearcoat:1,side:T.DoubleSide,depthWrite:false,envMapIntensity:1.6})); gl.castShadow=false; gl.renderOrder=3; bd.add(gl);
      bd.add(M(G.tor(.6,.022,0,64),gd,[0,1.42,0],null,[PI/2,0,0])); bd.add(M(G.cyl(.47,.44,.07),mat("#FFFFFF",{r:.15,op:.7}),[0,.02,0]));
      var f=face([0,.42,.54],{dx:.2,s:.95,turn:.25,eye:mat("#2A0F0A",{r:.2}),cheek:"#FF9C7A"}); bd.add(f.g);
      var hd=[-1,1].map(function(k){var h=grp([k*.52,.42,.05]);h.add(limb(gd,.05,.2,[k*.1,-.06,0],[0,0,k*.9]));h.add(M(G.sph(.1),gd,[k*.22,-.12,.02]));bd.add(h);return h;});
      r.add(M(G.rbox(.24,.24,.24,.05),mat("#FFFFFF",{r:.7}),[.72,.31,.32],null,[0,.5,0]));
      var sm=[0,1,2].map(function(i){var s=M(G.sph(.16,16),mat("#FFFFFF",{r:1,op:.5}),[0,1.6,0]);s.renderOrder=4;bd.add(s);return s;});
      return {root:r,body:bd,face:f,hat:[1.64,0,.7],eye:[.62,.58,.2,.95],neck:[.98,.46,.46],tick:function(t,h){bd.rotation.z=Math.sin(t*1.6)*.045;sm.forEach(function(s,i){var q=(t*.32+i/3)%1;s.position.set(Math.sin(q*5+i)*.14,1.35+q*.85,0);s.scale.setScalar(.35+q*.75);s.material.opacity=.5*Math.sin(q*PI);});hd[0].rotation.z=-h*1.6;hd[1].rotation.z=h*1.6+Math.sin(t*2)*.1;}};
    }};
  P.hedge={n:["Diken","Bristle"],k:["Kirpi","Hedgehog"],price:600,col:[["#7B4B38","#F6D9B4"],["#3D4D7A","#F2E3D2"],["#C0533A","#FFE3C2"],["#54705A","#F4E2BF"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,.88,0]),sk=mat(b,{r:.7}); r.add(bd);
      bd.add(M(G.sph(.72),mat(a,{r:.7}),[0,.02,-.1],[1.06,1.02,1])); bd.add(M(G.sph(.64),sk,[0,-.1,.18],[1,.98,.95]));
      var g=G.cone(.085,.36,10); g.translate(0,.16,0); var N=230,im=new T.InstancedMesh(g,mat(a,{r:.55}),N),o=new T.Object3D(),n=0,up=V(0,1,0),cl=new T.Color();
      for(var i=0;i<520&&n<N;i++){var y=1-(i+.5)/520*2,rr=Math.sqrt(1-y*y),ph=i*2.39996,d=V(Math.cos(ph)*rr,y,Math.sin(ph)*rr); if(d.z>.42-Math.max(0,d.y)*.12||d.y<-.72)continue;
        o.position.set(d.x*.74,d.y*.72+.02,d.z*.7-.1); o.quaternion.setFromUnitVectors(up,V(d.x,d.y+.25,d.z-.5).normalize()); var q=.85+((i*37)%10)/28; o.scale.set(q,q*1.1,q); o.updateMatrix(); im.setMatrixAt(n,o.matrix); cl.set(a).convertSRGBToLinear().lerp(new T.Color(b).convertSRGBToLinear(),(i%4)*.12); im.setColorAt(n,cl); n++;}
      im.count=n; im.material.color.set(0xffffff); im.castShadow=true; bd.add(im);
      [-1,1].forEach(function(k){bd.add(M(G.sph(.17),mat(a),[k*.47,.44,.3],[1,1,.5]));bd.add(M(G.sph(.11),mat("#F2A79A",{r:.8}),[k*.46,.43,.375],[1,1,.4]));});
      var f=face([0,.03,.76],{dx:.25,turn:.28,my:-.12,mz:.02}); bd.add(f.g); bd.add(M(G.sph(.1),INK,[0,-.04,.83],[1.1,.85,.9]));
      feet(sk,.32,1,.3).forEach(function(x){r.add(x);}); var h=[-1,1].map(function(k){var x=M(G.sph(.14),sk,[k*.52,-.28,.52],[1,.85,1]);bd.add(x);return x;});
      return {root:r,body:bd,face:f,hat:[1.6,.12,.72],eye:[.91,.82,.25,1],neck:[.42,.62,.52],tick:function(t,hp){bd.scale.setScalar(1+Math.sin(t*2)*.012);h[0].position.y=-.28+hp*.3;h[1].position.y=-.28+hp*.3+Math.max(0,Math.sin(t*1.3))*.05;}};
    }};
  P.octo={n:["Mürekkep","Inky"],k:["Ahtapot","Octopus"],price:850,col:[["#FF6B7A","#FFC4B8"],["#6A5BE8","#C6BEFF"],["#19A7A0","#B5F0DF"],["#FFA63D","#FFE1A8"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,1.12,0]),m=mat(a,{r:.32}),sm=mat(b,{r:.5}); r.add(bd);
      bd.add(M(G.sph(.76),m,[0,.14,0],[1,1.06,.96])); bd.add(M(G.sph(.6),m,[0,-.3,0],[1.02,.6,1]));
      [[-.42,.62,.3,.11],[-.22,.78,.1,.075],[.5,.5,.28,.09],[.36,.72,.12,.06]].forEach(function(q){bd.add(M(G.sph(q[3],16),sm,[q[0],q[1],q[2]],[1,1,.6]));});
      var f=face([0,.05,.74],{dx:.27,s:1.15,turn:.25}); bd.add(f.g);
      var tn=[]; for(var i=0;i<8;i++){var A=i*PI/4+PI/8,ch=[]; for(var j=0;j<15;j++){var s=M(G.sph(.2-j*.0095,16),m);bd.add(s);ch.push(s); if(j>4&&j<14&&j%2&&Math.sin(A)>0){var u=M(G.sph(.058-j*.0024,10),sm);bd.add(u);ch[j].userData.u=u;}} tn.push({a:A,c:ch});}
      return {root:r,body:bd,face:f,hat:[2.05,-.02,.8],eye:[1.18,.8,.27,1.12],neck:[.66,.62,.58],tick:function(t,h){bd.position.y=1.14+Math.sin(t*1.8)*.05;tn.forEach(function(q,i){q.c.forEach(function(s,j){var k=j/14,w=Math.sin(t*2.2-k*3.8+i*.9)*.1*k,rr=.32+k*.66+h*.25*k,ang=q.a+Math.sin(t*1.3-k*2.4+i)*.16*k,y=-.42-Math.sin(Math.min(1,k*1.25)*PI/2)*.5+Math.max(0,k-.62)*.85+w+h*k*.7;s.position.set(Math.cos(ang)*rr,y,Math.sin(ang)*rr*.85);var u=s.userData.u;if(u)u.position.set(Math.cos(ang)*(rr-.02),y-.03,Math.sin(ang)*rr*.85+.13);});});}};
    }};
  P.balloon={n:["Göreme","Breeze"],k:["Kapadokya balonu","Hot-air balloon"],price:1200,col:[["#FF5D4D","#FFD34D"],["#2E7BF0","#FFFFFF"],["#19A974","#FFE07A"],["#F25CA2","#FFD9EC"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,1.42,0]); r.add(bd);
      var pf=G.curve([[.22,-.82],[.32,-.72],[.6,-.42],[.78,-.02],[.72,.36],[.4,.7],[0,.78]]).map(function(q){return new T.Vector2(q[0],q[1]);}),m1=mat(a,{r:.42}),m2=mat(b,{r:.42});
      for(var i=0;i<12;i++){var g=new T.LatheGeometry(pf,8,i*PI/6-PI/12,PI/6),ps=g.attributes.position; for(var v=0;v<ps.count;v++){var A=(Math.floor(v/pf.length))/8,bu=1+.05*Math.sin(A*PI);ps.setX(v,ps.getX(v)*bu);ps.setZ(v,ps.getZ(v)*bu);} g.computeVertexNormals(); bd.add(M(g,i%2?m2:m1));}
      bd.add(M(G.tor(.225,.035,0,40),mat(a),[0,-.82,0],null,[PI/2,0,0])); bd.add(M(G.sph(.1),mat(b),[0,.8,0],[1.2,.6,1.2]));
      var f=face([0,.04,.8],{dx:.26,s:1.1,turn:.25}); bd.add(f.g);
      var bk=grp([0,-1.18,0]); bd.add(bk); var wb=mat("#B9783F",{r:.8}); bk.add(M(G.rbox(.46,.32,.46,.08),wb)); for(var j=0;j<3;j++)bk.add(M(G.rbox(.485,.03,.485,.015),mat("#8E5629",{r:.8}),[0,-.09+j*.085,0])); bk.add(M(G.rbox(.52,.07,.52,.03),mat("#7A4322"),[0,.17,0]));
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){bk.add(M(G.tube([[q[0]*.2,.18,q[1]*.2],[q[0]*.15,.36,q[1]*.15]],.014),mat("#5A3A2C")));});
      var fl=M(G.lathe(G.curve([[0,-.1],[.08,-.03],[.06,.08],[0,.22]]),20),mat("#FFB020",{glow:"#FF8A00",gi:1.2}),[0,.3,0]); bk.add(fl);
      return {root:r,body:bd,face:f,air:.12,hat:[2.22,0,.62],eye:[1.46,.86,.26,1.1],neck:[.9,.42,.4],tick:function(t,h){bd.position.y=1.5+Math.sin(t*1.1)*.1;bd.rotation.z=Math.sin(t*.9)*.06;bk.rotation.z=-Math.sin(t*.9-.5)*.12;var q=.8+Math.sin(t*17)*.12+Math.sin(t*29)*.08+h*.7;fl.scale.set(q,q*1.15,q);}};
    }};
  P.robot={n:["Vida","Bolt"],k:["Robot","Robot"],price:1700,col:[["#F2F4F8","#2F7BF5"],["#FFC93C","#22283A"],["#4ECDB0","#1E3B4A"],["#FF7E6B","#40244F"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,.28,0]),m=mat(a,{r:.3,e:1}),d=mat(b,{r:.3}); r.add(bd);
      bd.add(M(G.lathe(G.curve([[0,0],[.3,.02],[.46,.16],[.48,.4],[.38,.58],[.2,.64],[0,.65]])),m)); bd.add(M(G.sph(.13),mat("#7CF3FF",{glow:"#35D6FF",gi:.9}),[0,.32,.44],[1,1,.4])); bd.add(M(G.tor(.14,.025),d,[0,.32,.455]));
      var hv=M(G.tor(.24,.05,0,40),mat("#7CF3FF",{glow:"#35D6FF",gi:1}),[0,-.06,0],null,[PI/2,0,0]); bd.add(hv);
      var hd=grp([0,1.14,0]); bd.add(hd); hd.add(M(G.rbox(1.34,1,.86,.34),m)); hd.add(M(G.rbox(1.08,.72,.1,.24),mat("#141726",{r:.12,e:1.4}),[0,-.01,.41]));
      var gl=mat("#7CF3FF",{glow:"#46E0FF",gi:1}); var f=face([0,.03,.47],{dx:.25,s:1.05,turn:0,eye:gl,mouth:gl,glow:1,cheek:"#FF6FA0"}); hd.add(f.g);
      [-1,1].forEach(function(k){hd.add(M(G.cyl(.18,.18,.12),d,[k*.7,0,0],null,[0,0,PI/2]));hd.add(M(G.cyl(.1,.1,.08),m,[k*.78,0,0],null,[0,0,PI/2]));});
      var an=grp([0,.5,0]); hd.add(an); an.add(M(G.cyl(.03,.03,.26,12),d,[0,.12,0])); var bl=M(G.sph(.1),mat("#FFD34D",{glow:"#FFB300",gi:.8}),[0,.3,0]); an.add(bl);
      var hs=[-1,1].map(function(k){var h=grp([k*.72,.34,.1]);h.add(M(G.sph(.16),m,null,[1,1.1,1]));h.add(M(G.tor(.13,.03),d,[0,.1,0],null,[PI/2,0,0]));bd.add(h);return h;});
      return {root:r,body:bd,face:f,air:.06,hat:[1.92,0,.8],hatPush:an,eye:[1.44,.52,.25,1.15],neck:[.88,.3,.34],tick:function(t,h){bd.position.y=.32+Math.sin(t*2)*.05;hd.rotation.z=Math.sin(t*1.2)*.06;hd.rotation.y=Math.sin(t*.7)*.1;hs[0].position.y=.34+Math.sin(t*2+1)*.07+h*.6;hs[1].position.y=.34+Math.sin(t*2)*.07+h*.6;bl.material.emissiveIntensity=.6+Math.max(0,Math.sin(t*4))*.8;hv.scale.setScalar(1+Math.sin(t*6)*.08);}};
    }};
  P.fox={n:["Kor","Ember"],k:["Tilki","Fox"],price:2400,col:[["#F2762E","#FFF3E4"],["#8D99AE","#FFFFFF"],["#E94B6A","#FFE9EC"],["#3A3F5C","#D9DDF2"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.6}),w=mat(b,{r:.7}),dk=mat("#3A2530",{r:.6}),bd=grp(); r.add(bd);
      bd.add(M(G.lathe(G.curve([[0,.04],[.42,.06],[.56,.3],[.46,.66],[.28,.92],[0,1]])),m,null,[1,1,.92])); bd.add(M(G.sph(.4),w,[0,.46,.24],[.8,1,.72]));
      feet(dk,.26,1,.42).forEach(function(x){r.add(x);}); [-1,1].forEach(function(k){bd.add(limb(m,.1,.28,[k*.2,.34,.44],[.12,0,k*.06]));bd.add(M(G.sph(.115),dk,[k*.2,.16,.48],[1,.9,1.1]));});
      var hd=grp([0,1.24,.06]); bd.add(hd); hd.add(M(G.sph(.6),m,null,[1.14,.92,.94]));
      [-1,1].forEach(function(k){hd.add(M(G.sph(.36),w,[k*.36,-.16,.3],[1,.78,.8]));var e=grp([k*.4,.42,-.02]);e.rotation.z=-k*.28;e.add(M(G.cone(.24,.56,28),m,[0,.16,0],[1,1,.6]));e.add(M(G.cone(.14,.36,24),mat("#FFB9A3",{r:.8}),[0,.12,.085],[1,1,.4]));e.add(M(G.cone(.105,.2,20),dk,[0,.35,0],[1,1,.65]));hd.add(e);});
      hd.add(M(G.sph(.2),w,[0,-.16,.56],[1.05,.7,1])); hd.add(M(G.sph(.085),INK,[0,-.07,.76],[1.15,.8,.8]));
      var f=face([0,.08,.555],{dx:.27,turn:.32,my:-.24,mz:.2,cz:.02,cheek:0}); hd.add(f.g);
      var tl=[]; for(var i=0;i<9;i++){var k=i/8,s=M(G.sph([.13,.2,.27,.33,.37,.37,.33,.26,.17][i],26),i>5?w:m);bd.add(s);tl.push(s);}
      return {root:r,body:bd,face:f,hat:[1.76,.02,.68],eye:[1.32,.68,.27,1],neck:[.86,.36,.36],tick:function(t,h){hd.rotation.z=Math.sin(t*1.1)*.06;hd.rotation.x=Math.sin(t*1.7)*.02;tl.forEach(function(s,i){var k=i/8,a=Math.sin(t*(1.6+h*5)-k*1.6)*.35*k;s.position.set(.25+Math.sin(.5+k*1.5+a)*.95*k+.18*k,.2+k*k*1.35,-.36-k*.28+Math.cos(a)*.02);});}};
    }};
  P.dragon={n:["Alaz","Blaze"],k:["Ejderha","Dragon"],price:3500,col:[["#22B58A","#FFE9A8"],["#7A4FE0","#FFC5EA"],["#E8433F","#FFD58A"],["#2F7DE8","#D5F3FF"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.42}),w=mat(b,{r:.55}),hn=mat("#FFF1D6",{r:.35}),bd=grp(); r.add(bd);
      bd.add(M(G.lathe(G.curve([[0,.05],[.42,.06],[.6,.36],[.5,.74],[.3,1],[0,1.06]])),m,null,[1,1,.95]));
      for(var i=0;i<5;i++)bd.add(M(G.sph(1,24),w,[0,.2+i*.155,.3+Math.sin((i+.6)/5*PI)*.12-(i>3?.07:0)],[.36-Math.abs(i-1.4)*.045,.095,.2]));
      feet(m,.34,1.15,.36).forEach(function(x,k){r.add(x);for(var j=-1;j<2;j++)r.add(M(G.cone(.04,.1,10),hn,[x.position.x+j*.09,.09,.68],null,[PI/2,0,0]));});
      var hd=grp([0,1.32,.1]); bd.add(hd); hd.add(M(G.sph(.56),m,null,[1.1,.96,.96])); hd.add(M(G.sph(.34),m,[0,-.14,.38],[1.12,.74,.85])); hd.add(M(G.sph(.3),w,[0,-.26,.36],[1.05,.5,.85])); [-1,1].forEach(function(k){hd.add(M(G.sph(.035,12),INK,[k*.11,-.04,.655]));hd.add(M(G.lathe(G.curve([[.1,0],[.085,.14],[.05,.28],[0,.38]]),20),hn,[k*.3,.4,-.12],null,[-.35,0,-k*.35]));hd.add(M(G.cone(.13,.34,16),m,[k*.6,.1,-.1],[1,1,.45],[0,0,-k*1.25]));});
      var f=face([0,.15,.495],{dx:.28,turn:.35,my:-.38,mz:.2,cz:-.02}); hd.add(f.g);
      var sp=mat(b,{r:.45}); [[1.8,-.2,.15],[1.52,-.44,.17],[1.1,-.44,.17],[.76,-.54,.17],[.42,-.62,.14]].forEach(function(q){bd.add(M(G.cone(q[2],q[2]*1.9,4),sp,[0,q[0],q[1]],[.45,1,1],[-.7,0,0]));});
      var wg=G.shape(function(s){s.moveTo(0,0);s.quadraticCurveTo(.3,.75,1.05,.8);s.quadraticCurveTo(.86,.55,.92,.3);s.quadraticCurveTo(.7,.38,.6,.05);s.quadraticCurveTo(.4,.2,.28,-.16);s.quadraticCurveTo(.12,.02,0,0);},.03,.025);
      var ws=[-1,1].map(function(k){var p=grp([k*.3,.82,-.34]);var x=M(wg,sp,null,[k*.92,.92,1]);x.material=sp.clone();x.material.side=T.DoubleSide;p.add(x);p.add(M(G.tube([[0,0,.03],[k*.3,.5,.04],[k*.96,.74,.02]],.04),m));bd.add(p);return p;});
      var tl=[];for(var j=0;j<8;j++){var s=M(G.sph(.24-j*.024,20),m);bd.add(s);tl.push(s);} var tip=M(G.shape(heart,.06,.05),sp,null,.3); bd.add(tip);
      var hm=[-1,1].map(function(k){var h=grp([k*.44,.66,.2]);h.add(limb(m,.085,.16,[k*.05,-.06,.08],[.9,0,k*.3]));h.add(M(G.sph(.1),m,[k*.08,-.12,.2]));bd.add(h);return h;});
      var fr=[0,1,2,3].map(function(){var x=M(G.sph(.12,14),mat("#FF9A1F",{glow:"#FF6A00",gi:1.1,op:.9}));x.visible=false;hd.add(x);return x;});
      return {root:r,body:bd,face:f,hat:[1.82,.06,.6],eye:[1.47,.66,.28,1],neck:[.98,.38,.4],tick:function(t,h){hd.rotation.z=Math.sin(t*1.2)*.05;var fl=Math.sin(t*(3+h*9))*.32;ws[0].rotation.y=.35+fl;ws[1].rotation.y=-.35-fl;tl.forEach(function(s,i){var k=(i+1)/8;s.position.set(Math.sin(t*1.6-k*1.8)*.22*k+k*.72,.2+k*k*.38,-.42-k*.42+k*k*.3);});var e=tl[7].position;tip.position.set(e.x+.12,e.y+.12,e.z);tip.rotation.z=-.7+Math.sin(t*1.6)*.2;hm[0].rotation.x=-h*1.6;hm[1].rotation.x=-h*1.6;
        var c=(t%6)/1.1; fr.forEach(function(x,i){var q=c-i*.16;x.visible=(q>0&&q<.7)||h>.2;if(h>.2)q=((t*1.6+i*.2)%.7);x.position.set(Math.sin(i*2+t*3)*.04,-.16+q*.12,.78+q*.75);x.scale.setScalar(Math.max(.01,Math.sin(q/.7*PI))*(1+i*.12));x.material.opacity=.9*(1-q);});}};
    }};

  /* ---------- aksesuarlar ---------- */
  var A={
    beanie:{n:["Bere","Beanie"],slot:"hat",price:80,build:function(){var g=grp(),m=mat("#E5484D",{r:.9});g.add(M(new T.SphereGeometry(.56,36,20,0,PI*2,0,PI/2),m,[0,.02,0],[1,.92,1]));g.add(M(G.tor(.53,.11,0,48),mat("#FFFFFF",{r:.95}),[0,.05,0],[1,1,1.15],[PI/2,0,0]));g.add(M(G.sph(.16),mat("#FFFFFF",{r:1}),[0,.6,0]));return g;}},
    cap:{n:["Mezuniyet kepi","Graduation cap"],slot:"hat",price:220,build:function(){var g=grp(),m=mat("#23263A",{r:.55});g.add(M(G.cyl(.44,.48,.26),m,[0,.1,0]));g.add(M(G.rbox(1.16,1.16,.07,.05),m,[0,.27,0],null,[PI/2,0,PI/4]));g.add(M(G.sph(.05),mat("#FFC83D"),[0,.33,0]));g.add(M(G.tube([[0,.33,0],[.35,.34,.1],[.56,.3,.16],[.58,.02,.17]],.018),mat("#FFC83D")));g.add(M(G.cone(.06,.18,12),mat("#FFC83D"),[.58,-.05,.17]));return g;}},
    crown:{n:["Altın taç","Golden crown"],slot:"hat",price:900,build:function(){var g=grp(),m=mat("#FFC52E",{r:.22,m:.55,e:1.5});g.add(M(G.lathe([[.4,-.04],[.45,-.04],[.46,.16],[.43,.17],[.4,.14]]),m));for(var i=0;i<8;i++){var a=i*PI/4+PI/8;g.add(M(G.cone(.19,.36,4),m,[Math.cos(a)*.41,.3,Math.sin(a)*.41],[1,1,.3],[0,-a+PI/2,0]));g.add(M(G.sph(.055,14),mat(i%2?"#FF4D6D":"#3AA0FF",{r:.15}),[Math.cos(a)*.41,.5,Math.sin(a)*.41]));}return g;}},
    flower:{n:["Çiçek tacı","Flower crown"],slot:"hat",price:140,build:function(){var g=grp();g.add(M(G.tor(.5,.05,0,48),mat("#4FA65B"),[0,.02,0],null,[PI/2,0,0]));["#FF7FB0","#FFD34D","#FFFFFF","#8FB8FF","#FF9A5C","#FF7FB0","#FFFFFF","#FFD34D"].forEach(function(c,i){var a=i*PI/4,f=grp([Math.cos(a)*.5,.06,Math.sin(a)*.5]);f.rotation.y=-a+PI/2;for(var j=0;j<5;j++){var b=j*PI*2/5;f.add(M(G.sph(.075,12),c,[Math.cos(b)*.085,Math.sin(b)*.085,0],[1,1,.5]));}f.add(M(G.sph(.055,12),c==="#FFD34D"?"#C9772B":"#FFC83D",[0,0,.04]));g.add(f);});return g;}},
    glasses:{n:["Yuvarlak gözlük","Round glasses"],slot:"eye",price:100,build:function(dx){var g=grp(),m=mat("#23263A",{r:.25});[-1,1].forEach(function(k){g.add(M(G.tor(.2,.028,0,40),m,[k*Math.max(dx,.22),0,.04]));g.add(M(G.cyl(.19,.19,.01),mat("#BFE4FF",{r:.05,op:.25}),[k*Math.max(dx,.22),0,.04],null,[PI/2,0,0]));});g.add(M(G.tor(.05,.022,PI,16),m,[0,.02,.06]));return g;}},
    stars:{n:["Yıldız gözlük","Star glasses"],slot:"eye",price:300,build:function(dx){var g=grp();[-1,1].forEach(function(k){g.add(M(G.shape(star5(.25,.13),.03,.025),mat("#FF4F8B",{r:.2}),[k*Math.max(dx,.25),0,.04]));g.add(M(G.shape(star5(.17,.085),.02,.01),mat("#2B1838",{r:.08,e:1.5}),[k*Math.max(dx,.25),0,.075]));});g.add(M(G.rbox(.14,.05,.04,.02),mat("#FF4F8B"),[0,.03,.04]));return g;}},
    bow:{n:["Papyon","Bow tie"],slot:"neck",price:60,build:function(){var g=grp(),m=mat("#2F6BFF",{r:.5});[-1,1].forEach(function(k){g.add(M(G.cone(.16,.3,24),m,[k*.16,0,0],[1,1,.6],[0,0,k*PI/2]));});g.add(M(G.sph(.08),mat("#1B47C2"),[0,0,.03]));return g;}},
    scarf:{n:["Atkı","Scarf"],slot:"wrap",price:160,build:function(){var g=grp(),m=mat("#F2A71B",{r:.95}),n=mat("#FFFFFF",{r:.95});g.add(M(G.tor(1,.15,0,56),m,null,null,[PI/2,0,0]));[0,1,2,3].forEach(function(i){g.add(M(G.rbox(.24,.13,.1,.03),i%2?n:m,[.42,-.12-i*.12,.96-i*.01],null,[0,.3,.08]));});return g;}}
  };

  /* ---------- desenler: ana renkli parçalara, modele yapışık olarak boyanır ---------- */
  var PT=[null,
    "float g=smoothstep(.15,1.9,vP.y);c=mix(uC,c,g);",
    "vec3 q=vP*3.1;q.x+=mod(floor(q.y),2.)*.5;vec3 e=fract(q)-.5;c=mix(uC,c,smoothstep(.27,.31,length(e)));",
    "c=mix(c,uC,smoothstep(-.12,.12,sin(vP.y*17.+sin(vP.x*3.)*.5)));",
    "float n=ns(vP*2.6+3.)*.7+ns(vP*5.3)*.3;c=mix(c,uC,smoothstep(.53,.57,n));",
    "vec3 q=floor(vP*46.);float k=hs(q);c+=step(.9,k)*(.35+.65*sin(uT*3.+k*400.))*vec3(1.,.95,.8);c=mix(c,uC,.12);",
    "vec3 h=clamp(abs(mod(vP.y*3.4+vP.x*.6+uT*.35+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);c=mix(c*.35,h*h,.82)+.04;",
    "float n=ns(vP*2.+uT*.05)*.6+ns(vP*4.5)*.4;c=mix(vec3(.012,.01,.09),vec3(.24,.03,.42),smoothstep(.3,.6,n));c=mix(c,uC*.8,smoothstep(.62,.85,n));vec3 q=floor(vP*34.);float k=hs(q);c+=step(.965,k)*(.6+.4*sin(uT*4.+k*300.));"];
  function paint(root,pt,c2){
    root.updateMatrixWorld(true);
    root.traverse(function(x){
      if(!x.isMesh||x.isInstancedMesh||!x.material.userData.main)return;
      var m=x.material.clone(), R=x.matrixWorld.clone(); m.userData={main:1};
      m.onBeforeCompile=function(s){
        s.uniforms.uR={value:R}; s.uniforms.uC={value:new T.Color(c2).convertSRGBToLinear()}; s.uniforms.uT=TIME;
        s.vertexShader="uniform mat4 uR;varying vec3 vP;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvP=(uR*vec4(position,1.)).xyz;");
        s.fragmentShader="varying vec3 vP;uniform vec3 uC;uniform float uT;float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nfloat ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}\n"+
          s.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\n{vec3 c=diffuseColor.rgb;"+PT[pt]+"diffuseColor.rgb=c;}");
      };
      m.customProgramCacheKey=function(){return "pt"+pt;};
      x.material=m;
    });
  }

  // yumurta: look.cr çatlak sayısı (0..3)
  P.egg={n:["Yumurta","Egg"],k:["Yumurta","Egg"],price:-2,hide:1,rig:3,col:[["#FFF1DC","#FF9DB5"]],build:function(a,b,g,look){
    var r=grp(),bd=grp([0,.02,0]);r.add(bd);var pr=G.curve([[0,0],[.46,.06],[.66,.5],[.56,1.05],[.3,1.42],[0,1.54]]);bd.add(M(G.lathe(pr,64),mat(a,{r:.42,e:.95})));
    function R(y){for(var i=1;i<pr.length;i++)if(pr[i][1]>=y){var k=(y-pr[i-1][1])/(pr[i][1]-pr[i-1][1]||1);return pr[i-1][0]+(pr[i][0]-pr[i-1][0])*k;}return 0;}
    var sp=mat(b,{r:.5});[[.3,.35,.15],[-.5,.55,.18],[1.0,.62,.12],[.25,.98,.14],[-.8,1.05,.1],[-.15,1.3,.08],[2,.5,.17],[3,.9,.17],[-2,.4,.14],[-2.3,1.0,.13]].forEach(function(q){var y=q[1],x=R(y),n=M(G.sph(1,20),sp,[Math.sin(q[0])*x*.985,y,Math.cos(q[0])*x*.985],[q[2],q[2],.03]);n.rotation.set((y-.6)*-.7,q[0],0,"YXZ");bd.add(n);});
    var ck=mat("#7A5A48",{r:.9});for(var c0=0;c0<(look.cr||0);c0++){var L0=[],A0=[-.5,.35,.95][c0],y0=[1.0,.8,1.18][c0];for(var i=0;i<6;i++){var y=y0+(i%2?.07:-.06)+c0*.01,an=A0+i*.13,x=R(y)+.006;L0.push([Math.sin(an)*x,y,Math.cos(an)*x]);}for(i=1;i<L0.length;i++){var u=V.apply(null,L0[i-1]),v=V.apply(null,L0[i]);bd.add(M(new T.TubeGeometry(new T.LineCurve3(u,v),2,.012,6),ck));}}
    return {root:r,body:bd,face:{g:grp(),set:function(){}},hat:[1.5,0,.6],eye:[.9,.6,.2,1],neck:[.4,.6,.6],tick:function(t,h){var w=Math.max(0,Math.sin(t*1.3)-.55)*2.2;bd.rotation.z=Math.sin(t*15)*.06*w+Math.sin(t*22)*.13*h;}};
  }};
  /* ---------- duruşlar: iskeletli maskotta kol, bacak, baş; diğerlerinde gövde hareketi ----------
     değerler: a sol kol [x,z], A sağ kol [x,z] (z: yana açılma), l/r bacak x, h baş [x,y,z], x/y/z gövde eğimi, u yükseklik, q ezilme */
  var S1=Math.sin,AB=Math.abs;
  var POSE={
    walk:function(t,o){var f=o.f||9,s=S1(t*f),k=o.k||1;return {a:[s*.75*k,.16],A:[-s*.75*k,.16],l:-s*.85*k,r:s*.85*k,h:[0,0,-s*.05],x:.05*k,z:s*.055,u:AB(S1(t*f))*.07*k,q:-AB(S1(t*f+1.2))*.03};},
    sit:function(t){return {a:[-.35,.25],A:[-.35,.25],l:-1.45,r:-1.45,h:[0,0,S1(t*1.3)*.05],s:1};},
    toilet:function(t){var p=Math.max(0,S1(t*1.7));return {a:[-.75,.05],A:[-.75,.05],l:-1.4,r:-1.4,h:[.12+p*.1,0,S1(t*2.1)*.08],s:1,q:-p*.05};},
    lie:function(t){return {a:[-.1,.45],A:[-.1,.45],l:-.08,r:-.08,h:[.62,S1(t*.5)*.06,.06]};},
    wave:function(t){return {a:[0,.15],A:[-.2,2.35+S1(t*11)*.38],h:[0,0,-.12],z:-.03};},
    listen:function(t){return {a:[-.2,.15],A:[-.55,2.5],h:[.02,-.18,-.22+S1(t*2)*.03],z:-.05};},
    talk:function(t){return {a:[-.7+S1(t*7)*.25,.3],A:[-.7+S1(t*7+2)*.25,.3],h:[S1(t*8)*.04,0,S1(t*4)*.07]};},
    laugh:function(t){return {a:[-1.05,-.35],A:[-1.05,-.35],h:[-.22,0,S1(t*5)*.08],x:-.1,u:AB(S1(t*15))*.05,q:S1(t*30)*.02,l:-S1(t*15)*.12,r:S1(t*15)*.12};},
    scared:function(t){return {a:[-.3,2.5],A:[-.3,2.5],h:[-.12,0,0],x:-.1,z:S1(t*46)*.025,l:-.1,r:.1};},
    shiver:function(t){return {a:[-1.15,-.5],A:[-1.15,-.5],h:[.18,0,S1(t*44)*.03],z:S1(t*48)*.03,q:-.05};},
    hot:function(t){return {a:[-1.9,.1+S1(t*20)*.35],A:[-1.9,.1-S1(t*20)*.35],h:[-.2,0,S1(t*16)*.06],l:-S1(t*20)*.5,r:S1(t*20)*.5,u:AB(S1(t*20))*.05};},
    brush:function(t){return {a:[0,.18],A:[-1.95,-.25+S1(t*17)*.16],h:[-.1,-.1,S1(t*17)*.03]};},
    scrub:function(t){return {a:[-.4,1.7+S1(t*9)*.5],A:[-.4,1.7+S1(t*9+2.5)*.5],h:[0,0,S1(t*4.5)*.08],z:S1(t*4.5)*.04};},
    drum:function(t,o){return {a:[-1.25+o.L*.75,.12],A:[-1.25+o.R*.75,.12],h:[.05+(o.L+o.R)*.1,0,(o.L-o.R)*.08],z:(o.L-o.R)*.04,u:S1(t*6)*.015};},
    punch:function(t,o){return {a:[-1.35-o.L*.35,-.25],A:[-1.35-o.R*.35,-.25],h:[.08,(o.R-o.L)*.2,0],y:(o.R-o.L)*.55,x:.08+(o.L+o.R)*.16,l:-.35,r:.3,u:AB(S1(t*7))*.03};},
    swing:function(t,o){return {a:[-.35,1.9],A:[-.35,1.9],l:-1.1+(o.v||0)*.5,r:-1.1+(o.v||0)*.5,h:[(o.v||0)*.15,0,0],s:1};},
    air:function(t){return {a:[0,2.2+S1(t*14)*.25],A:[0,2.2-S1(t*14)*.25],l:-.35,r:.25,h:[-.12,0,0]};},
    held:function(t){return {a:[-.2,1.5+S1(t*9)*.3],A:[-.2,1.5-S1(t*9)*.3],l:S1(t*8)*.55,r:-S1(t*8)*.55,h:[.16,0,S1(t*4)*.08]};},
    fall:function(t){return {a:[-.2,1.7+S1(t*3)*.1],A:[-.2,1.7-S1(t*3)*.1],l:-.5+S1(t*5)*.18,r:-.5-S1(t*5)*.18,h:[-.1,0,S1(t*2)*.12],b:1};},
    hug:function(t){return {a:[-1.4,-.15],A:[-1.4,-.15],h:[.05,0,S1(t*2.5)*.12],z:S1(t*2.5)*.06};},
    eat:function(t){return {a:[-1.9,-.15],A:[-1.9,-.15],h:[S1(t*13)*.07,0,0]};},
    think:function(t){return {a:[-.9,-.3],A:[-1.85,-.1],h:[-.05,.2,.16+S1(t*1.6)*.03]};},
    clap:function(t){var s=AB(S1(t*11))*.4;return {a:[-1.45,s-.3],A:[-1.45,s-.3],h:[-.05,0,S1(t*5)*.06],u:AB(S1(t*5.5))*.06};},
    shake:function(t){return {a:[0,.7],A:[0,.7],y:S1(t*34)*.45,h:[.12,S1(t*34-.5)*.4,0],q:-.03};},
    stretch:function(t){return {a:[-.1,2.7],A:[-.1,2.7],h:[-.28,0,0],x:-.1,q:.07};},
    dance:function(t){var s=S1(t*7.5);return {a:[-.4,1.1+s*.9],A:[-.4,1.1-s*.9],l:Math.max(0,s)*-.6,r:Math.max(0,-s)*-.6,h:[0,0,s*.12]};},
    throw:function(t,o){return {a:[-1.6-o.R*1.1,.0],A:[-1.6-o.R*1.1,.0],h:[-.18,0,0],u:o.R*.25,x:-.05+o.R*.12};},
    sad:function(t){return {a:[-.05,.05],A:[-.05,.05],h:[.36,0,S1(t*1.2)*.05],q:-.04};}
  };
  function make(id,look){
    look=look||{}; var d=P[id]||P.cloud, c=look.cc&&look.cc.length===2?look.cc:(d.col[look.c||0]||d.col[0]);
    CUR=c[0]; var b; try{b=d.build(c[0],c[1],look.g==null?1:look.g,look);}finally{CUR=null;} var r=grp(), rr=grp(); rr.add(b.root); r.add(rr);
    var G0=look.g==null?1:look.g;
    if(!d.rig&&G0<1){b.root.scale.setScalar(.58+.42*G0);b.face.g.scale.setScalar(1.24-.24*G0);} // eski türler: bebekken küçük gövde, iri yüz
    b.tick(0,0); if(!d.rig&&look.p&&PT[look.p])paint(b.root,look.p,c[1]);
    var acc=look.a||{}, by=b.body.position.y, ticks=[], st={blink:2,happy:0,jump:0,spin:0,lx:0,ly:0,tx:0,ty:0,sleepy:false,t:Math.random()*9,talk:0,tk:0,love:0,diz:0,eat:0,dance:0,dn:0,tick:0,pk:0,pkx:0,flip:0,sl:0,pn:"",po:{L:0,R:0},pw:0,px:{a0:0,a1:0,A0:0,A1:0,l:0,r:0,h0:0,h1:0,h2:0,x:0,y:0,z:0,u:0,q:0,s:0,b:0}};
    var ac=look.ac||{};
    function tintA(o,s){var h=ac[s],n={},k=null;if(!h)return o;o.traverse(function(x){if(x.isMesh&&x.material.color){var q=x.material.uuid+"";n[q]=n[q]||{m:x.material,c:0};x.geometry.computeBoundingSphere();n[q].c+=Math.pow(x.geometry.boundingSphere.radius*Math.max(x.scale.x,x.scale.y,x.scale.z),2);}});Object.keys(n).forEach(function(q){if(!k||n[q].c>k.c)k=n[q];});if(k){k.m.color.set(h).convertSRGBToLinear();}return o;}
    function put(o,p){o.position.set(p[0],p[1]-by,p[2]); b.body.add(o); if(o.userData.tick)ticks.push(o.userData.tick);} // aksesuar gövdeyle birlikte hareket etsin
    if(acc.hat&&A[acc.hat]){var h=tintA(A[acc.hat].build(),'hat');h.scale.setScalar(b.hat[2]);put(h,[0,b.hat[0]-.15*b.hat[2],b.hat[1]]);if(b.hatPush)b.hatPush.visible=acc.hat==="phones"||acc.hat==="halo";h.rotation.x=-.06;if(b.hx){h.position.x=b.hx;h.rotation.z=-.28;}}
    if(acc.eye&&A[acc.eye]){var e=tintA(A[acc.eye].build(b.eye[2]/b.eye[3]),'eye');e.scale.setScalar(b.eye[3]);put(e,[0,b.eye[0],b.eye[1]+.03]);}
    if(acc.neck==="scarf"){var s=tintA(A.scarf.build(),'neck');s.scale.set(b.neck[2],.9,b.neck[2]);put(s,[0,b.neck[0],0]);}
    else if(acc.neck&&A[acc.neck])put(tintA(A[acc.neck].build(),'neck'),[0,b.neck[0],b.neck[1]+.05]);
    if(acc.back&&A[acc.back]){var bk=b.back||[b.neck[0],-b.neck[2]*.95,1],w=tintA(A[acc.back].build(),'back');w.scale.setScalar(bk[2]);put(w,[0,bk[0],bk[1]]);if(b.wings)b.wings.forEach(function(x){x.visible=acc.back==="cape"||acc.back==="pack"||acc.back==="jet";});}
    if(acc.hand&&A[acc.hand]&&PET3.hand){var ht=PET3.hand(b,acc.hand);if(ht)ticks.push(ht);}
    if(acc.fx&&A[acc.fx]){var fx=A[acc.fx].build();r.add(fx);ticks.push(fx.userData.tick);}
    if(look.au){var au=grp();for(var ai=0;ai<9;ai++)au.add(M(G.shape(star5(.05,.02),.012,.008),mat("#FFE08A",{glow:"#FFB300",gi:.9})));r.add(au);ticks.push(function(t){au.children.forEach(function(x,i){var u=(t*.16+i/9)%1,a=i*2.4+t*.5;x.position.set(Math.cos(a)*(1.05-.15*u),.15+u*2.1,Math.sin(a)*.75);x.scale.setScalar(Math.sin(u*PI)*1.2+.01);x.rotation.y=t*3+i;});});}
    // baş dönmesi yıldızları
    var dz=grp(); for(var i=0;i<4;i++){var sx=M(G.shape(star5(.1,.045),.025,.015),mat("#FFD23F",{r:.25,glow:"#FFB300",gi:.3}));dz.add(sx);} dz.visible=false; b.body.add(dz);
    return {group:r,air:b.air||0,g:G0,ctx:b.ctx,def:d,st:st,
      look:function(x,y){st.tx=Math.max(-1,Math.min(1,x));st.ty=Math.max(-1,Math.min(1,y));},
      react:function(k){
        if(k==="love"){st.love=1;return;} if(k==="dizzy"){st.diz=1;return;} if(k==="eat"){st.eat=1;return;} if(k==="tickle"){st.tick=1;st.happy=1;return;}
        if(k==="pokeL"||k==="pokeR"){st.pk=1;st.pkx=k==="pokeL"?1:-1;return;} if(k==="flip"){st.flip=1;st.jump=1;st.happy=1;return;}
        st.happy=1;st.jump=1;st.spin=k==="spin"?1:0;},
      talk:function(v){st.talk=v;}, pose:function(n,o){if(!n){st.pn="";return;}if(!POSE[n])return;st.pn=n;var L=st.po.L,R=st.po.R;st.po=Object.assign({L:L,R:R},o||{});}, posed:function(){return st.pn;}, hit:function(k){st.po[k>0?"R":"L"]=1;}, pop:function(v){st.po.v=v;}, item:function(v){st.noit=!v;}, dance:function(v){st.dance=v?1:0;}, sleep:function(v){st.sleepy=!!v;}, busy:function(){return st.jump>0||st.spin>0||st.diz>0||st.flip>0;},
      tick:function(dt){
        st.t+=dt; TIME.value+=dt; var t=st.t, dc=function(k,s){st[k]=Math.max(0,st[k]-dt*s);}; st.blink-=dt; if(st.blink<-.14)st.blink=1.6+Math.random()*3.4;
        dc("happy",.62);dc("jump",1.25);dc("spin",1.1);dc("love",.7);dc("diz",.42);dc("eat",.55);dc("tick",.9);dc("pk",2.4);dc("flip",1.25);
        st.dn+=(st.dance-st.dn)*Math.min(1,dt*5); st.tk+=(st.talk-st.tk)*Math.min(1,dt*18); st.sl+=((st.sleepy&&st.happy<=0?1:0)-st.sl)*Math.min(1,dt*3);
        st.lx+=(st.tx-st.lx)*Math.min(1,dt*6); st.ly+=(st.ty-st.ly)*Math.min(1,dt*6);
        // duruş hedeflerine yumuşak geçiş
        var pv=st.px,pg=null; st.pw+=((st.pn?1:0)-st.pw)*Math.min(1,dt*9); st.po.L=Math.max(0,st.po.L-dt*6);st.po.R=Math.max(0,st.po.R-dt*6);
        if(st.pn){pg=POSE[st.pn](t,st.po);var pk=Math.min(1,dt*(st.po.L||st.po.R?26:13)),pt=function(k,v){pv[k]+=((v||0)-pv[k])*pk;};pt("a0",pg.a&&pg.a[0]);pt("a1",pg.a?pg.a[1]:.12);pt("A0",pg.A&&pg.A[0]);pt("A1",pg.A?pg.A[1]:.12);pt("l",pg.l);pt("r",pg.r);pt("h0",pg.h&&pg.h[0]);pt("h1",pg.h&&pg.h[1]);pt("h2",pg.h&&pg.h[2]);pt("x",pg.x);pt("y",pg.y);pt("z",pg.z);pt("u",pg.u);pt("q",pg.q);pt("s",pg.s);pt("b",pg.b);}
        var h=Math.min(1,Math.max(st.happy*1.6,st.dn*(.35+.35*Math.sin(t*7.5)))), j=1-st.jump, y=0, sq=1+Math.sin(t*(2.1-st.sl))*(.014+st.sl*.014);
        if(st.jump>0){var q=j<.18?j/.18:0; if(j<.18)sq=1-q*.2; else if(j<.72){var u=(j-.18)/.54;y=Math.sin(u*PI)*(st.flip>0?.8:.55);sq=1+.1*Math.cos(u*PI*2);} else {var z=(j-.72)/.28;sq=1-.15*Math.sin(z*PI)*(1-z);}}
        if(st.dn>.02){y+=Math.abs(Math.sin(t*7.5))*.13*st.dn;sq+=Math.sin(t*15)*.05*st.dn;}
        if(st.eat>0)sq+=Math.sin(st.eat*34)*.035*Math.min(1,st.eat*3); if(st.tick>0)sq+=Math.sin(t*34)*.03*st.tick; if(st.pk>0)sq-=Math.sin(st.pk*PI)*.09; if(st.tk>.02)sq+=st.tk*.03;
        r.position.y=y; rr.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
        rr.rotation.y=st.lx*.42+(st.spin>0?(1-st.spin)*PI*2:0)+Math.sin(t*3.75)*.55*st.dn+st.pkx*st.pk*.35;
        rr.rotation.z=Math.sin(t*3.75)*.13*st.dn+Math.sin(t*30)*.06*st.tick+st.pkx*Math.sin(st.pk*PI)*.2+Math.sin(t*5)*.16*st.diz+Math.sin(st.love*PI)*.1;
        if(st.flip>0&&j>.18&&j<.72){var fq=(j-.18)/.54;rr.rotation.x=-fq*PI*2;rr.position.y=Math.sin(fq*PI)*.35;rr.position.z=0;}else{rr.rotation.x=-st.ly*.08+st.sl*.07;rr.position.y=0;}
        var shut=st.love>.05||st.sl>.6, mo=st.eat>0?Math.abs(Math.sin(st.eat*17))*.9+.05:st.tk>.05?Math.min(1,st.tk):0;
        b.face.set(shut?.22:(st.blink<0?.12:1),(st.happy>.12||st.tick>0||(st.love>.05))&&st.sl<.6&&!mo||st.love>.05&&!st.sleepy,st.lx+Math.sin(t*9)*st.diz,st.ly+Math.cos(t*9)*st.diz,mo);
        dz.visible=st.diz>.02; if(dz.visible){dz.position.y=b.hat[0]-b.body.position.y+.12;dz.children.forEach(function(x,i){var a=t*4+i*PI/2;x.position.set(Math.cos(a)*.55,Math.sin(a*2)*.05,Math.sin(a)*.4);x.rotation.y=t*3;x.scale.setScalar(Math.min(1,st.diz*3));});}
        b.tick(st.sl>.6?t*.55:t,h); ticks.forEach(function(f){f(t,h);});
        var w=st.pw; if(b.ctx&&b.ctx.legs){b.ctx.arms[0].rotation.x=0;var it0=b.ctx.items;if(it0){var iv=!st.pn&&!st.noit;for(var i2=0;i2<it0.length;i2++)it0[i2].visible=iv;if(!iv)b.ctx.arms[1].rotation.x=0;}if(!b.ctx.hold)b.ctx.arms[1].rotation.x=0;b.ctx.hd.rotation.y=0;}
        if(w>.01){var c=b.ctx; if(c&&c.legs){var mx=function(p,k,v){p[k]+=(v-p[k])*w;};
            mx(c.arms[0].rotation,"x",pv.a0);mx(c.arms[0].rotation,"z",-pv.a1);mx(c.arms[1].rotation,"x",pv.A0);mx(c.arms[1].rotation,"z",pv.A1);c.legs[0].rotation.x=pv.l*w;c.legs[1].rotation.x=pv.r*w;mx(c.hd.rotation,"x",pv.h0);mx(c.hd.rotation,"y",pv.h1);mx(c.hd.rotation,"z",pv.h2);rr.position.y-=pv.s*w*c.hl*.72;}
          else{rr.rotation.z+=(pv.h2+(pv.r-pv.l)*.08)*w;rr.rotation.x+=pv.h0*.4*w;}
          rr.rotation.x+=pv.x*w-pv.b*w*1.45;rr.rotation.y+=pv.y*w;rr.rotation.z+=pv.z*w;r.position.y+=pv.u*w+pv.b*w*.34;var s2=1+pv.q*w;rr.scale.y*=s2;rr.scale.x/=Math.sqrt(s2);rr.scale.z/=Math.sqrt(s2);}
        else if(b.ctx&&b.ctx.legs){b.ctx.legs[0].rotation.x=b.ctx.legs[1].rotation.x=0;b.ctx.hd.rotation.y=0;}
        return y;
      }};
  }

  function env(rd){
    var s=new T.Scene(),b=G.sph(1,16),add=function(c,i,p,k){var m=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide});var x=new T.Mesh(b,m);x.position.set(p[0],p[1],p[2]);x.scale.set(k[0],k[1],k[2]);s.add(x);};
    s.background=new T.Color(.34,.37,.45); add("#ffffff",4.2,[-5,6,4],[2.6,1.4,2.6]); add("#fff2dd",3,[6,4,3],[1.2,2.6,1.2]); add("#cfe2ff",2.4,[0,3,-8],[5,1.6,1]); add("#ffd9c2",.8,[0,-7,0],[9,1,9]);
    var g=new T.PMREMGenerator(rd),t=g.fromScene(s,.035).texture; g.dispose(); return t;
  }
  var shT=null; function shadowTex(){if(shT)return shT;var c=document.createElement("canvas");c.width=c.height=128;var x=c.getContext("2d"),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,"rgba(20,22,40,.55)");g.addColorStop(.55,"rgba(20,22,40,.22)");g.addColorStop(1,"rgba(20,22,40,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return shT=new T.CanvasTexture(c);}
  function stage(canvas,o){
    o=o||{}; var rd=new T.WebGLRenderer({canvas:canvas,alpha:true,antialias:true,preserveDrawingBuffer:!!o.keep,powerPreference:"low-power"});
    rd.outputEncoding=T.sRGBEncoding; rd.setClearColor(0,0); rd.shadowMap.enabled=true; rd.shadowMap.type=T.PCFSoftShadowMap;
    var sc=new T.Scene(); sc.environment=env(rd); sc.add(new T.HemisphereLight(0xffffff,0xc9b8c8,.2));
    var k=new T.DirectionalLight(0xfff4e6,.78); k.position.set(-2.6,4.6,4.4); k.castShadow=true; k.shadow.mapSize.set(1024,1024); k.shadow.radius=5; k.shadow.bias=-.0006; k.shadow.normalBias=.03; var q=k.shadow.camera;q.left=-2;q.right=2;q.top=2.8;q.bottom=-1;q.near=1;q.far=12; sc.add(k);
    var rm=new T.DirectionalLight(0xbfd4ff,.55); rm.position.set(3,3,-4); sc.add(rm);
    var cam=new T.PerspectiveCamera(24,1,.1,50), sh=new T.Mesh(new T.PlaneGeometry(2.5,1.7),new T.MeshBasicMaterial({map:shadowTex(),transparent:true,depthWrite:false})); sh.rotation.x=-PI/2; sh.position.y=.005; sc.add(sh);
    var pvt=new T.Group(); sc.add(pvt); var out={}; var cur=null,D0=1,TL=0; function zoom(){if(out.house&&out.house.active)return;var g=cur?cur.g:1,z=.74+.26*g;if(cur&&cur.def&&cur.def.hide)z=.8;var y=.42+.8*z,h=.53+.1*z,d=7.5*D0*z,L=Math.sqrt(h*h+d*d),a=Math.atan2(h,d)+TL;cam.position.set(0,y+L*Math.sin(a),L*Math.cos(a));cam.lookAt(0,y,0);}
    return Object.assign(out,{rd:rd,scene:sc,cam:cam,shadow:sh,pv:pvt,key:k,rim:rm,house:null, tilt:function(v){if(Math.abs(v-TL)>.0005){TL=v;zoom();}},
      size:function(w,h,pr){rd.setPixelRatio(pr||Math.min(2,window.devicePixelRatio||1));rd.setSize(w,h,false);cam.aspect=w/h;if(out.house&&out.house.active){out.house.fit(w,h);return;}var d=Math.max(1,1.02/cam.aspect);cam.position.set(0,1.85,7.5*d);cam.lookAt(0,1.22,0);cam.updateProjectionMatrix();D0=d;zoom();},
      show:function(p){if(cur)pvt.remove(cur.group);cur=p;if(p)pvt.add(p.group);zoom();if(out.house&&out.house.active)out.house.swap(p);}, pet:function(){return cur;},
      draw:function(dt){var HO=out.house&&out.house.active;if(HO)out.house.tick(dt);if(cur){var y=cur.tick(dt);if(HO)out.house.shade(y);else{sh.scale.setScalar(1-y*.45);sh.material.opacity=1-y*.8;}}rd.render(sc,cam);},
      trash:function(p){if(p&&p!==cur)p.group.traverse(function(x){if(x.geometry)x.geometry.dispose();if(x.material&&x.material.dispose)x.material.dispose();if(x.isInstancedMesh&&x.dispose)x.dispose();});}, free:function(){rd.dispose();if(rd.forceContextLoss)rd.forceContextLoss();}});
  }
  window.PET3={P:P,A:A,PT:PT.length,make:make,stage:stage,h:{T:T,M:M,G:G,mat:mat,grp:grp,star5:star5,heart:heart,leafG:leafG,V:V,face:face,limb:limb,feet:feet,INK:INK}};
})();
