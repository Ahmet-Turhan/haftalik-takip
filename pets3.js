// Tüylü, büyüyen maskotlar (pets2.js'in ardından yüklenir). Tek iskelet, tür başına küçük tarif: C(id,{…})
(function(){
  if(!window.PET3)return; var H=PET3.h,T=H.T,M=H.M,G=H.G,mat=H.mat,grp=H.grp,PI=Math.PI,P=PET3.P,V=H.V;
  var Q={n:window.__LOW?0:12}; // tüy katmanı sayısı (yavaş cihazda düşer)
  function L(a,b,g){return a+(b-a)*g;}
  function cc(x){return new T.Color(x).convertSRGBToLinear();}
  function mix(a,b,k){return a.clone().lerp(b,Math.max(0,Math.min(1,k)));}
  function ss(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);}
  /* --- geometri: parçaları kemiğe pişirip birleştir --- */
  function bake(g,p,s,r){var m=new T.Matrix4().compose(V(p?p[0]:0,p?p[1]:0,p?p[2]:0),new T.Quaternion().setFromEuler(new T.Euler(r?r[0]:0,r?r[1]:0,r?r[2]:0)),s?(s.length?V(s[0],s[1],s[2]):V(s,s,s)):V(1,1,1));g=g.clone();g.applyMatrix4(m);return g;}
  function ball(r,p,s,rot,n){return bake(G.sph(r,n||34),p,s,rot);}
  function merge(l){
    var n=0,ni=0;l.forEach(function(g){n+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;});
    var P0=new Float32Array(n*3),N=new Float32Array(n*3),I=new Uint32Array(ni),o=0,oi=0;
    l.forEach(function(g){P0.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);var c=g.attributes.position.count,k;if(g.index)for(k=0;k<g.index.count;k++)I[oi++]=g.index.array[k]+o;else for(k=0;k<c;k++)I[oi++]=k+o;o+=c;});
    var r=new T.BufferGeometry();r.setAttribute("position",new T.BufferAttribute(P0,3));r.setAttribute("normal",new T.BufferAttribute(N,3));r.setIndex(new T.BufferAttribute(I,1));return r;
  }
  function tint(g,f,off){var p=g.attributes.position,n=g.attributes.normal,a=new Float32Array(p.count*3),i,c;for(i=0;i<p.count;i++){c=f(p.getX(i)+off[0],p.getY(i)+off[1],p.getZ(i)+off[2],n.getX(i),n.getY(i),n.getZ(i));a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b;}g.setAttribute("color",new T.BufferAttribute(a,3));return g;}
  /* --- yüzey: tüy (katmanlı), pul, düz --- */
  var HS="float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\n";
  function shellMat(len,den){
    var m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:.72});
    m.onBeforeCompile=function(s){
      s.vertexShader="attribute float aS;varying float vS;varying vec3 vF;\n"+s.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normalize(normal+vec3(0.,-.42,.0)*aS)*aS*"+len.toFixed(3)+";vS=aS;vF=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*position*"+den.toFixed(1)+";");
      s.fragmentShader="varying float vS;varying vec3 vF;\n"+HS+s.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\nvec3 vw=vF+.35*sin(vF.yzx*.9+vF.zxy*.37);vec3 fc=floor(vw),ff=fract(vw)-.5-.28*(vec3(hs(vec3(floor(vw)+7.)),hs(vec3(floor(vw)+19.)),hs(vec3(floor(vw)+31.)))-.5);float fr=hs(fc),fl=.42+.58*fr;if(vS>fl||length(ff)>.66*(1.-vS/fl)+.07)discard;diffuseColor.rgb*=mix(.74,1.1,vS)*(.93+.14*fr);");
    };
    m.customProgramCacheKey=function(){return "fur"+len.toFixed(3)+den;};return m;
  }
  function scaleMat(d){
    var m=new T.MeshStandardMaterial({vertexColors:true,roughness:.36,envMapIntensity:1});
    m.onBeforeCompile=function(s){
      s.vertexShader="varying vec3 vF;varying vec3 vN0;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvF=position;vN0=normal;");
      s.fragmentShader="varying vec3 vF;varying vec3 vN0;\n"+s.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\n{float an=atan(vF.x,vF.z)*"+(d*.56).toFixed(2)+";float ro=vF.y*"+d.toFixed(1)+";float rw=floor(ro);vec2 q=vec2(fract(an+mod(rw,2.)*.5)-.5,fract(ro));float e=length(vec2(q.x*1.9,(q.y-1.)*.98));float ed=smoothstep(.72,.93,e)*(1.-smoothstep(.95,1.06,e));float sh=e>1.?.9:mix(.96,1.12,smoothstep(.1,.75,e));float side=1.-smoothstep(.8,.97,abs(normalize(vN0).y));diffuseColor.rgb*=mix(1.,sh*mix(1.,.7,ed),side*.85);}");
    };
    m.customProgramCacheKey=function(){return "scl"+d;};return m;
  }
  // surface(parça geometrileri, renk işlevi, kemik ofseti, tür)
  function skin(l,f,off,o){
    var g=tint(merge(l),f,off),out=grp(),k=o.k||"fur",base;
    if(k==="scale")base=new T.Mesh(g,scaleMat(o.d||11)); else base=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:k==="fur"?1:o.r==null?.5:o.r,envMapIntensity:k==="fur"?.62:.85}));
    base.castShadow=base.receiveShadow=true; out.add(base);
    if(k==="fur"&&Q.n){
      var n=Q.n,ig=g.clone(),aS=new Float32Array(n),im=new T.InstancedMesh(ig,shellMat(o.len||.05,o.den||34),n),id=new T.Matrix4(),i; for(i=0;i<n;i++){aS[i]=(i+1)/n;im.setMatrixAt(i,id);}
      ig.setAttribute("aS",new T.InstancedBufferAttribute(aS,1)); im.receiveShadow=true; im.userData.fur=n; im.frustumCulled=false; out.add(im);
    }
    return out;
  }
  /* --- göz: iris dokulu küre, göz kapağı --- */
  var IR={};
  function iris(c,slit){
    var k=c+(slit?1:0); if(IR[k])return IR[k]; var w=512,h=256,cv=document.createElement("canvas");cv.width=w;cv.height=h;var x=cv.getContext("2d"),cx=w*.25,cy=h/2,R=98,i,g;
    x.fillStyle="#fff";x.fillRect(0,0,w,h); g=x.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.5);g.addColorStop(0,"rgba(120,130,160,.55)");g.addColorStop(1,"rgba(120,130,160,0)");x.fillStyle=g;x.fillRect(0,0,w,h);
    var b=new T.Color(c),dk="#"+b.clone().multiplyScalar(.34).getHexString(),md="#"+b.getHexString(),lt="#"+b.clone().lerp(new T.Color("#ffffff"),.55).getHexString();
    x.beginPath();x.arc(cx,cy,R,0,7);x.fillStyle=dk;x.fill(); g=x.createLinearGradient(0,cy-R,0,cy+R);g.addColorStop(0,dk);g.addColorStop(.5,md);g.addColorStop(1,lt);x.beginPath();x.arc(cx,cy,R*.91,0,7);x.fillStyle=g;x.fill();
    x.globalAlpha=.32;x.strokeStyle=lt;x.lineWidth=2;for(i=0;i<46;i++){var a=i*PI*2/46;x.beginPath();x.moveTo(cx+Math.cos(a)*R*.5,cy+Math.sin(a)*R*.5);x.lineTo(cx+Math.cos(a+.05)*R*(.74+(i%3)*.06),cy+Math.sin(a+.05)*R*(.74+(i%3)*.06));x.stroke();}x.globalAlpha=1;
    x.beginPath();if(slit)x.ellipse(cx,cy,R*.24,R*.72,0,0,7);else x.arc(cx,cy,R*.6,0,7);x.fillStyle="#0B0A14";x.fill();
    var t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=4;return IR[k]=t;
  }
  var INK=mat("#1B1622",{r:.35});
  // yüz: [x,y] göz yeri, r yarıçap, z(x,y) yüzey derinliği
  function face3(o){
    var g=grp(),E=[],lidm=o.lid,sh=o.shape||"round",low=sh==="sleepy"?.27:sh==="fierce"?.2:0;
    [-1,1].forEach(function(k){
      var r=o.r,e=grp([k*o.x,o.y,o.z-r*.55]); e.rotation.y=k*o.turn; var c2=o.iris2&&k>0?o.iris2:o.iris;
      var b=new T.Mesh(G.sph(r,36),new T.MeshStandardMaterial({map:iris(c2,o.slit),roughness:.08,envMapIntensity:1.5})); e.add(b);
      var hl=grp(); hl.add(M(sh==="star"?bake(G.shape(H.star5(.3,.13),.02,.01),null,r*1.2):G.sph(r*.2,14),new T.MeshBasicMaterial({color:0xffffff}),[r*.32,r*.38,r*.86],[1,1.12,.4])); hl.add(M(G.sph(r*.09,10),new T.MeshBasicMaterial({color:0xffffff}),[-r*.3,-r*.34,r*.9],[1,1,.4])); e.add(hl);
      var dome=new T.SphereGeometry(r*1.09,30,14,0,PI*2,0,PI*.5),up=new T.Mesh(dome,lidm),dn=new T.Mesh(dome,lidm); up.castShadow=false; e.add(up);e.add(dn);
      if(sh==="lash")for(var i=0;i<3;i++)up.add(M(G.lathe([[r*.05,0],[r*.035,r*.3],[0,r*.5]],8),INK,[k*r*(.28+i*.3),r*.06,r*(1.03-i*.13)],null,[1.15,0,-k*(.25+i*.35)]));
      var hp=M(G.tor(r*.78,r*.17,PI,26),INK,[0,-r*.25,r*.72]); hp.visible=false; e.add(hp); var zp=M(G.tor(r*.74,r*.13,PI,26),INK,[0,r*.12,r*.74],[1,.62,1],[0,0,PI]); zp.visible=false; e.add(zp); // kapalı göz çizgisi
      if(o.brow){var bw=M(bake(G.cap(r*.13,r*.9),null,null,[0,0,PI/2]),o.brow,[0,r*1.42,r*.62],null,[0,0,sh==="fierce"||o.angry?k*.32:-k*.1]);e.add(bw);}
      g.add(e); E.push({e:e,b:b,h:hl,u:up,d:dn,p:hp,s:zp,k:k});
      if(o.blush!==0)g.add(M(G.sph(1,18),mat(o.blush||"#FF8FA3",{r:1,op:.55}),[k*(o.x+r*1.05),o.y-r*1.28,o.z-r*(o.bz==null?.62:o.bz)],[r*.62,r*.36,r*.2],[0,k*(o.turn+.35),0]));
    });
    var m=grp([0,o.my,o.mz]); g.add(m); var ms=o.ms||1,ln=[]; if(!o.beak)[-1,1].forEach(function(k){var a=M(G.tor(.05*ms,.013*ms,PI,16),INK,[k*.05*ms,0,0],null,[0,k*.2,PI]);m.add(a);ln.push(a);});
    var op=M(G.sph(1,22),mat("#6B1830",{r:.7}),[0,-.03*ms,-.02],[.075*ms,.06*ms,.05]),tn=M(G.sph(1,14),mat("#FF7C93",{r:.5}),[0,-.42,.3],[.66,.5,.75]); op.add(tn); op.visible=false; m.add(op);
    var bk=null,q0=0;
    return {g:g,beak:function(x){bk=x;q0=x.rotation.x;},set:function(b,happy,lx,ly,mt){
      E.forEach(function(q){q.b.rotation.set(-ly*.24,lx*.3,0);q.h.position.set(lx*.012,ly*.012,0);var c=happy?1:Math.max(low,1-Math.min(1,b)); q.u.rotation.x=L(-1.02,1.5,c); q.u.rotation.z=(sh==="fierce"||o.angry)&&c<.6?q.k*.34:0; q.d.rotation.x=PI-L(-1.0,.35,happy?0:c*.6)+0; var z=!happy&&b<.4; q.p.visible=happy; q.s.visible=z; q.b.visible=q.h.visible=q.u.visible=q.d.visible=!happy&&!z;});
      var v=mt>0?mt:happy?.85:0; if(bk){bk.rotation.x=q0+v*.5;op.visible=false;return;} op.visible=v>.08; ln.forEach(function(x){x.visible=!op.visible;}); op.scale.set(.08*ms,(.02+.075*v)*ms,.05);}};
  }

  // desen: ana rengin yerine geçer, türün kendi işaretleri üstte kalır
  function nz3(x,y,z){return Math.sin(x*2.7+1.3*Math.sin(y*3.1+z*1.7))*Math.sin(y*2.9+1.1*Math.sin(z*2.3+x*1.9))+.45*Math.sin(x*6.1+y*5.3)*Math.sin(z*6.7-y*4.1);}
  function patt(p,A,B,x,y,z){
    if(p===1)return mix(B,A,ss(.2,1.8,y)); if(p===3)return mix(A,B,ss(-.15,.2,Math.sin(y*15+Math.sin(x*3.2)*.6)));
    if(p===2){var u=x*4.2,v=y*4.2,w=z*4.2;v+=(Math.floor(u)&1)*.5;var fx=u-Math.floor(u)-.5,fy=v-Math.floor(v)-.5,fz=w-Math.floor(w)-.5;return mix(B,A,ss(.3,.4,Math.hypot(fx,fy,fz*.6)));}
    if(p===4)return mix(A,B,ss(.12,.24,nz3(x*2,y*2,z*2))); if(p===5){var h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5;h-=Math.floor(h);return h>.8?mix(A,cc("#FFFFFF"),.9):mix(A,B,.15);}
    if(p===6){var q=new T.Color();q.setHSL(((y*.52+x*.1)%1+1)%1,.85,.66);return q.convertSRGBToLinear();}
    if(p===7){var n=nz3(x*2.2,y*2.2,z*2.2),h2=Math.sin(x*157.3+y*113.5+z*271.9)*43758.5;h2-=Math.floor(h2);var c=mix(cc("#141040"),cc("#7A2FB8"),ss(-.1,.5,n));c=mix(c,B,ss(.45,.8,n));return h2>.95?cc("#FFFFFF"):c;}
    return A;
  }
  /* --- iskelet --- */
  // o: main yüzey seçenekleri ve tür tarifi; g: büyüme 0..1
  function C(id,o){
    var od=P[id]||{}; P[id]={n:o.n||od.n,k:o.k||od.k,price:o.price==null?od.price||0:o.price,col:o.col||od.col,dfit:o.dfit,dhand:o.dhand,rare:o.rare,eyes:o.eyes||["#5B3A1E"],fam:o.fam,cls:o.cls,rig:1,fav:o.fav,build:function(a,b,g,look){
      g=g==null?1:g; look=look||{}; var A=cc(a),B=cc(b),W=cc(o.w||"#FFFFFF"),D=cc(o.d||"#2B2530"),big=o.big||0;
      var hl=L(.1,.27+big*.05,g),Rb=L(.31,.4+big*.07,g)*(o.fat||1),Hb=L(.52,.8+big*.08,g),Rh=L(.5,.55,g)*(o.head||1),hy=hl+Hb*.9+Rh*.66;
      var hs=o.hs||[1.1,.94,.95],r=grp(),bd=grp([0,hl,0]),hd=grp([0,hy-hl,.05]); r.add(bd); bd.add(hd);
      var so={k:o.skin||"fur",len:(o.len||.05)*L(1.12,1,g),den:o.den||44,d:o.scl,r:o.rough}, mk=o.mark||function(p,x,y,z,c){return c.A;}, col={A:A,B:B,W:W,D:D,g:g};
      var pt=look.p||0,off={head:hy,ear:hy+Rh*.6,body:hl,tail:hl+Hb*.3,wing:hl+Hb*.6,crest:hy+Rh};var F=function(part){return function(x,y,z,nx,ny,nz){var c=col;if(pt){c=Object.assign({},col);c.A=patt(pt,A,B,x,y+(off[part]||0),z);}return mk(part,x,y,z,c,nx,ny,nz);};};
      var ft=look.fit===undefined?(g>=.5?P[id].dfit:null):look.fit; if(ft&&!FIT[ft])ft=null; var so2=ft?Object.assign({},so,{len:so.len*.22}):so;
      // gövde: yumurta kesit. pr(y) kıyafetler için de kullanılır
      var pr=function(y){var q=Math.max(0,Math.min(1,y/Hb));return Rb*(Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,q/.34),2)))*(q<.34?1:1)-(q>.34?ss(.34,1.12,q)*.42:0));};
      var pts=[];for(var i=0;i<=26;i++){var y=i/26*Hb;pts.push([i===26?0:Math.max(.001,pr(y)),y]);}
      var bl=[bake(G.lathe(pts,46),null,[1,1,.92])]; if(o.chest)bl.push(ball(Rb*.62,[0,Hb*.62,Rb*.42],[1.1,1,.8])); if(o.body)o.body(bl,{Rb:Rb,Hb:Hb,g:g});
      bd.add(skin(bl,F("body"),[0,0,0],so2));
      // bacak ve ayak
      var fw=Rb*.42,legs=[-1,1].map(function(k){var p=grp([k*Rb*.5,hl,0]);r.add(p);if(o.feet!==0)p.add(skin([bake(G.cap(fw*.82,hl*.6),[0,-hl*.45,0]),ball(fw,[0,-hl+fw*.62,fw*.42],[1,.66,1.4],null,26)],F("leg"),[k*Rb*.5,hl,0],so2));if(o.pads)p.add(M(G.sph(fw*.42,16),mat(o.pads,{r:.8}),[0,-hl+fw*.6,fw*1.72],[1,.8,.3]));return p;});
      // kol: omuzdan döner
      var al=L(.2,.42,g),ar=L(.105,.125+big*.02,g),sy=Hb*.74,sx=pr(sy)*.9,arms=[-1,1].map(function(k){var p=grp([k*sx,sy,.03]);bd.add(p);if(o.arms!==0){p.add(skin([bake(G.cap(ar,al*.7),[k*al*.2,-al*.42,.03],null,[0,0,k*.42]),ball(ar*1.18,[k*al*.4,-al*.84,.05],[1,.95,1.05],null,24)],F("arm"),[k*sx,sy,0],so2));}p.userData.hand=[k*al*.4,-al*.84,.05+ar];return p;});
      // baş
      var hh=[ball(Rh,null,hs,null,46)],rx=Rh*hs[0],ry=Rh*hs[1],rz=Rh*hs[2],zf=function(x,y){return rz*Math.sqrt(Math.max(.02,1-x*x/rx/rx-y*y/ry/ry));},ctx={g:g,Rh:Rh,rx:rx,ry:ry,rz:rz,zf:zf,Rb:Rb,Hb:Hb,hl:hl,hd:hd,bd:bd,r:r,arms:arms,legs:legs,col:col,a:a,b:b,so:so,F:F,pr:pr,look:look,ticks:[],al:al,ar:ar,hy:hy-hl};
      var mz=o.muz; if(mz){var ms=(mz.s||1)*L(.86,1,g);if(mz.t==="long")hh.push(ball(Rh*.42*ms,[0,-ry*.3,zf(0,-ry*.3)*.86],[1,.72,1.05]));else{hh.push(ball(Rh*.25*ms,[-Rh*.17*ms,-ry*.33,zf(0,-ry*.33)*.88],[1.12,.86,.95]));hh.push(ball(Rh*.25*ms,[Rh*.17*ms,-ry*.33,zf(0,-ry*.33)*.88],[1.12,.86,.95]));}}
      if(o.cheeks)[-1,1].forEach(function(k){hh.push(ball(Rh*.42*o.cheeks,[k*rx*.6,-ry*.3,rz*.3],[1,.85,.8]));});
      if(o.headx)o.headx(hh,ctx);
      hd.add(skin(hh,F("head"),[0,0,0],so));
      ears(o.ear,ctx,so); tail(o.tail,ctx,so);
      // yüz
      var er=Rh*L(.33,.285,g)*(o.er||1),ex=rx*(o.ex||.41),ey=ry*(o.ey==null?.01:o.ey),fz=zf(ex,ey),snz=mz?(mz.t==="long"?zf(0,-ry*.3)*.86+Rh*.42*(mz.s||1)*1.05*L(.86,1,g):zf(0,-ry*.33)*.88+Rh*.24*(mz.s||1)*L(.86,1,g)):zf(0,-ry*.3),lm=new T.MeshStandardMaterial({color:mk("head",ex,ey+er,fz,col,0,0,1),roughness:.9,envMapIntensity:.6});
      var ec=look.ec||P[id].eyes[0],f=face3({x:ex,y:ey,z:fz+er*.32,r:er,turn:o.turn==null?.34:o.turn,iris:ec,iris2:look.ec?null:o.eye2,lid:lm,shape:look.es||o.es,slit:o.slit,angry:o.angry&&g>.7&&!look.es,brow:o.brow?mat(o.brow,{r:.9}):null,blush:o.blush,bz:o.bz,my:mz?(mz.t==="long"?-ry*.3-Rh*.2*(mz.s||1):-ry*.33-Rh*.13*(mz.s||1)):-ry*.34,mz:snz-(mz&&mz.t==="long"?Rh*.1:Rh*.015)+(o.mz||0),ms:(o.ms||1)*L(.9,1.05,g),beak:o.beak});
      hd.add(f.g); if(o.nose!==0){var nz=M(G.sph(1,20),mat(o.nose||"#2B2029",{r:.18,e:1.2}),[0,mz&&mz.t==="long"?-ry*.3+Rh*.17*(mz.s||1):-ry*.33+Rh*.16*(mz?mz.s||1:.6),snz-Rh*.03],[Rh*.105*(o.ns||1),Rh*.075*(o.ns||1),Rh*.07*(o.ns||1)]);hd.add(nz);}
      if(o.whisk)[-1,1].forEach(function(k){for(var i=0;i<3;i++)hd.add(M(G.cyl(.0034,.0015,Rh*.62,5),mat(o.whisk===1?"#F4F6FB":o.whisk,{r:.4}),[k*Rh*.62,-ry*.36+i*.045-.04,snz*.9],null,[0,k*.5,PI/2-k*(i-1)*.2]));});
      var ex0=o.extra?o.extra(ctx,f,M,mat):null;
      if(ft)outfit(ft,ctx,look);
      var top=hl+(hy-hl)+ry;
      return {root:r,body:bd,face:f,ctx:ctx,air:o.air||0,hat:[top+(o.hatY||0)-.04,.02,Rh*1.16],eye:[hy+ey,fz+.03+er*.55,ex,er*6.2],neck:[hl+Hb*.82,pr(Hb*.82)*.92+.0,Rb*.93],back:[hl+Hb*.62,-Rb*.78,L(.62,.95,g)*(1+big*.12)],wings:ex0&&ex0.wings,
        tick:function(t,h){
          hd.rotation.z=Math.sin(t*1.1)*.045;hd.rotation.x=Math.sin(t*1.7)*.02;hd.position.y=(hy-hl)+Math.sin(t*2.1)*.008;
          var w=o.armw==null?.12:o.armw; arms[0].rotation.z=-Math.sin(t*1.9)*.05-h*(o.wing?1.5+Math.sin(t*24)*.5:2.1)-w;arms[1].rotation.z=Math.sin(t*1.9+.6)*.05+h*(o.wing?1.5+Math.sin(t*24)*.5:2.1)+w;
          if(ctx.hold){arms[1].rotation.x=-.75*(1-h*.4);arms[1].rotation.z=Math.min(arms[1].rotation.z,1.2);}
          if(ex0&&ex0.tick)ex0.tick(t,h);ctx.ticks.forEach(function(q){q(t,h);});
        }};
    }};
  }
  function ears(e,c,so){
    if(!e)return; var g=c.g,s=(e.s||1)*L(e.b||.78,1,g),R=c.Rh,m=mat(e.c||"#F4A9B4",{r:.95}),L0=[];
    [-1,1].forEach(function(k){
      var p,l; if(e.t==="cat"||e.t==="wolf"){p=grp([k*c.rx*.56,c.ry*.68,-.02]);p.rotation.z=-k*.34;var hh=(e.t==="wolf"?.78:.62)*R*s;l=[bake(G.lathe(G.curve([[R*.36*s,-.05],[R*.3*s,hh*.4],[R*.1*s,hh*.88],[0,hh]]),26),null,[1,1,.5])];p.add(M(bake(G.lathe(G.curve([[R*.23*s,0],[R*.19*s,hh*.4],[0,hh*.8]]),22),null,[1,1,.4]),m,[0,0,R*.135*s]));}
      else if(e.t==="round"){p=grp([k*c.rx*(e.x||.72),c.ry*(e.y||.66),-.02]);p.rotation.z=-k*.3;l=[ball(R*.32*s,[0,R*.08*s,0],[1,1,.5],null,26)];p.add(M(G.sph(R*.21*s,20),m,[0,R*.08*s,R*.14*s],[1,1,.4]));}
      else if(e.t==="long"){p=grp([k*c.rx*.36,c.ry*.8,-.05]);p.rotation.z=-k*.16;var q=R*1.35*s;l=[bake(G.lathe(G.curve([[0,-.06],[R*.2*s,.04],[R*.25*s,q*.5],[R*.17*s,q*.86],[0,q]]),26),null,[1,1,.55])];p.add(M(bake(G.lathe(G.curve([[0,.05],[R*.13*s,.12],[R*.15*s,q*.5],[0,q*.88]]),20),null,[1,1,.4]),m,[0,0,R*.115*s]));}
      else{p=grp([k*c.rx*.78,c.ry*.5,-.02]);p.rotation.z=k*.5;l=[ball(R*.3*s,[k*R*.05,-R*.3*s,0],[.72,1.35,.42],[0,0,k*.18],26)];}
      p.add(skin(l,function(x,y,z,a,b,d){return c.F("ear")(x*k,y,z,a,b,d);},[0,0,0],{k:so.k,len:so.len*.75,den:so.den,d:so.d,r:so.r}));c.hd.add(p);L0.push({p:p,z:p.rotation.z,k:k});});
    c.ticks.push(function(t,h){L0.forEach(function(q,i){var tw=Math.max(0,Math.sin(t*.8+i*2.1)-.93)*4;q.p.rotation.z=q.z+q.k*(Math.sin(t*1.6+i)*.03+tw*.35-h*.08);});});
  }
  function tail(e,c,so){
    if(!e)return; var g=c.g,s=(e.s||1)*L(.62,1,g),n=e.n||9,B=[],i,root=grp([0,c.Hb*.2,-c.Rb*.78]);c.bd.add(root);
    if(e.t==="puff"){root.add(skin([ball(c.Rb*.42*s,[0,0,-.06])],c.F("tail"),[0,0,0],so));return;}
    var w=e.w||[.07,.075,.08,.08,.08,.08,.075,.07,.05],st=(e.l||.11)*s,par=root;
    for(i=0;i<n;i++){var k=i/(n-1),q=grp(i?[0,st,0]:[0,0,0]),rr=w[Math.min(w.length-1,Math.round(k*(w.length-1)))]*s;(function(k0){q.add(skin([ball(rr,[0,st*.5,0],[1,Math.max(1.15,st/rr*.8),1],null,18)],function(x,y,z){return c.F("tail")(k0,0,0,0,0,0);},[0,0,0],{k:so.k,len:so.len*(e.f||1),den:so.den,d:so.d,r:so.r}));})(k);par.add(q);par=q;B.push(q);}
    var sd=e.side||1; c.tailEnd=par;
    c.ticks.push(function(t,h){B.forEach(function(q,i){var k=i/n;q.rotation.x=(i?0:-1.25)+(e.up||.16)*(i?1:0);q.rotation.z=(i?0:-sd*.75)+(e.curl||0)*(i>n*.35?1:0)*sd+Math.sin(t*(e.sp||1.8)-k*2.4)*(.05+.05*h);});});
  }

  /* --- kostümler: gövde kesitine oturan parçalar --- */
  var FIT={};
  function shellOf(c,y0,y1,off,n){var p=[],i;n=n||18;for(i=0;i<=n;i++){var y=L(y0,y1,i/n)*c.Hb;p.push([c.pr(y)+off,y]);}return bake(G.lathe(p,46),null,[1,1,.92]);}
  function cloth(x,o){var m=mat(x,o||{r:.92,e:.5});m.side=T.DoubleSide;return m;}
  function metal(x,r){return mat(x||"#C9D2E3",{r:r==null?.26:r,m:.72,e:1.55});}
  function sleeve(c,m,l,w){c.arms.forEach(function(p,i){var k=i?1:-1;p.add(M(bake(G.lathe([[c.ar*1.12,-c.al*(l||.5)],[c.ar*(w||1.3),-c.al*(l||.5)+.01],[c.ar*1.32,-c.al*.1],[c.ar*1.1,c.al*.12],[0,c.al*.2]],24),null,null,[0,0,k*.42]),m));});}
  function boots(c,m,h){var fw=c.Rb*.42;c.legs.forEach(function(p){p.add(M(ball(fw*1.13,[0,-c.hl+fw*.66,fw*.43],[1.03,.74,1.44],null,26),m));if(h)p.add(M(bake(G.cyl(fw*.98,fw*1.02,c.hl*h,26),[0,-c.hl*(1-h*.5)+fw*.3,0]),m));});}
  function gloves(c,m){c.arms.forEach(function(p,i){var h=p.userData.hand;p.add(M(G.sph(c.ar*1.32,22),m,[h[0],h[1],h[2]-c.ar],[1,.95,1.05]));});}
  function belt(c,m,y,r){return M(bake(G.tor(c.pr(y*c.Hb)+.02,r||.035,0,48),null,[1,.92,1.5]),m,[0,y*c.Hb,0],null,[PI/2,0,0]);}
  function hold(c,o,rot){if(c.look.a&&c.look.a.hand)return;c.hold=1;var h=c.arms[1].userData.hand;var q=grp([h[0],h[1],h[2]]);q.add(o);q.rotation.set(rot?rot[0]:.9,rot?rot[1]:0,rot?rot[2]:-.25);c.arms[1].add(q);(c.items=c.items||[]).push(q);}
  function hatless(c){return !(c.look.a&&c.look.a.hat);}
  function outfit(id,c,look){var f=FIT[id];if(!f)return;var q=look.fc||f.c;f.build(c,q[0],q[1]);}

  PET3.FIT=FIT; window.PET3X={patt:patt,C:C,face3:face3,Q:Q,L:L,cc:cc,mix:mix,ss:ss,bake:bake,ball:ball,merge:merge,skin:skin,FIT:FIT,shellOf:shellOf,cloth:cloth,metal:metal,sleeve:sleeve,boots:boots,gloves:gloves,belt:belt,hold:hold,hatless:hatless};
})();
