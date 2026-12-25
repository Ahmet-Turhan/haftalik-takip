// Maskotun evi: yan yana altı oda, hepsi kodla modellenir (pets*.js'in ardından yüklenir).
// PETH(stage,opt) -> ev. Odalar soldan sağa: w giyinme, y yatak, s salon, k mutfak, b banyo, o bahçe.
(function(){
  if(!window.PET3||!window.PET3X)return; var H=PET3.h,X=PET3X,T=H.T,G=H.G,mat=H.mat,grp=H.grp,M=H.M,V=H.V,PI=Math.PI,S1=Math.sin,C1=Math.cos,AB=Math.abs;
  var W=5.6,HW=6.2,ZB=-2.3,LANE=.42,FOV=30,TAN=Math.tan(FOV*PI/360);
  var ORD=["w","y","s","k","b","o"],CX={w:-2*W,y:-W,s:0,k:W,b:2*W,o:2*W+W/2+7.8};
  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
  function ease(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;}
  function hx(c){return new T.Color(c);}
  function shade(c,k){var q=hx(c);if(k<0)q.lerp(hx("#1B1A3A"),-k);else q.lerp(hx("#ffffff"),k);return "#"+q.getHexString();}
  var MC={}; function mt(c,r,o){var k=c+"|"+(r||"")+(o?JSON.stringify(o):"");if(MC[k])return MC[k];var m=mat(c,Object.assign({r:r==null?.72:r,e:.7},o||{}));m.userData={};return MC[k]=m;}
  function tex(w,h,f,rx,ry){var c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry||rx);}return t;}
  function tm(t,o){return new T.MeshStandardMaterial(Object.assign({map:t,roughness:.92,envMapIntensity:.62},o||{}));}
  function seed(n){return function(){n=(n*16807)%2147483647;return n/2147483647;};}
  function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
  // aynı malzemeli duran parçaları tek ağda topla
  function Rm(x){this.g=grp([x,0,0]);this.b={};}
  Rm.prototype.a=function(g,m,p,s,r){var k=m.uuid;(this.b[k]=this.b[k]||{m:m,l:[]}).l.push(X.bake(g,p,s,r));return this;};
  Rm.prototype.box=function(w,h,d,r,m,p,rot){return this.a(G.rbox(w,h,d,r),m,p,null,rot);};
  Rm.prototype.done=function(){for(var k in this.b){var q=this.b[k],x=new T.Mesh(X.merge(q.l),q.m);x.castShadow=!q.m.transparent;x.receiveShadow=true;this.g.add(x);}this.b=null;return this.g;};
  function wall(R,f,w){w=w||W;var m=new T.Mesh(new T.PlaneGeometry(w,HW),tm(tex(Math.round(w*150),Math.round(HW*150),function(x,a,b){f(x,a,b);
      var g=x.createLinearGradient(0,b*.72,0,b);g.addColorStop(0,"rgba(30,20,60,0)");g.addColorStop(1,"rgba(30,20,60,.2)");x.fillStyle=g;x.fillRect(0,0,a,b);[0,1].forEach(function(k){var q=x.createLinearGradient(k?a:0,0,k?a-120:120,0);q.addColorStop(0,"rgba(30,20,60,.2)");q.addColorStop(1,"rgba(30,20,60,0)");x.fillStyle=q;x.fillRect(0,0,a,b);});
      var u=x.createLinearGradient(0,0,0,b*.3);u.addColorStop(0,"rgba(30,20,60,.16)");u.addColorStop(1,"rgba(30,20,60,0)");x.fillStyle=u;x.fillRect(0,0,a,b);})));m.position.set(0,HW/2,ZB);m.receiveShadow=true;R.g.add(m);return m;}
  function floor(R,f,w,d){w=w||W;d=d||14;var m=new T.Mesh(new T.PlaneGeometry(w,d),tm(tex(Math.round(w*118),Math.round(d*118),function(x,a,b){f(x,a,b);var g=x.createLinearGradient(0,0,0,b*.2);g.addColorStop(0,"rgba(30,16,50,.32)");g.addColorStop(1,"rgba(30,16,50,0)");x.fillStyle=g;x.fillRect(0,0,a,b);}),{roughness:.7,envMapIntensity:.55}));m.rotation.x=-PI/2;m.position.set(0,0,ZB+d/2);m.receiveShadow=true;R.g.add(m);return m;}
  function planks(c1,c2,sd){return function(x,w,h){var r=seed(sd||9),ph=46,y,i;x.fillStyle=c1;x.fillRect(0,0,w,h);for(y=0,i=0;y<h;y+=ph,i++){var u=-r()*240;while(u<w){var l=190+r()*170;x.fillStyle=shade(c1,(r()-.5)*.16);x.fillRect(u,y,l,ph);x.strokeStyle=c2;x.globalAlpha=.16;x.lineWidth=1.6;for(var q=0;q<3;q++){var yy=y+8+r()*(ph-16);x.beginPath();x.moveTo(u+10,yy);x.bezierCurveTo(u+l*.3,yy+6*r(),u+l*.6,yy-6*r(),u+l-10,yy);x.stroke();}x.globalAlpha=.55;x.lineWidth=2.2;x.strokeRect(u,y,l,ph);x.globalAlpha=1;u+=l;}}};}
  function tiles(a,b,g,n){return function(x,w,h){var s=w/n,i,j;for(j=0;j*s<h;j++)for(i=0;i<n;i++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*s,j*s,s,s);var q=x.createLinearGradient(i*s,j*s,i*s+s,j*s+s);q.addColorStop(0,"rgba(255,255,255,.22)");q.addColorStop(.6,"rgba(255,255,255,0)");x.fillStyle=q;x.fillRect(i*s,j*s,s,s);x.strokeStyle=g;x.lineWidth=4;x.strokeRect(i*s,j*s,s,s);}};}
  function skirt(R,c,w){R.box(w||W,.26,.09,.03,mt(c||"#FFFFFF",.6),[0,.13,ZB+.05]);}
  function pillar(R,side,c){R.box(.2,HW,2.1,.05,mt(c||"#FFF7EC",.8),[side*W/2,HW/2,ZB+1]);R.box(.27,.3,2.16,.05,mt("#FFFFFF",.6),[side*W/2,.15,ZB+1]);}
  function lath(p,n){return G.lathe(G.curve(p),n||28);}
  function plant(R,x,z,s,pc){var g=mt("#3FA86B",.6),g2=mt("#5CC285",.6),r=seed(5+x*7|0);R.a(lath([[0,0],[.2,0],[.27,.34],[.29,.42],[.22,.42],[.2,.34],[0,.33]]),mt(pc||"#FF8A6B",.6),[x,0,z],s);for(var i=0;i<9;i++){var a=i*2.4,l=.5+r()*.45;R.a(H.leafG(),i%2?g:g2,[x+C1(a)*.05*s,.36*s,z+S1(a)*.05*s],[.3*s,l*s,.3*s],[S1(a)*.75,0,-C1(a)*.75]);}}
  function frame(R,x,y,w,h,c,f){R.box(w+.14,h+.14,.07,.04,mt(c,.5),[x,y,ZB+.05]);var m=new T.Mesh(new T.PlaneGeometry(w,h),tm(tex(256,Math.round(256*h/w),f)));m.position.set(x,y,ZB+.1);R.g.add(m);}
  function curtain(R,x,y,w,h,c,n){n=n||5;for(var i=0;i<n;i++)R.a(G.cap(w/n*.62,h-.1),mt(c,.9),[x-w/2+w*(i+.5)/n,y,ZB+.16+(i%2)*.04],[1,1,.6]);}
  function win(R,x,y,w,h,view,c){
    var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:view}));m.position.set(x,y,ZB+.02);R.g.add(m); var f=mt(c||"#FFFFFF",.45),t=.11;
    R.box(w+t*2,t,.16,.04,f,[x,y+h/2+t/2,ZB+.06]).box(w+t*2+.16,t*1.3,.3,.05,f,[x,y-h/2-t/2,ZB+.12]).box(t,h,.16,.04,f,[x-w/2-t/2,y,ZB+.06]).box(t,h,.16,.04,f,[x+w/2+t/2,y,ZB+.06]).box(t*.7,h,.09,.02,f,[x,y,ZB+.05]).box(w,t*.7,.09,.02,f,[x,y,ZB+.05]); return m;
  }
  /* ---------- gökyüzü: günün saatine göre ---------- */
  function skyOf(h){return h<5||h>=21?["#0E1238","#2B2F6E","#4A4A96",1]:h<7?["#6E7FC9","#F7B7A3","#FFE0B0",0]:h<17?["#4FB3F5","#A5DCFF","#E9F7FF",0]:h<19.5?["#5A6BC8","#FF9E7A","#FFD79A",0]:["#1D2258","#5B4A97","#C7729B",1];}
  function paintSky(x,w,h,hr){
    var c=skyOf(hr),g=x.createLinearGradient(0,0,0,h),r=seed(77),i;g.addColorStop(0,c[0]);g.addColorStop(.62,c[1]);g.addColorStop(1,c[2]);x.fillStyle=g;x.fillRect(0,0,w,h);
    if(c[3]){x.fillStyle="#fff";for(i=0;i<70;i++){x.globalAlpha=.3+r()*.7;x.beginPath();x.arc(r()*w,r()*h*.62,.8+r()*1.8,0,7);x.fill();}x.globalAlpha=1;x.fillStyle="#FFF1C4";x.beginPath();x.arc(w*.74,h*.2,h*.07,0,7);x.fill();x.fillStyle=c[0];x.beginPath();x.arc(w*.74+h*.032,h*.2-h*.018,h*.06,0,7);x.fill();}
    else{x.fillStyle="#FFF3B8";x.beginPath();x.arc(w*.76,h*.2,h*.075,0,7);x.fill();x.globalAlpha=.3;x.beginPath();x.arc(w*.76,h*.2,h*.12,0,7);x.fill();x.globalAlpha=1;for(i=0;i<5;i++){var a=w*(.08+i*.21),b=h*(.12+r()*.24),s=h*(.03+r()*.025);x.fillStyle="rgba(255,255,255,.85)";[[0,0,1.2],[1.3,.2,1],[-1.3,.25,.9],[.5,-.7,1],[2.3,.45,.6],[-2.2,.5,.55]].forEach(function(q){x.beginPath();x.arc(a+q[0]*s,b+q[1]*s,q[2]*s,0,7);x.fill();});}}
    return c[3];
  }
  function hills(x,w,h,n){[["#8ED59A","#4B5A9C",.7,.05,1.2],["#6BC481","#38488A",.8,.06,2.1]].forEach(function(q,i){x.fillStyle=n?q[1]:q[0];x.beginPath();x.moveTo(0,h);for(var u=0;u<=w;u+=8)x.lineTo(u,h*(q[2]-S1(u/w*PI*q[4]*2+i*1.3)*q[3]));x.lineTo(w,h);x.fill();});}

  /* ================= ODALAR ================= */
  var B={};
  B.s=function(R,o){
    var c=o.wall||"#BFE3FF";
    wall(R,function(x,w,h){x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle="rgba(255,255,255,.3)";for(var i=0;i<w;i+=84)x.fillRect(i,0,42,h);var y=h*.735;x.fillStyle="#fff";x.fillRect(0,y,w,h-y);x.fillStyle=shade(c,.55);for(i=16;i<w;i+=118){rr(x,i,y+26,96,h-y-92,10);x.fill();}x.fillStyle=shade(c,-.12);x.fillRect(0,y-9,w,5);});
    floor(R,planks("#D9A06A","#7B4522",3)); skirt(R); pillar(R,1);
    o.V.view=win(R,-.72,3.02,2.05,1.65,o.view||tex(512,412,function(x,w,h){hills(x,w,h,paintSky(x,w,h,o.hour));}));
    var cu=shade(c,-.16)==="#x"?"":"#FF8F7A"; curtain(R,-2.02,2.86,.62,2.5,cu,4);curtain(R,.58,2.86,.62,2.5,cu,4);R.a(G.cyl(.045,.045,3.5,14),mt("#C98B4A",.5),[-.72,4.16,ZB+.2],null,[0,0,PI/2]);[-2.5,1.06].forEach(function(x){R.a(G.sph(.09,16),mt("#C98B4A",.5),[x,4.16,ZB+.2]);});
    // koltuk
    var k=mt("#3FB6A8",.85),k2=mt("#57C9BC",.85); R.box(2.7,.5,1,.2,k,[-.85,.42,-1.62]).box(2.7,1.05,.42,.2,k,[-.85,.86,-2.0]).box(.4,.8,1.02,.19,k,[-2.2,.56,-1.6]).box(.4,.8,1.02,.19,k,[.5,.56,-1.6]).box(1.1,.24,.86,.12,k2,[-1.42,.72,-1.5]).box(1.1,.24,.86,.12,k2,[-.28,.72,-1.5]);
    R.box(.62,.6,.24,.12,mt("#FFD05B",.9),[-1.75,1.08,-1.62],[-.25,.2,.18]).box(.6,.6,.24,.12,mt("#FF7FA0",.9),[-.02,1.06,-1.62],[-.25,-.25,-.15]);
    [[-2.1,-1.25],[.4,-1.25]].forEach(function(q){R.a(G.cyl(.06,.045,.2,12),mt("#8A5A36",.6),[q[0],.1,q[1]]);});
    // oyun makinesi
    var a=mt("#6C4DF0",.4),a2=mt("#FF5C93",.4); R.box(1.06,2.5,.78,.12,a,[1.6,1.27,-1.82]).box(1.1,.3,.9,.08,a2,[1.6,2.56,-1.76]).box(1.04,.16,.55,.06,a2,[1.6,1.24,-1.3],[.22,0,0]);
    var sc=new T.Mesh(new T.PlaneGeometry(.82,.72),new T.MeshBasicMaterial({map:tex(256,224,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#1A1147");g.addColorStop(1,"#4A2AA8");x.fillStyle=g;x.fillRect(0,0,w,h);["#FF5C93","#FFD23F","#46E0FF","#7CF07A"].forEach(function(c2,i){x.fillStyle=c2;rr(x,26+i*54,h-70+(i%2)*14,40,40,10);x.fill();});x.fillStyle="#fff";x.beginPath();x.moveTo(108,42);x.lineTo(158,72);x.lineTo(108,102);x.closePath();x.fill();})}));sc.position.set(1.6,1.86,-1.42);sc.rotation.x=-.1;R.g.add(sc);R.box(.94,.84,.05,.06,mt("#241552",.4),[1.6,1.86,-1.46],[-.1,0,0]);
    R.a(G.cyl(.025,.025,.22,10),mt("#2B2B3A",.4),[1.38,1.4,-1.26]);R.a(G.sph(.075,16),mt("#FF4A55",.25),[1.38,1.53,-1.26]);[["#FFD23F",1.64],["#46E0FF",1.81]].forEach(function(q){R.a(G.cyl(.055,.055,.05,16),mt(q[0],.3),[q[1],1.35,-1.2],null,[.22,0,0]);});
    // halı, abajur, bitki, resim
    rug(R,"#FF9DBE","#FFFFFF",0,.75,1.72); lampF(R,-2.42,-1.5); plant(R,1.02,-1.98,1.05,"#FFB347");
    frame(R,1.6,3.72,.95,.95,"#FFFFFF",function(x,w,h){x.fillStyle="#FFE3EC";x.fillRect(0,0,w,h);x.fillStyle="#FF5C93";x.beginPath();x.moveTo(w/2,h*.78);x.bezierCurveTo(w*.05,h*.45,w*.25,h*.12,w/2,h*.36);x.bezierCurveTo(w*.75,h*.12,w*.95,h*.45,w/2,h*.78);x.fill();});
    o.hot("games",1.6,1.4,-1.4,1.1,2.6);
  };
  function rug(R,c,c2,x,z,r){R.a(G.cyl(r,r,.035,64),mt(c,.98),[x,.018,z]);R.a(G.tor(r*.82,.035,0,64),mt(c2,.98),[x,.036,z],[1,1,.35],[PI/2,0,0]);}
  function lampF(R,x,z){R.a(G.cyl(.24,.27,.06,28),mt("#8A5A36",.5),[x,.03,z]).a(G.cyl(.03,.03,2.2,12),mt("#8A5A36",.5),[x,1.1,z]).a(lath([[.18,.5],[.4,0]],28),mt("#FFE9B0",.8,{glow:"#FFC861",gi:.35,side:1}),[x,2.1,z]);}
  B.k=function(R,o){
    wall(R,function(x,w,h){x.fillStyle="#FFF0CF";x.fillRect(0,0,w,h);var y=h*.52,s=46,i,j;x.fillStyle="#FFE2A6";for(i=0;i<w;i+=60)for(j=0;j<y;j+=60){x.beginPath();x.arc(i+(j/60%2)*30+15,j+15,5,0,7);x.fill();}for(j=y;j<h;j+=s)for(i=0;i<w;i+=s){x.fillStyle=((i+j-y)/s|0)%3?"#FFFFFF":"#D9F3EC";x.fillRect(i,j,s,s);x.strokeStyle="#E4DCC8";x.lineWidth=3;x.strokeRect(i,j,s,s);}x.fillStyle="#FF9A62";x.fillRect(0,y-8,w,8);});
    floor(R,tiles("#F4B27E","#FFE7CC","#E9A06B",7)); skirt(R); pillar(R,1,"#FFF7EC");
    var b=mt("#4CC2AE",.55),t=mt("#FFF8EC",.35),kn=mt("#FFC94D",.3),d=mt("#3AA896",.55);
    R.box(3.75,1.02,.8,.06,b,[-.86,.56,-1.88]).box(3.86,.12,.92,.05,t,[-.86,1.13,-1.85]).box(3.7,.12,.7,.03,mt("#2F7F73",.8),[-.86,.06,-1.86]);
    [-2.3,-.55,.32].forEach(function(x){R.box(.72,.74,.05,.05,d,[x,.58,-1.47]);R.a(G.sph(.05,14),kn,[x+.25,.7,-1.42]);});
    // fırın ve ocak
    R.box(.88,.86,.06,.06,mt("#F5F7FB",.3),[-1.42,.58,-1.47]).box(.62,.4,.04,.05,mt("#2C3148",.15),[-1.42,.5,-1.43]);R.a(G.cyl(.03,.03,.6,12),mt("#B9C1D2",.25),[-1.42,.8,-1.4],null,[0,0,PI/2]);[-1.66,-1.18].forEach(function(x){R.a(G.cyl(.17,.17,.03,24),mt("#2C3148",.4),[x,1.2,-1.85]);});
    R.a(lath([[0,0],[.23,0],[.25,.05],[.25,.3],[.22,.3],[.22,.06],[0,.06]]),mt("#FF6B57",.35),[-1.66,1.22,-1.85]);R.a(G.cyl(.24,.24,.03,28),mt("#FF8B78",.35),[-1.66,1.54,-1.85]);R.a(G.sph(.045,12),mt("#2C3148",.4),[-1.66,1.59,-1.85]);
    // evye
    R.box(.8,.05,.5,.04,mt("#C9D2E0",.25,{m:.3}),[.05,1.19,-1.85]).box(.66,.03,.38,.04,mt("#8F9CB2",.4),[.05,1.215,-1.85]);R.a(G.tube([[.05,1.2,-2.1],[.05,1.62,-2.1],[.05,1.72,-1.95],[.05,1.6,-1.84]],.035),mt("#C9D2E0",.2,{m:.4}));
    win(R,-.35,3.2,1.35,1.1,o.sky(300,244),"#FFFFFF");[-1.14,.44].forEach(function(x){curtain(R,x,3.24,.32,1.35,"#FF7F6B",3);});
    // raf
    [[-2.05,3.1],[-2.05,2.35]].forEach(function(q){R.box(1.2,.08,.36,.03,mt("#C98B4A",.6),[q[0],q[1],-2.1]);});[["#FF7F6B",-2.45,.28],["#FFC93C",-2.15,.34],["#7C6BF0",-1.85,.24]].forEach(function(q){R.a(G.cyl(.12,.12,q[2],20),mt(q[0],.4),[q[1],3.14+q[2]/2,-2.1]);R.a(G.cyl(.125,.125,.05,20),t,[q[1],3.17+q[2],-2.1]);});[-2.4,-2.1,-1.8].forEach(function(x,i){R.a(lath([[0,0],[.08,0],[.13,.16],[.11,.16],[.07,.03],[0,.03]],20),mt(["#5B9BFF","#FF8FB1","#FFFFFF"][i],.3),[x,2.39,-2.1]);});
    // buzdolabı
    var f=mt("#FF7C6E",.28,{e:1});R.box(1.15,2.9,.92,.16,f,[1.6,1.52,-1.8]);R.box(1.02,.04,.03,.01,mt("#D85A4E",.4),[1.6,2.08,-1.33]);[2.32,1.6].forEach(function(y,i){R.a(G.cap(.035,i?.6:.3),mt("#EFF3FA",.2,{m:.4}),[1.2,y,-1.27]);});R.box(.24,.2,.03,.02,mt("#FFE07A",.7),[1.78,2.5,-1.32],[0,0,.1]).box(.2,.2,.03,.02,mt("#9AE0C8",.7),[1.5,1.62,-1.32],[0,0,-.12]);
    // tavan lambası
    R.a(G.cyl(.015,.015,1.5,8),mt("#5B4A44",.6),[0,HW-.75,-.6]).a(lath([[.1,.34],[.2,.3],[.5,.02],[.52,0]],32),mt("#FF7F6B",.4,{side:1}),[0,4.2,-.6]).a(G.sph(.13,16),mt("#FFF3C4",.4,{glow:"#FFD98A",gi:.9}),[0,4.24,-.6]);
    // masa
    var tb=grp([0,0,1.2]);R.g.add(tb);var q=new Rm(0);q.a(G.cyl(.78,.78,.09,56),mt("#E7A565",.5),[0,.6,0]).a(G.cyl(.74,.68,.05,48),mt("#C98244",.6),[0,.54,0]).a(G.cyl(.09,.12,.5,20),mt("#C98244",.6),[0,.28,0]).a(lath([[0,.12],[.12,.11],[.42,.02],[.44,0]],32),mt("#C98244",.6),[0,0,0]).a(lath([[0,0],[.2,0],[.34,.05],[.33,.07],[.2,.03],[0,.03]],36),mt("#FFFFFF",.25),[0,.65,.12]).a(lath([[0,0],[.09,0],[.12,.2],[.1,.2],[.08,.02],[0,.02]],24),mt("#5B9BFF",.3),[.48,.65,.0]);tb.add(q.done());o.V.table=tb;
    o.hot("fridge",1.6,1.5,-1.4,1.15,2.9);
  };
  B.b=function(R,o){
    wall(R,function(x,w,h){var y=h*.44,s=60,i,j;x.fillStyle="#D9F3FF";x.fillRect(0,0,w,h);for(j=y;j<h+s;j+=s)for(i=-s;i<w+s;i+=s){var o2=0;x.fillStyle=["#8FD6F2","#9BDDF5","#86CFEE"][((i*7+j*3)/s|0)%3];x.fillRect(i+o2,j,s,s);x.strokeStyle="#EAF9FF";x.lineWidth=5;x.strokeRect(i+o2,j,s,s);x.fillStyle="rgba(255,255,255,.25)";x.fillRect(i+8,j+8,s*.35,5);}x.fillStyle="#fff";x.fillRect(0,y-14,w,16);x.fillStyle="rgba(255,255,255,.55)";[[80,90,18],[190,170,11],[330,80,14],[520,150,20],[690,90,12],[760,210,16]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();});});
    floor(R,tiles("#7CC4DD","#E4F6FC","#D2EDF6",8)); skirt(R); pillar(R,1,"#FFF7EC");
    var wt=mt("#FFFFFF",.18,{e:1.05}),ch=mt("#D3DBE8",.15,{m:.55,e:1.3}),pk=mt("#FF8FB8",.45),TX=-.62,TZ=-1.0;
    // küvet
    var tub=G.lathe(G.curve([[.0,.16],[.62,.17],[.9,.34],[1,.72],[1.03,.92]]).concat([[1.1,.95],[1.1,1.0],[1.0,1.02],[.95,.96],[.9,.72],[.8,.42],[.55,.28],[0,.27]]),56);
    R.a(tub,wt,[TX,0,TZ],[1.42,1,.86]);R.a(G.lathe(G.curve([[.66,.2],[.92,.4],[1.005,.66]]),56),pk,[TX,-.02,TZ],[1.435,1,.88]);[[-1,.5],[1,.5],[-1,-.5],[1,-.5]].forEach(function(q){R.a(G.sph(.12,16),mt("#FFC94D",.25,{m:.3}),[TX+q[0]*.86,.1,TZ+q[1]*.8]);});
    var wa=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshStandardMaterial({color:hx("#6CCBF2").convertSRGBToLinear(),transparent:true,opacity:.82,roughness:.12,envMapIntensity:1.4}));wa.rotation.x=-PI/2;wa.scale.set(1.36,.82,1);wa.position.set(TX,.74,TZ);R.g.add(wa);o.V.water=wa;
    // duş
    R.a(G.tube([[TX-1.15,.9,-2.1],[TX-1.15,3.6,-2.1],[TX-1.0,3.95,-2.0],[TX-.3,4.0,-1.4]],.05),ch).a(lath([[0,.12],[.09,.1],[.34,.02],[.34,0],[0,0]],32),ch,[TX-.2,3.88,-1.32],null,[.25,0,.1]);R.a(G.tube([[TX+.95,1.02,-1.72],[TX+.95,1.35,-1.72],[TX+.8,1.4,-1.6],[TX+.78,1.22,-1.55]],.06),ch);[-.18,.18].forEach(function(d){R.a(G.sph(.075,14),mt(d<0?"#5B9BFF":"#FF6B6B",.3),[TX+.95+d,1.12,-1.7]);});
    // perde
    R.a(G.cyl(.035,.035,1.2,12),ch,[TX-1.62,4.35,-1.1],null,[PI/2,0,0]);for(var i=0;i<5;i++)R.a(G.cap(.13,3.1),mt("#FFB3CF",.8),[TX-1.62,2.7,-1.62+i*.22],[.5,1,1]);
    // ördek
    var dk=grp([TX+1.12,1.02,TZ+.42]);dk.add(M(G.sph(.15,20),mt("#FFD23F",.4),[0,.1,0],[1.2,.85,1]));dk.add(M(G.sph(.1,18),mt("#FFD23F",.4),[.1,.27,0]));dk.add(M(G.cone(.045,.1,12),mt("#FF8A2B",.4),[.22,.26,0],[1,1,.8],[0,0,-PI/2]));[-1,1].forEach(function(k){dk.add(M(G.sph(.016,8),mt("#1C1D2B",.2),[.17,.3,k*.05]));});R.g.add(dk);o.V.duck=dk;
    // klozet
    var KX=1.5,KZ=-1.45;R.a(G.lathe(G.curve([[0,0],[.3,.0],[.3,.1],[.2,.25],[.24,.42],[.4,.6],[.42,.68]]).concat([[.36,.7],[.3,.6],[0,.42]]),40),wt,[KX,0,KZ],[1,1,1.2]).a(G.tor(.35,.065,0,40),pk,[KX,.71,KZ],[1,1.2,1],[PI/2,0,0]).box(.86,.72,.34,.1,wt,[KX,1.05,-2.08]).box(.92,.1,.4,.05,wt,[KX,1.44,-2.06]);R.a(G.cyl(.07,.07,.05,18),ch,[KX,1.5,-2.06]);
    R.a(G.cyl(.14,.14,.24,24),mt("#FFFFFF",.95),[2.28,1.1,-2.1],null,[0,0,PI/2]).a(G.cyl(.04,.04,.4,10),ch,[2.28,1.1,-2.1],null,[0,0,PI/2]);
    // ecza dolabı
    R.box(1.0,1.0,.3,.1,mt("#FFFFFF",.35),[KX,2.72,-2.12]).box(.86,.86,.04,.08,mt("#EAF6FF",.12,{e:1.5}),[KX,2.72,-1.95]).box(.36,.12,.05,.03,mt("#FF5C6E",.4),[KX,2.72,-1.9]).box(.12,.36,.05,.03,mt("#FF5C6E",.4),[KX,2.72,-1.9]);
    rug(R,"#FFD3E2","#FF8FB8",.45,.72,1.02);
    // havlu
    R.a(G.cyl(.03,.03,.7,10),ch,[.62,2.6,-2.16],null,[0,0,PI/2]).box(.5,.8,.08,.04,mt("#FFD05B",.95),[.62,2.24,-2.12]).box(.5,.1,.09,.03,mt("#FFFFFF",.95),[.62,1.98,-2.115]);
    o.hot("tub",TX,.6,TZ+.8,2.6,1.1);o.hot("toilet",KX,.8,KZ+.4,.95,1.6);o.hot("cabinet",KX,2.72,-1.9,1,1);
  };
  B.y=function(R,o){
    wall(R,function(x,w,h){var g=x.createLinearGradient(0,0,0,h),r=seed(31),i;g.addColorStop(0,"#7E74DE");g.addColorStop(1,"#B7A9F5");x.fillStyle=g;x.fillRect(0,0,w,h);for(i=0;i<46;i++){x.globalAlpha=.25+r()*.4;x.fillStyle=i%4?"#fff":"#FFE59A";var a=r()*w,b=r()*h*.72,s=4+r()*6;x.beginPath();for(var j=0;j<10;j++){var q=PI/2+j*PI/5,l=j%2?s*.45:s;x[j?"lineTo":"moveTo"](a+C1(q)*l,b+S1(q)*l);}x.fill();}x.globalAlpha=1;});
    floor(R,function(x,w,h){x.fillStyle="#6E62C4";x.fillRect(0,0,w,h);var r=seed(8);for(var i=0;i<5200;i++){x.fillStyle=r()>.5?"rgba(255,255,255,.06)":"rgba(20,10,60,.08)";x.fillRect(r()*w,r()*h,3,3);}}); skirt(R,"#E9E3FF"); pillar(R,1,"#F3EEFF");
    win(R,-1.5,3.25,1.25,1.55,o.sky(280,347),"#FFFFFF");[-2.28,-.72].forEach(function(x){curtain(R,x,3.15,.34,2.3,"#FFC25B",3);});R.a(G.cyl(.04,.04,2.3,12),mt("#E9E3FF",.5),[-1.5,4.36,ZB+.2],null,[0,0,PI/2]);
    var bx=.95,wd=mt("#C9824A",.55),wh=mt("#FFFFFF",.9);
    // yatak
    R.box(2.5,1.9,.24,.4,wd,[bx,1.05,-2.12]).box(2.1,1.35,.1,.3,mt("#E3A267",.6),[bx,1.15,-1.97]).box(2.36,.42,2.75,.14,wd,[bx,.36,-.78]).box(2.2,.34,2.6,.16,wh,[bx,.62,-.8]).box(2.4,.75,.2,.2,wd,[bx,.5,.62]);[[-1,.55],[1,.55]].forEach(function(q){R.a(G.sph(.13,18),mt("#FFC94D",.35),[bx+q[0]*1.12,.95,.62]);});
    R.box(1.5,.52,.62,.25,wh,[bx,.98,-1.68],[-.55,0,0]);
    // yorgan (canlı)
    var N=26,bg=new T.PlaneGeometry(2.32,2.05,N,N),bm=tm(tex(256,256,function(x,w,h){x.fillStyle="#FF8FB1";x.fillRect(0,0,w,h);x.fillStyle="#FFB7CD";for(var i=0;i<4;i++)for(var j=0;j<4;j++){x.beginPath();x.arc(i*64+(j%2)*32+16,j*64+32,13,0,7);x.fill();}x.fillStyle="#fff";x.fillRect(0,0,w,26);}),{side:T.DoubleSide,roughness:.95}),bk=new T.Mesh(bg,bm);bk.castShadow=bk.receiveShadow=true;bk.position.set(bx,0,0);R.g.add(bk);
    var pos=bg.attributes.position,uv=[];for(var i=0;i<pos.count;i++)uv.push([pos.getX(i),(1.025-pos.getY(i))/2.05]);
    o.V.blanket=function(k,h,wd2){for(var i=0;i<pos.count;i++){var u=uv[i][0],v=uv[i][1],e=Math.max(0,AB(u)-1.05),z=.42-(1-v)*(.35+1.15*k),b=h*k*Math.exp(-Math.pow(u/wd2,4))*Math.pow(Math.max(0,1-v),.5)*Math.min(1,(1-v)*5);pos.setXYZ(i,u-(u>0?1:-1)*e*.5,.83+b+S1(u*7+v*5)*.012-e*2.2,z);}pos.needsUpdate=true;bg.computeVertexNormals();};o.V.blanket(0,0,.6);
    // komodin ve lamba
    R.box(.8,.72,.66,.1,wd,[-.72,.4,-1.85]).box(.62,.24,.04,.04,mt("#E3A267",.6),[-.72,.5,-1.5]);R.a(G.sph(.045,12),mt("#FFC94D",.3),[-.72,.5,-1.46]);R.a(lath([[0,0],[.17,0],[.18,.04],[.06,.1],[.05,.4],[0,.4]],24),mt("#FF8FB1",.4),[-.72,.77,-1.85]);
    var lm=new T.Mesh(lath([[.17,.4],[.33,0]],28),mat("#FFE59A",{r:.8,glow:"#FFC24D",gi:1,side:1}));lm.position.set(-.72,1.1,-1.85);R.g.add(lm);o.V.lamp=lm.material;
    // ayıcık, yıldızlar, resim
    var br=mt("#B97A48",.95),b2=mt("#E9C39A",.95);R.a(G.sph(.24,20),br,[-2.25,.3,-1.7],[1,1.05,.9]).a(G.sph(.2,20),br,[-2.25,.68,-1.68]).a(G.sph(.08,14),b2,[-2.25,.64,-1.5]).a(G.sph(.13,16),b2,[-2.25,.3,-1.52],[1,1.1,.5]);[-1,1].forEach(function(k){R.a(G.sph(.08,14),br,[-2.25+k*.16,.85,-1.7]).a(G.sph(.1,14),br,[-2.25+k*.18,.12,-1.48],[1,.8,1.4]).a(G.sph(.08,14),br,[-2.25+k*.25,.38,-1.6],[.8,1.4,.8]).a(G.sph(.02,8),mt("#1C1D2B",.2),[-2.25+k*.07,.72,-1.49]);});
    for(i=0;i<7;i++){var a=-1+i/3,y=4.95-(1-a*a)*.42,st=G.shape(H.star5(.15,.07),.03,.02);R.a(st,mt(["#FFE59A","#FF9DBE","#9AE6FF"][i%3],.4,{glow:["#FFC24D","#FF6FA0","#46C8FF"][i%3],gi:.3}),[bx+a*1.25,y,-2.05]);}
    rug(R,"#FFC2D4","#FF8FB1",-.95,.62,.98);
    frame(R,bx,3.35,1.1,.85,"#FFFFFF",function(x,w,h){x.fillStyle="#232A66";x.fillRect(0,0,w,h);x.fillStyle="#FFE59A";x.beginPath();x.arc(w*.5,h*.5,h*.3,0,7);x.fill();x.fillStyle="#232A66";x.beginPath();x.arc(w*.58,h*.43,h*.26,0,7);x.fill();x.fillStyle="#fff";[[40,40],[210,60],[60,150],[200,160]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],4,0,7);x.fill();});});
    o.hot("bed",bx,.9,.2,2.3,1.4);o.hot("lamp",-.72,1.1,-1.5,.8,1.1);
  };
  B.w=function(R,o){
    wall(R,function(x,w,h){x.fillStyle="#FFD9E4";x.fillRect(0,0,w,h);x.strokeStyle="#FFC3D5";x.lineWidth=7;for(var i=-h;i<w;i+=88){x.beginPath();x.moveTo(i,0);x.lineTo(i+h,h);x.stroke();x.beginPath();x.moveTo(i+h,0);x.lineTo(i,h);x.stroke();}var y=h*.76;x.fillStyle="#FFF6EE";x.fillRect(0,y,w,h-y);x.fillStyle="#F0B27E";x.fillRect(0,y-8,w,8);});
    floor(R,planks("#EBC08E","#A66B38",21)); skirt(R); pillar(R,1); pillar(R,-1);
    var wd=mt("#FFFFFF",.45),dk=mt("#F3A9C0",.5),gd=mt("#FFC94D",.25,{m:.35}),X0=-1.05;
    // gardırop
    R.box(2.1,.16,.86,.04,wd,[X0,.1,-1.84]).box(2.2,.18,.94,.06,wd,[X0,3.46,-1.82]).box(.1,3.3,.84,.03,wd,[X0-1.02,1.75,-1.84]).box(.1,3.3,.84,.03,wd,[X0+1.02,1.75,-1.84]).box(2.04,3.3,.06,.02,mt("#C77F9A",.8),[X0,1.75,-2.24]);R.a(G.cyl(.035,.035,2,12),gd,[X0,2.95,-1.85],null,[0,0,PI/2]);
    ["#5B9BFF","#FFD05B","#46C98B","#FF6B6B","#8B6CF0","#FF9A4A"].forEach(function(c,i){var x=X0-.8+i*.32;R.box(.24,.78+((i*37)%3)*.1,.5,.09,mt(c,.9),[x,2.35,-1.85]);R.a(G.tor(.05,.012,PI*1.4,14),gd,[x,2.86,-1.85]);});R.box(1.9,.06,.7,.02,wd,[X0,.95,-1.86]);[["#FF6B6B",-.6],["#5B9BFF",0],["#FFD05B",.6]].forEach(function(q){R.box(.42,.28,.5,.06,mt(q[0],.7),[X0+q[1],1.13,-1.86]);R.box(.46,.08,.54,.03,mt("#FFFFFF",.6),[X0+q[1],1.3,-1.86]);});[-.55,.55].forEach(function(k){R.a(G.sph(.15,16),mt("#8B6CF0",.4),[X0+k-.12,.3,-1.62],[.8,.6,1.5]).a(G.sph(.15,16),mt("#8B6CF0",.4),[X0+k+.14,.3,-1.62],[.8,.6,1.5]);});
    o.V.doors=[-1,1].map(function(k){var h=grp([X0+k*1.04,1.76,-1.4]),q=new Rm(0);q.box(1.0,3.2,.07,.05,dk,[-k*.5,0,0]).box(.72,1.25,.04,.05,mt("#FBD3DF",.5),[-k*.5,.78,.05]).box(.72,1.25,.04,.05,mt("#FBD3DF",.5),[-k*.5,-.72,.05]).a(G.sph(.06,14),gd,[-k*.88,0,.09]);h.add(q.done());R.g.add(h);return h;});
    // ayna
    var mx=1.62;R.a(G.sph(1,40),gd,[mx,1.75,-1.55],[.72,1.32,.07],[-.1,0,0]).a(G.sph(1,40),new T.MeshStandardMaterial({color:hx("#CFE9FA").convertSRGBToLinear(),roughness:.04,metalness:.75,envMapIntensity:1.9}),[mx,1.76,-1.505],[.63,1.22,.05],[-.1,0,0]).box(.9,.1,.6,.05,gd,[mx,.06,-1.55]).a(G.cyl(.05,.05,.5,12),gd,[mx,.3,-1.58]);
    // podyum
    R.a(G.cyl(1.16,1.22,.14,64),mt("#FFFFFF",.35),[0,.07,.5]).a(G.cyl(1.02,1.02,.03,64),mt("#FF9DBE",.9),[0,.15,.5]);var bl=[];for(var i=0;i<16;i++){var a=i*PI/8;R.a(G.sph(.045,12),mt("#FFF3C4",.3,{glow:"#FFCF5A",gi:1}),[C1(a)*1.19,.09,.5+S1(a)*1.19]);}
    // şapka rafı ve flama
    R.box(1.5,.08,.4,.03,mt("#F0B27E",.6),[1.55,3.55,-2.08]);R.a(lath([[0,.34],[.2,.3],[.24,.06],[.24,0]],28),mt("#5B9BFF",.7),[1.2,3.6,-2.05]).a(G.cyl(.36,.36,.03,32),mt("#5B9BFF",.7),[1.2,3.61,-2.05]).a(G.cone(.2,.46,24),mt("#FF6B8B",.6),[1.85,3.83,-2.05]).a(G.sph(.06,12),mt("#FFFFFF",.9),[1.85,4.08,-2.05]);
    for(i=0;i<9;i++){var u=-1+i/4;R.a(G.shape(function(s){s.moveTo(-.16,.12);s.lineTo(.16,.12);s.lineTo(0,-.22);s.closePath();},.01,.01),mt(["#FF7F6B","#FFD05B","#5BC8AF","#8B9BFF"][i%4],.8),[u*2.4,4.75+u*u*.35,ZB+.1]);}
    plant(R,2.4,-1.2,.9,"#8B9BFF");
    o.hot("closet",X0,1.8,-1.4,2.1,3.4);
  };
  B.o=function(R,o){
    var WW=15.6,n=0,r=seed(12),i;
    var sky=new T.Mesh(new T.PlaneGeometry(30,12),new T.MeshBasicMaterial({map:tex(1536,524,function(x,w,h){n=paintSky(x,w,h,o.hour);hills(x,w,h,n);})}));sky.position.set(7.1,4.6,-6.5);R.g.add(sky);
    var gr=n?"#4C8F6B":"#7ED37A",fl=new T.Mesh(new T.PlaneGeometry(30,17),tm(tex(1024,512,function(x,w,h){x.fillStyle=gr;x.fillRect(0,0,w,h);for(i=0;i<2600;i++){x.strokeStyle=r()>.5?shade(gr,.1):shade(gr,-.09);x.lineWidth=2;var a=r()*w,b=r()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+(r()-.5)*6,b-6-r()*8);x.stroke();}for(i=0;i<90;i++){x.fillStyle=["#fff","#FFE07A","#FF9DBE"][i%3];x.beginPath();x.arc(r()*w,r()*h,2.6,0,7);x.fill();}}),{roughness:1}));fl.rotation.x=-PI/2;fl.position.set(7.15,0,1.9);fl.receiveShadow=true;R.g.add(fl);
    var w=mt("#FFFFFF",.7),br=mt("#A06A3E",.8);
    for(i=0;i<34;i++){var x=-WW/2+.4+i*.47;R.a(new T.BoxGeometry(.24,1.15,.08),w,[x,.6,-2.9]);R.a(G.cone(.17,.2,4),w,[x,1.26,-2.9],[1,1,.35],[0,PI/4,0]);}[.42,.88].forEach(function(y){R.box(WW,.12,.06,.03,w,[.1,y,-2.96]);});
    // evin dış duvarı
    R.box(.5,HW,2.6,.06,mt("#FFE3C4",.85),[-WW/2-.05,HW/2,-1.2]);
    // ağaçlar, çalılar, çiçekler
    [[-5.1,-4.2,1.25],[1.6,-4.4,1.05],[4.9,-4.3,1.35],[9,-4.2,1.2]].forEach(function(q,j){R.a(G.cyl(.16,.24,1.9,14),br,[q[0],.95,q[1]],q[2]);[[0,2.5,0,.95],[-.65,2.1,.1,.66],[.65,2.15,.05,.7],[.1,3.15,-.05,.66]].forEach(function(s,k){R.a(G.sph(s[3],20),mt(n?["#2F7F63","#3B9372"][k%2]:["#45B36B","#5CC97F"][k%2],.85),[q[0]+s[0]*q[2],s[1]*q[2],q[1]+s[2]],q[2]);});if(j===2)for(var a=0;a<6;a++)R.a(G.sph(.12,12),mt("#FF5C5C",.35),[q[0]+S1(a*2.3)*.7,3.1+C1(a*1.7)*.45,q[1]+1.15]);});
    [-6.8,-1.5,2.8,6.6].forEach(function(x,j){[[0,.3,.45],[.42,.22,.34],[-.42,.24,.36]].forEach(function(s){R.a(G.sph(s[2],16),mt(n?"#37856A":"#54BE77",.9),[x+s[0],s[1],-2.45]);});});
    for(i=0;i<22;i++){var fx=-WW/2+.8+r()*(WW-1.6),fz=-2.4+r()*.5,fc=["#FF7FA8","#FFD23F","#8B9BFF","#FFFFFF"][i%4];R.a(G.cyl(.012,.012,.3,6),mt("#3FA35C",.8),[fx,.15,fz]);for(var j=0;j<5;j++)R.a(G.sph(.05,8),mt(fc,.6),[fx+C1(j*1.257)*.055,.32+S1(j*1.257)*.055,fz],[1,1,.5]);R.a(G.sph(.035,8),mt("#FFB02E",.5),[fx,.32,fz+.03]);}
    // trambolin
    var tx=0,tz=-.25;R.a(G.tor(1.3,.1,0,56),mt("#3D7BFF",.45),[tx,.62,tz],null,[PI/2,0,0]);for(i=0;i<6;i++){var a=i*PI/3+.3;R.a(G.cyl(.045,.045,.62,10),mt("#C9D2E0",.3,{m:.3}),[tx+C1(a)*1.28,.31,tz+S1(a)*1.28]);}
    var mg=new T.CircleGeometry(1.24,48),tp=new T.Mesh(mg,mt("#23263A",.6,{side:1}));tp.rotation.x=-PI/2;tp.position.set(tx,.64,tz);tp.receiveShadow=true;R.g.add(tp);var P0=mg.attributes.position;o.V.tramp=function(d){for(var i=0;i<P0.count;i++){var q=Math.min(1,Math.hypot(P0.getX(i),P0.getY(i))/1.24);P0.setZ(i,-d*Math.pow(1-q*q,1.4));}P0.needsUpdate=true;mg.computeVertexNormals();};
    // davul
    var dx=-3.3,dz=.42,D={};function drum(k,x,y,z,r0,h,c,rx){x*=1.02;y*=.8;r0*=.84;h*=.84;var g=grp([dx+x,y,dz+z]);g.rotation.x=rx||0;g.add(M(G.cyl(r0,r0,h,36),mt(c,.3)));[1,-1].forEach(function(s){g.add(M(G.tor(r0,.028,0,36),mt("#E8EDF6",.2,{m:.5}),[0,s*h/2,0],null,[PI/2,0,0]));});g.add(M(G.cyl(r0*.96,r0*.96,.02,36),mt("#FFFDF5",.6),[0,h/2+.01,0]));R.g.add(g);D[k]=g;}
    drum("kick",0,.5,.1,.5,.5,"#FF5C6E",PI/2);drum("t1",-.36,1.04,-.05,.25,.26,"#FFB02E",.35);drum("t2",.36,1.04,-.05,.25,.26,"#46C8FF",.35);drum("sn",-.92,.72,.05,.32,.2,"#8B6CF0",.2);drum("ft",.95,.55,.05,.36,.5,"#46C98B",.12);
    [["c1",-1.2,1.34,-.2],["c2",1.24,1.4,-.2]].forEach(function(q){var g=grp([dx+q[1],q[2],dz+q[3]]);g.rotation.x=.3;g.add(M(lath([[0,.06],[.08,.05],[.42,0]],36),mt("#FFCF4D",.2,{m:.6,side:1,e:1.4})));R.g.add(g);D[q[0]]=g;R.a(G.cyl(.02,.02,q[2],8),mt("#C9D2E0",.3,{m:.4}),[dx+q[1],q[2]/2,dz+q[3]]);});[-.94,.97].forEach(function(x){R.a(G.cyl(.02,.02,.4,8),mt("#C9D2E0",.3,{m:.4}),[dx+x,.2,dz+.05]);});o.V.drums=D;R.a(G.cyl(1.75,1.75,.05,48),mt(n?"#6E5AA8":"#FF9DBE",.95),[dx,.03,dz-.2]);R.a(G.cyl(.72,.76,.3,40),mt("#FFFFFF",.5),[dx,.15,dz-.95]);
    // kum torbası
    var bx=3.45,bz=.1;R.a(G.tube([[bx+.9,0,bz-.35],[bx+.9,2.9,bz-.35],[bx+.7,3.25,bz-.2],[bx,3.3,bz]],.07),mt("#5B6478",.35,{m:.3})).box(1.3,.1,.9,.05,mt("#5B6478",.4),[bx+.75,.05,bz-.3]);
    var bag=grp([bx,3.25,bz]);bag.add(M(G.cyl(.015,.015,1,8),mt("#C9D2E0",.3),[0,-.5,0]));bag.add(M(G.cap(.36,1.15),mt("#FF4F5E",.4),[0,-1.85,0]));bag.add(M(G.cyl(.366,.366,.14,32),mt("#FFFFFF",.5),[0,-1.6,0]));bag.add(M(G.cyl(.366,.366,.14,32),mt("#FFFFFF",.5),[0,-2.15,0]));R.g.add(bag);o.V.bag=bag;
    // pota
    var hx0=7.05;R.a(G.cyl(.07,.09,3.1,14),mt("#5B6478",.35,{m:.3}),[hx0+.45,1.55,-1.5]).box(1.25,.95,.07,.04,mt("#FFFFFF",.35),[hx0+.05,3.25,-1.3],[0,-.35,0]).box(.5,.4,.02,.01,mt("#FF6B4A",.4),[hx0+.03,3.12,-1.25],[0,-.35,0]);R.a(G.tor(.3,.03,0,36),mt("#FF6B4A",.3),[hx0-.1,2.85,-.92],null,[PI/2,0,0]);for(i=0;i<10;i++){var q=i*PI/5;R.a(G.cyl(.008,.008,.46,5),mt("#FFFFFF",.8),[hx0-.1+C1(q)*.25,2.62,-.92+S1(q)*.25],null,[S1(q)*.25,0,-C1(q)*.25]);}
    var ball=grp([hx0-1.6,.26,.4]);ball.add(M(G.sph(.26,28),mt("#FF8A2B",.7)));[[0,0,0],[PI/2,0,0],[0,PI/2,0]].forEach(function(q){ball.add(M(G.tor(.262,.011,0,36),mt("#3A2018",.7),null,null,q));});R.g.add(ball);o.V.ball=ball;o.V.hoop=V(hx0-.1,2.85,-.92);
    // salıncak
    var sx=-6.15,sz=-.55;[-1,1].forEach(function(k){R.a(G.tube([[sx+k*1.15,0,sz-.75],[sx+k*.98,3.5,sz]],.07),mt("#FF9A4A",.5)).a(G.tube([[sx+k*1.15,0,sz+.75],[sx+k*.98,3.5,sz]],.07),mt("#FF9A4A",.5));});R.a(G.cyl(.08,.08,2.3,14),mt("#FF9A4A",.5),[sx,3.5,sz],null,[0,0,PI/2]);
    var sw=grp([sx,3.5,sz]);[-1,1].forEach(function(k){sw.add(M(G.cyl(.022,.022,2.75,8),mt("#F3E3C2",.9),[k*.62,-1.38,0]));});sw.add(M(G.rbox(1.4,.1,.5,.04),mt("#3D7BFF",.5),[0,-2.78,0]));R.g.add(sw);o.V.swing=sw;
    o.hot("tramp",tx,.5,tz+1,2.6,1.2);o.hot("drums",dx,.8,dz+.4,2.6,1.8);o.hot("bag",bx,1.8,bz+.3,.9,2.4);o.hot("ball",hx0-1.2,1.6,-.4,2.6,3.2);o.hot("swing",sx,1.8,sz+.4,2.3,3.4);
  };
  PET3.A.nightcap={n:["",""],slot:"hat",hide:1,build:function(){var g=grp(),m=mat("#6C7BF0",{r:.9}),w=mat("#FFFFFF",{r:1});g.add(M(G.tor(.5,.12,0,44),w,[0,.06,0],null,[PI/2,0,0]));g.add(M(lath([[.5,.02],[.44,.3],[.28,.52],[.12,.64],[0,.68]],36),m));g.add(M(G.tube([[0,.56,0],[.24,.66,0],[.48,.46,.04],[.56,.12,.08]],.12),m));g.add(M(G.sph(.14),w,[.57,.02,.09]));return g;}};
  window.PETHB={B:B,Rm:Rm,tex:tex,W:W,HW:HW,ZB:ZB,LANE:LANE,FOV:FOV,TAN:TAN,ORD:ORD,CX:CX,clamp:clamp,ease:ease,mt:mt,paintSky:paintSky,hills:hills,lath:lath};
})();
/* ---------- ev yöneticisi: kamera, yürüme, eşyalar, parçacıklar ---------- */
(function(){
  if(!window.PETHB)return; var Q=window.PETHB,H=PET3.h,T=H.T,G=H.G,mat=H.mat,grp=H.grp,M=H.M,V=H.V,PI=Math.PI,S1=Math.sin,C1=Math.cos,AB=Math.abs,clamp=Q.clamp,CX=Q.CX,ORD=Q.ORD,W=Q.W;
  var LZ={w:.9,y:1.35,s:.75,k:-.25,b:.78,o:1.5}, ST={w:[0,.5,.165],y:[-.95,.7,0],s:[0,.75,0],k:[0,.12,0],b:[.4,.78,0],o:[0,1.55,0]};
  var TUB=[-.62,-1.0],WC=[1.5,-1.38],BED=[.95,-.32],LOW=!!window.__LOW;
  window.PETH=function(st,o){
    var A={active:false,room:"s",at:"",V:{},rooms:{},hot:[]},sc=st.scene,pv=st.pv,root=grp(),cam=st.cam,cur=null,hgt=1.9,Rb=.42,hl=.3,g=1; sc.add(root); root.visible=false;
    var K=st.key,KP=K.position.clone(),kt=new T.Object3D();sc.add(kt); var FV=cam.fov, wp=[],mv=null,jp=null,held=null,fall=null,sink=null,tm=0,cx=0,cy=1.4,vh=6,wd=1,hh=1,ui=.3,mode="",foc={x:0,z:1},yaw=0,ty=0,lean=0,tl=0,shk=0,seq=0,snd=o.snd||function(){},rate=1;
    function view(){return o.viewTex||null;}
    function build(k){
      if(A.rooms[k])return A.rooms[k]; var R=new Q.Rm(CX[k]),op={V:A.V,hour:o.hour,wall:o.wall,view:view(),sky:function(w,h){return Q.tex(w,h,function(x,a,b){Q.hills(x,a,b,Q.paintSky(x,a,b,o.hour));});},hot:function(n,x,y,z,w,h){A.hot.push({n:n,r:k,x:CX[k]+x,y:y,z:z,w:w,h:h});}};
      Q.B[k](R,op); var gr=R.done(); if(LOW)gr.traverse(function(x){x.castShadow=false;}); root.add(gr); A.rooms[k]=gr; gr.traverse(function(x){x.matrixAutoUpdate=true;}); return gr;
    }
    function vis(){var hw=vh*cam.aspect*.62+1.2;ORD.forEach(function(k){var half=k==="o"?8:W/2,n=AB(CX[k]-cx)<half+hw,r=A.rooms[k];if(n&&!r)r=build(k);if(r)r.visible=n;});}
    A.prebuild=function(){var l=ORD.filter(function(k){return !A.rooms[k];});(function nx(){if(!l.length||!A.active)return;var k=l.shift();if(!A.rooms[k]){build(k).visible=false;}setTimeout(nx,260);})();};
    /* --- kamera --- */
    A.fit=function(w,h){wd=w;hh=h;cam.aspect=w/h;cam.fov=Q.FOV;base();place(1);cam.updateProjectionMatrix();};
    function base(){var a=cam.aspect,z=.8+.2*g;vh=mode==="mini"?Math.max(2.9,2.6/a)*z/(1-ui*.9):mode==="wide"?5.9*z:Math.max(6.8,3.35/a)*z; if(foc.vh)vh*=foc.vh;}
    var svh=0,scy=0; function place(now){
      var f=mode==="mini"?Math.max(.07,ui+.03):clamp(ui+.05,.1,.54),ty2=vh*(.5-f)+(foc.y||0),tx=mv&&!foc.lock?pv.position.x+(mv.dir||0)*.55:foc.x; base();
      var k=now===1?1:1-Math.exp(-now*(mv?4.2:3.4)); cx+=(tx-cx)*k; scy+=(ty2-scy)*k; svh=svh?svh+(vh-svh)*k:vh; if(now===1){svh=vh;scy=ty2;}
      var d=svh/(2*Q.TAN),p=.135+(st._tilt||0); cam.position.set(cx+S1(tm*.35)*.02,scy+S1(p)*d,C1(p)*d); cam.lookAt(cx,scy,0); if(shk>0)cam.position.y+=S1(tm*70)*.05*shk;
      K.position.set(cx-2.4,5.8,5.2);kt.position.set(cx,.4,-.5);
    }
    A.ui=function(b,m){if(AB(b-ui)>.004||m!==mode){ui=b;mode=m;base();}};
    A.on=function(v){if(A.active===v)return;A.active=v;root.visible=v;var c=K.shadow.camera;if(v){cam.fov=Q.FOV;K.target=kt;c.left=-3.7;c.right=3.7;c.top=4.6;c.bottom=-3.4;c.near=1;c.far=16;vis();}else{cam.fov=FV;K.position.copy(KP);kt.position.set(0,0,0);c.left=-2;c.right=2;c.top=2.8;c.bottom=-1;c.near=1;c.far=12;pv.position.set(0,0,0);pv.rotation.set(0,0,0);st.shadow.position.set(0,.005,0);}c.updateProjectionMatrix();cam.updateProjectionMatrix();if(v&&A.P0){pv.position.copy(A.P0);yaw=ty=A.Y0||0;lean=tl=A.L0||0;}};
    A.save=function(){A.P0=pv.position.clone();A.Y0=yaw;A.L0=lean;};
    A.swap=function(p){var o0=cur,fk=foN;cur=p;if(!p)return;if(o0&&o0!==p&&o0.posed()){p.pose(o0.posed(),o0.st.po);p.st.pw=1;}A._fk=o0===p?fk:null;g=p.g==null?1:p.g;var c=p.ctx;Rb=c?c.Rb:.45*(.6+.4*g);hl=c?c.hl:.12;var b=new T.Box3();p.group.updateMatrixWorld(true);p.group.traverse(function(x){if(x.isMesh&&!x.isInstancedMesh&&!x.userData.nb){if(!x.geometry.boundingBox)x.geometry.computeBoundingBox();b.union(x.geometry.boundingBox.clone().applyMatrix4(x.matrixWorld));}});hgt=clamp(b.max.y-pv.position.y||1.9,.8,2.3);foamR();base();settle();};
    function settle(){if(A.at==="bed")pv.position.y=bedY();else if(A.at==="tub")pv.position.y=tubY();}
    /* --- yürüme --- */
    function stop(){wp=[];mv=null;jp=null;fall=null;seq++;}
    function pose(n,p){if(cur)cur.pose(n,p);}
    function step(){ // sıradaki ara nokta
      if(!wp.length){var c=mv&&mv.cb;mv=null;pose("");ty=0;if(c)c();return;}
    }
    function walk(pts,cb,opt){
      opt=opt||{};var p=[[pv.position.x,pv.position.z]].concat(pts),L=0,i,s=[];for(i=1;i<p.length;i++){var d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<.02)continue;s.push([p[i-1],p[i],L,L+d]);L+=d;}
      if(L<.05){if(cb)cb();return;} var v=clamp(L/2.5,2.5,11)*(rate); if(L<3)v=Math.max(v,2.4); mv={s:s,L:L,u:0,v:v,cb:cb,y:opt.y||0,st:0}; pose("walk",{f:clamp(5+v*1.5,8,17),k:v>5?1.15:.9});
    }
    A.walking=function(){return !!mv||!!jp;};
    function ri(k){return ORD.indexOf(k);}
    function roomAt(x){var b="s",i;for(i=0;i<ORD.length;i++){var k=ORD[i],h=k==="o"?7.8:W/2;if(x>=CX[k]-h&&x<=CX[k]+h)b=k;}return b;}
    function path(k,z){var a=roomAt(pv.position.x),i=ri(a),j=ri(k),o2=[],s=i<j?1:-1;for(;i!==j;i+=s){var q=ORD[i],n=ORD[i+s],bx=CX[q]+s*(q==="o"?7.8:W/2);o2.push([CX[q]+(AB(CX[q]-pv.position.x)<1?s*1.2:0),LZ[q]]);o2.push([bx,(LZ[q]+LZ[n])/2]);}
      return o2.filter(function(p){return s>0?p[0]>pv.position.x+.05:p[0]<pv.position.x-.05;});}
    function jump(to,h,T0,cb,ps){jp={a:pv.position.clone(),b:to,h:h,T:T0,t:0,cb:cb};pose(ps||"air");}
    function focus(x,z,y){foc={x:x,vh:z||1,y:y||0};base();}
    // bulunduğu eşyadan in
    function leave(cb){
      var a=A.at,p=pv.position;A.at="";tl=0;if(!a){cb();return;}
      if(a==="tub"){A.splash(14);snd("splash");jump(V(CX.b+.15,0,LZ.b),.75,.55,function(){A.wet=0;pose("shake");snd("shake");for(var i=0;i<7;i++)later(i*90,function(){for(var q=0;q<5;q++)drop(pv.position.x,.5+Math.random()*hgt*.7,pv.position.z,(Math.random()-.5)*5,1.5+Math.random()*2,(Math.random()-.3)*3);});later(700,function(){pose("");cb();});});return;}
      if(a==="wc"){snd("flush");jump(V(CX.b+1.1,0,LZ.b),.35,.42,function(){pose("");cb();});return;}
      if(a==="bed"){blank(0);jump(V(CX.y+ST.y[0],0,ST.y[1]+.2),.8,.6,function(){pose("");cb();});return;}
      if(a==="tramp"||a==="swing"){A.V.tramp&&A.V.tramp(0);jump(V(p.x,0,LZ.o),.9,.6,function(){pose("");cb();});return;}
      if(a==="drums"){pose("");p.y=0;walk([[CX.o-3.3+1.75,-.5],[CX.o-1.6,LZ.o]],cb);return;}
      pose("");cb();
    }
    var tk=[]; function later(ms,f){tk.push({t:ms/1000,f:f,s:seq});}
    A.later=later;
    A.go=function(k,cb,quick){
      if(!CX.hasOwnProperty(k))k="s"; stop(); var to=ST[k]; A.room=k; focus(CX[k],1);
      if(quick){A.at="";tl=lean=0;blank(0,1);pv.position.set(CX[k]+to[0],to[2],to[1]);yaw=ty=0;pose("");place(1);vis();if(cb)cb();return;}
      leave(function(){walk(path(k).concat([[CX[k]+to[0],to[1]]]),function(){pv.position.y=to[2];if(cb)cb();},{y:to[2]});});
    };
    // eşyaya git
    A.spot=function(n,cb){
      if(A.at===n&&!mv&&!jp){if(cb)cb();return;} var k={tub:"b",wc:"b",bed:"y",tramp:"o",drums:"o",bag:"o",ball:"o",swing:"o",stand:A.room}[n],X0=CX[k]; if(A.go_===n)return; stop(); A.go_=n; A.room=k; var done=function(){A.go_="";A.at=n;if(cb)cb();};
      if(n==="tub")focus(X0+TUB[0]+.12,.93);else if(n==="wc")focus(X0+WC[0]-.2,.88);else if(n==="bed")focus(X0+.62,.95,.1);else if(n==="drums")focus(X0-3.3,.84);else if(n==="bag")focus(X0+2.95,.92);else if(n==="ball")focus(X0+6.2,1.08);else if(n==="swing")focus(X0-6.15,.98);else if(n==="tramp")focus(X0,1.06,.25);
      leave(function(){
        if(n==="tub")walk(path(k).concat([[X0+TUB[0]+.35,LZ.b-.1]]),function(){jump(V(X0+TUB[0],tubY(),TUB[1]),1.25,.62,function(){A.splash(26);snd("splash");A.wet=1;pose("");done();});});
        else if(n==="wc")walk(path(k).concat([[X0+WC[0]-.05,.35]]),function(){jump(V(X0+WC[0],.72-hl*.28,WC[1]+.02),.4,.4,function(){pose("toilet");done();});});
        else if(n==="bed")walk(path(k).concat([[X0+ST.y[0]+.25,1.1]]),function(){jump(V(X0+BED[0],bedY(),BED[1]),1.0,.62,function(){pose("stretch");snd("boing",.6);later(650,function(){tl=-.86;pose("lie");blank(1);done();});},"air");});
        else if(n==="tramp")walk(path(k).concat([[X0,LZ.o]]),function(){jump(V(X0,.66,-.25),1.0,.6,function(){tr={y:0,v:3.4,d:0,on:1};snd("boing");done();});});
        else if(n==="swing")walk(path(k).concat([[X0-6.15,LZ.o-.3]]),function(){jump(V(X0-6.15,.8-hl*.28,-.55),.4,.5,function(){pose("swing");sw.v+=1.1;done();});});
        else if(n==="drums")walk(path(k).concat([[X0-3.3+1.75,LZ.o],[X0-3.3+1.75,-.52],[X0-3.3+.8,-.52]]),function(){jump(V(X0-3.3,.3,-.52),.3,.35,function(){pose("drum");done();});});
        else if(n==="bag")walk(path(k).concat([[X0+3.45-1.05,.35]]),function(){ty=1.12;pose("punch");done();});
        else if(n==="ball")walk(path(k).concat([[X0+7.05-1.6,.35]]),function(){ty=.62;pose("throw");done();});
        else done();
      });
    };
    function tubY(){return Math.max(.3,1.02-hgt*.42);}
    function bedY(){return .8+Rb*.62;}
    /* --- yorgan, kapı, lamba --- */
    var bl={v:0,t:0},dr={v:0,t:0}; function blank(t,now){bl.t=t;if(now)bl.v=t;} A.doors=function(t){dr.t=t;}; A.lamp=function(on){A.lampOn=on;if(A.V.lamp)A.V.lamp.emissiveIntensity=on?1:.02;};
    /* --- parçacıklar --- */
    function pool(n,geo,m){var im=new T.InstancedMesh(geo,m,n);im.frustumCulled=false;im.castShadow=false;im.count=0;root.add(im);return {im:im,l:[],n:n};}
    var DR=pool(150,new T.SphereGeometry(.026,8,6),new T.MeshStandardMaterial({color:new T.Color("#5BC4F5").convertSRGBToLinear(),roughness:.1,envMapIntensity:1.6})),BU=pool(70,new T.SphereGeometry(1,14,10),new T.MeshStandardMaterial({color:0xffffff,roughness:.25,transparent:true,opacity:.9,envMapIntensity:1.1})),ob=new T.Object3D();
    function drop(x,y,z,vx,vy,vz){if(DR.l.length<DR.n)DR.l.push({x:x,y:y,z:z,a:vx||0,b:vy||0,c:vz||0,s:.7+Math.random()*.8,g:9.5,t:1.6});}
    function bub(x,y,z,s,up){if(BU.l.length<BU.n)BU.l.push({x:x,y:y,z:z,a:(Math.random()-.5)*.5,b:up?.5+Math.random()*.6:-.2,c:(Math.random()-.5)*.3,s:s,g:up?-.1:5,t:up?1.6:.9,f:1});}
    function runP(P,dt){var i=0;P.l=P.l.filter(function(q){q.t-=dt;if(q.t<=0||q.y<.02)return false;q.b-=q.g*dt;q.x+=q.a*dt;q.y+=q.b*dt;q.z+=q.c*dt;return true;});P.l.forEach(function(q){ob.position.set(q.x,q.y,q.z);var s=q.s*(q.f?Math.min(1,q.t*3):1);ob.scale.set(s,q.f?s:s*2,s);ob.updateMatrix();P.im.setMatrixAt(i++,ob.matrix);});P.im.count=i;P.im.instanceMatrix.needsUpdate=true;}
    A.splash=function(n){var x=CX.b+TUB[0],i;for(i=0;i<n;i++){var a=Math.random()*6.3;drop(x+C1(a)*.8,.85,TUB[1]+S1(a)*.5,C1(a)*(1+Math.random()*2),2.4+Math.random()*2.8,S1(a)*1.6);}wv=1;}; var wv=0;
    A.bubbles=function(n){for(var i=0;i<n;i++)bub(pv.position.x+(Math.random()-.5)*1.4,.9+Math.random()*hgt*.6,pv.position.z+.3,.05+Math.random()*.08,1);};
    /* --- köpük ve kir: maskotun üstüne yapışır --- */
    var fo=null,foN=[],di=null; function foamR(){if(!cur)return;[fo,di].forEach(function(x){if(x&&x.parent)x.parent.remove(x);});foN=[];fo=new T.InstancedMesh(new T.SphereGeometry(1,14,10),new T.MeshStandardMaterial({color:0xffffff,roughness:.55,envMapIntensity:.95}),130);fo.count=0;fo.frustumCulled=false;fo.userData.nb=1;cur.group.add(fo);di=null;A.dirt(A.dv||0,1);if(A.band)A.bandage(1);}
    var rc=new T.Raycaster(),v2=new T.Vector2(); function meshes(){var l=[];cur.group.traverse(function(x){if(x.isMesh&&!x.isInstancedMesh&&!x.userData.nb&&x.visible&&!(x.material.transparent))l.push(x);});return l;}
    function ray(px,py){v2.set(px/wd*2-1,-(py/hh)*2+1);cam.updateMatrixWorld();rc.setFromCamera(v2,cam);}
    A.onPet=function(px,py){if(!cur)return null;ray(px,py);var h=rc.intersectObjects(meshes(),false)[0];return h?h.point:null;};
    A.foam=function(px,py){var p=A.onPet(px+(Math.random()-.5)*30,py+(Math.random()-.5)*26);if(!p||foN.length>=126)return foN.length;var q=cur.group.worldToLocal(p.clone());foN.push({p:q,s:0,m:(.055+Math.random()*.07)*(.65+.35*g)});if(Math.random()<.3)bub(p.x,p.y,p.z+.2,.04+Math.random()*.06,1);return foN.length;};
    A.foamN=function(){return foN.filter(function(x){return !x.go;}).length;};
    A.rinse=function(px,py,r){var v=V(0,0,0),n=0;foN.filter(function(x){return !x.go;}).map(function(x){v.copy(x.p);cur.group.localToWorld(v);v.project(cam);return [Math.hypot((v.x+1)/2*wd-px,(1-v.y)/2*hh-py),x];}).sort(function(a,b){return a[0]-b[0];}).slice(0,6).forEach(function(q){if(q[0]<(r||150)){q[1].go=1;n++;}});return n;};
    A.foamClear=function(){foN=[];if(fo)fo.count=0;};
    A.shower=function(px,py){ray(px,py);var p=rc.ray.at(((TUB[1]+.55)-rc.ray.origin.z)/rc.ray.direction.z,V(0,0,0));for(var i=0;i<4;i++)drop(p.x+(Math.random()-.5)*.55,p.y,TUB[1]+.1+Math.random()*.7,(Math.random()-.5)*.4,-2.2,0);};
    A.dirt=function(v,force){ // 0 temiz … 1 çok kirli
      if(!force&&AB((A.dv||0)-v)<.08)return;A.dv=v;if(!cur)return;if(di&&di.parent)di.parent.remove(di);di=null;if(v<.1)return;var n=Math.round(4+v*12),lim=cur.ctx?cur.ctx.arms.concat(cur.ctx.legs):[],l=meshes().filter(function(x){for(var q=x;q;q=q.parent)if(lim.indexOf(q)>=0)return false;return true;}),b=new T.Object3D(),i=0;di=new T.InstancedMesh(new T.SphereGeometry(1,12,8),new T.MeshStandardMaterial({color:new T.Color("#7A5534").convertSRGBToLinear(),roughness:1}),n);di.userData.nb=1;di.frustumCulled=false;
      var P1=pv.position.clone(),R1=pv.rotation.clone();pv.position.set(0,0,0);pv.rotation.set(0,0,0);pv.updateMatrixWorld(true);for(var k=0;k<70&&i<n;k++){var a=k*2.39996,y=hgt*(.12+.72*((k*.618)%1));rc.set(V(S1(a)*3,y,C1(a)*3),V(-S1(a),0,-C1(a)));var h=rc.intersectObjects(l,false)[0];if(!h||h.distance>2.95)continue;b.position.copy(cur.group.worldToLocal(h.point.clone()));b.lookAt(b.position.clone().add(h.face?h.face.normal.clone().transformDirection(h.object.matrixWorld):V(S1(a),0,C1(a))));var s=(.05+((k*37)%10)/130)*(.7+.3*g);b.scale.set(s*1.4,s,.05);b.updateMatrix();di.setMatrixAt(i++,b.matrix);}
      di.count=i;cur.group.add(di);pv.position.copy(P1);pv.rotation.copy(R1);pv.updateMatrixWorld(true);
    };
    /* --- oyuncaklar --- */
    var tr={y:0,v:0,d:0,on:0,hi:0},sw={a:0,v:0},bg={a:0,v:0,b:0,w:0},dh={},ba=null; A.tramp=function(){if(A.at!=="tramp")return 0;tr.k=1;return tr.v;}; A.trampH=function(){return tr.hi;};
    A.swing=function(){sw.v+=(sw.v>=0?1:-1)*.75;sw.v=clamp(sw.v,-3.2,3.2);}; A.swingA=function(){return AB(sw.v)+AB(sw.a)*2;};
    A.punch=function(k){if(cur)cur.hit(k);bg.v+=2.6+Math.random()*1.2;bg.w+=(Math.random()-.5)*2;shk=.35;};
    A.drum=function(n){dh[n]=1;if(cur)cur.hit(n==="t2"||n==="ft"||n==="c2"?1:-1);};
    A.throwBall=function(p,cb){ // p: 0..1 güç, .5-.68 arası girer
      var b=A.V.ball,h=A.V.hoop;if(!b||ba)return;var good=p>.47&&p<.7,H0=V(CX.o+h.x,h.y,h.z),a=V(pv.position.x+.35,hgt*.95,pv.position.z+.3),e=H0.clone();if(!good){e.x+=(p<.47?-1:1)*(.45+AB(p-.58)*1.6);e.y+=p<.47?-.7:.35;e.z+=p<.47?.5:-.25;}cur.hit(1);cur.hit(-1);ba={a:a,b:e,t:0,g:good,cb:cb};};
    /* --- eline al, bırak --- */
    A.lift=function(px,py){if(mv||jp||A.at==="bed"&&!cur)return false;if(!held){if(A.at==="wc")snd("flush");A.at="";tl=0;blank(0);held={x:pv.position.x,y:pv.position.y,vx:0,h:0,rx:0};pose("held");seq++;snd("whoop");}
      ray(px,py);var p=rc.ray.at((LZ[A.room]*.6-rc.ray.origin.z)/rc.ray.direction.z,V(0,0,0));held.tx=clamp(p.x,CX[A.room]-(A.room==="o"?7:2.2),CX[A.room]+(A.room==="o"?7:2.2));held.ty=Math.max(.05,p.y-hgt*.82);return true;};
    A.held=function(){return !!held;};
    A.release=function(cb){if(!held)return;var h=held,x=pv.position.x-CX[A.room],y=pv.position.y;held=null;var on=A.room==="b"&&AB(x-TUB[0])<1.1&&y>.25?"tub":A.room==="b"&&AB(x-WC[0])<.6&&y>.25?"wc":A.room==="y"&&AB(x-BED[0])<1.2&&y>.25?"bed":A.room==="o"&&AB(x)<1.2&&y>.3?"tramp":"";
      if(on){var p=on==="tub"?V(CX.b+TUB[0],tubY(),TUB[1]):on==="wc"?V(CX.b+WC[0],.72-hl*.28,WC[1]+.02):on==="bed"?V(CX.y+BED[0],bedY(),BED[1]):V(CX.o,.66,-.25);if(on==="tub")focus(CX.b+TUB[0]+.12,.93);else if(on==="wc")focus(CX.b+WC[0]-.2,.88);else if(on==="bed")focus(CX.y+.62,.95,.1);
        jump(p,.2,.36,function(){if(on==="tub"){A.splash(30);snd("splash");A.wet=1;pose("");}else if(on==="wc")pose("toilet");else if(on==="tramp"){tr={y:0,v:3.8,d:0,on:1,hi:0};snd("boing");}else{pose("lie");tl=-.86;blank(1);}A.at=on;if(cb)cb(on,y);},"fall");return;}
      fall={v:h.vy||0,y0:y,cb:cb};};
    A.settle=function(){var s=ST[A.room];walk([[CX[A.room]+s[0],s[1]]],function(){pv.position.y=s[2];});};
    A.redo=function(k,o2){Object.assign(o,o2);if(A.rooms[k]){root.remove(A.rooms[k]);A.rooms[k].traverse(function(x){if(x.geometry)x.geometry.dispose();});delete A.rooms[k];A.hot=A.hot.filter(function(h){return h.r!==k;});vis();}};
    A.stroll=function(x){if(A.at||mv||jp||held||fall)return;var s=ST[A.room],z=LZ[A.room];walk([[CX[A.room]+clamp(s[0]+x,-1.15,1.15),A.room==="y"?z-.2:z+(Math.random()-.5)*.2]],function(){});};
    A.slide=function(px){var b=A.box();pv.position.x=CX[A.room]+px/b.k;if(cur)cur.pose(AB(px-(A.sx||0))>1.2?"walk":"",{f:13});A.sx=px;};
    var bd=null;A.band=0;A.bandage=function(v){A.band=v;if(bd&&bd.parent)bd.parent.remove(bd);bd=null;if(!v||!cur)return;var c=cur.ctx,m=mat("#F3C08E",{r:.7}),p2=mat("#FFE3C4",{r:.8});bd=grp();[.7,-.7].forEach(function(r,i){var q=grp();q.rotation.z=r;q.add(M(G.rbox(.5,.15,.03,.06),m,[0,0,i*.02]));q.add(M(G.rbox(.15,.13,.03,.02),p2,[0,0,.012+i*.02]));bd.add(q);});bd.userData.nb=1;var s=.7+.3*g;bd.scale.setScalar(s);
      if(c){var x=c.rx*.42,y=c.ry*.62;bd.position.set(x,y,c.zf(x,y)+.07);bd.rotation.set(-.62,.4,0,"YXZ");c.hd.add(bd);}else{bd.position.set(.25,hgt*.82,.45);cur.group.add(bd);}};
    A.pose=pose; A.face=function(a){ty=a;}; A.cam=focus; A.ready=function(){return !!cur;}; A.pos=pv.position; A.rate=function(v){rate=v;};
    /* --- ekran kutusu ve dokunma --- */
    var vv=V(0,0,0); A.box=function(){var s=hgt*1.22,y=A.at==="bed"?pv.position.y+hgt*.42:pv.position.y+hgt*.52,z=A.at==="bed"?pv.position.z-.6:pv.position.z;vv.set(pv.position.x,y,z).project(cam);var d=cam.position.distanceTo(new T.Vector3(pv.position.x,y,z)),k=hh/(2*Q.TAN*d);return {x:(vv.x+1)/2*wd,y:(1-vv.y)/2*hh,s:s*k,k:k};};
    A.hit=function(px,py){ray(px,py);var b=null,bd=1e9;A.hot.forEach(function(h){if(h.r!==A.room&&AB(h.x-cx)>3)return;var t=(h.z-rc.ray.origin.z)/rc.ray.direction.z,p=rc.ray.at(t,V(0,0,0));if(AB(p.x-h.x)<=h.w/2&&AB(p.y-h.y)<=h.h/2&&t<bd){bd=t;b=h.n;}});return b;};
    A.where=function(x,y,z){vv.set(x,y,z).project(cam);return [(vv.x+1)/2*wd,(1-vv.y)/2*hh];};
    A.shade=function(y){var s=st.shadow,p=pv.position,gy=A.at==="tub"||A.at==="bed"||A.at==="wc"||A.at==="swing"?-1:A.room==="w"&&AB(p.x-CX.w)<1?.17:.012,h=p.y-Math.max(0,gy)+y;s.visible=gy>=0&&!LOW||gy>=0;s.position.set(p.x,gy+.01,p.z);s.scale.setScalar(clamp(1-h*.3,.3,1)*(.62+.38*g)*1.05);s.material.opacity=clamp(.95-h*.4,.15,1);};
    /* --- her kare --- */
    A.tick=function(dt){
      tm+=dt; if(tk.length){var due=[];tk=tk.filter(function(q){q.t-=dt*rate;if(q.t>0)return q.s===seq;if(q.s===seq)due.push(q.f);return false;});due.forEach(function(f){f();});} var p=pv.position; shk=Math.max(0,shk-dt*3);
      if(mv){mv.u+=dt*mv.v;var s=mv.s[mv.s.length-1],i;for(i=0;i<mv.s.length;i++)if(mv.u<mv.s[i][3]){s=mv.s[i];break;}
        var k=clamp((mv.u-s[2])/(s[3]-s[2]),0,1);p.x=s[0][0]+(s[1][0]-s[0][0])*k;p.z=s[0][1]+(s[1][1]-s[0][1])*k;var dx=s[1][0]-s[0][0],dz=s[1][1]-s[0][1];mv.dir=dx>.3?1:dx<-.3?-1:0;ty=Math.atan2(dx,dz+AB(dx)*.32);
        var end=mv.L-mv.u;p.y+=((end<1?mv.y:0)-p.y)*Math.min(1,dt*10);mv.st+=dt*(mv.v>5?5.2:3.6);if(mv.st>1){mv.st=0;snd("step");}
        if(mv.u>=mv.L){p.x=s[1][0];p.z=s[1][1];var cb=mv.cb;mv=null;ty=0;pose("");if(cb)cb();}}
      if(jp){jp.t+=dt*rate;var q=clamp(jp.t/jp.T,0,1),e=q;p.x=jp.a.x+(jp.b.x-jp.a.x)*e;p.z=jp.a.z+(jp.b.z-jp.a.z)*e;p.y=jp.a.y+(jp.b.y-jp.a.y)*e+4*jp.h*q*(1-q);ty=AB(jp.b.x-jp.a.x)>.6?(jp.b.x>jp.a.x?.7:-.7)*(1-q):0;if(q>=1){var c2=jp.cb;jp=null;if(c2)c2();}}
      if(held){var ox=p.x;p.x+=((held.tx==null?p.x:held.tx)-p.x)*Math.min(1,dt*14);var oy=p.y;p.y+=((held.ty==null?p.y:held.ty)-p.y)*Math.min(1,dt*14);p.z+=(LZ[A.room]*.6-p.z)*Math.min(1,dt*8);held.vx=held.vx*.8+(p.x-ox)/Math.max(dt,.008)*.2;held.vy=(p.y-oy)/Math.max(dt,.008)*.5;held.rx+=(clamp(-held.vx*.16,-1,1)-held.rx)*Math.min(1,dt*8);pv.rotation.z=held.rx;ty=0;focus(clamp(p.x,CX[A.room]-(A.room==="o"?6.4:.9),CX[A.room]+(A.room==="o"?6.4:.9)),1);}
      else pv.rotation.z*=Math.exp(-dt*9);
      if(fall){fall.v-=13*dt;p.y+=fall.v*dt;pose(fall.y0>1.3?"fall":"air");if(p.y<=0){p.y=0;var f=fall;fall=null;shk=clamp(f.y0*.5,0,1);snd("thud",clamp(f.y0/2.2,.25,1));pose("");if(f.cb)f.cb("",f.y0);}}
      yaw+=(ty-yaw)*Math.min(1,dt*9);lean+=(tl-lean)*Math.min(1,dt*3.6);pv.rotation.y=yaw;pv.rotation.x=lean;
      // trambolin
      if(A.at==="tramp"&&!jp&&!held){tr.v-=11*dt;tr.y+=tr.v*dt;if(tr.y<0){tr.d=Math.min(.34,-tr.y);if(tr.v<0&&tr.y<-.05-AB(tr.v)*.018){var bo=AB(tr.v);bo=tr.k?Math.min(8.2,bo+1.5):Math.max(2.2,bo*.9);tr.k=0;tr.v=bo;snd("boing",clamp(bo/8,.3,1));tr.hi=bo*bo/22;if(bo>6.4&&cur){cur.react("flip");}if(A.onBounce)A.onBounce(tr.hi);}}else tr.d*=.8;p.set(CX.o,.66+Math.max(-.34,tr.y),-.25);A.V.tramp(tr.y<0?Math.min(.34,-tr.y):tr.d*S1(tm*40));if(cur&&cur.posed()!=="air")pose("air");foc.y=.25+clamp(tr.y*.42,0,1.3);}
      // salıncak
      if(A.V.swing){sw.v+=-3.5*S1(sw.a)*dt*1.4;sw.v*=Math.exp(-dt*(A.at==="swing"?.12:.5));sw.a+=sw.v*dt;A.V.swing.rotation.x=-sw.a;if(A.at==="swing"&&!jp&&!held){var L=2.72;p.set(CX.o-6.15,3.5-C1(sw.a)*L-hl*.28+.03,-.55+S1(sw.a)*L);lean=-sw.a;tl=lean;pv.rotation.x=lean;if(cur)cur.pop(clamp(sw.v*.5,-1,1));}}
      if(A.V.bag){bg.v+=-9*S1(bg.a)*dt;bg.v*=Math.exp(-dt*1.5);bg.a+=bg.v*dt;bg.w+=-9*bg.b*dt;bg.w*=Math.exp(-dt*1.6);bg.b+=bg.w*dt;A.V.bag.rotation.z=clamp(bg.a,-1,1.1);A.V.bag.rotation.x=bg.b*.4;}
      if(A.V.drums)for(var n in A.V.drums){var d=dh[n]||0,m=A.V.drums[n];if(d>0){dh[n]=Math.max(0,d-dt*6);if(n[0]==="c")m.rotation.z=S1(d*24)*.22*d;else m.scale.setScalar(1+S1(d*PI)*.09);}}
      if(ba){ba.t+=dt/.95;var u=ba.t,B=A.V.ball;if(u<1){B.position.set(ba.a.x-CX.o+(ba.b.x-ba.a.x)*u,ba.a.y+(ba.b.y-ba.a.y)*u+4*1.35*u*(1-u),ba.a.z+(ba.b.z-ba.a.z)*u);B.rotation.x+=dt*9;B.v=0;}else{if(!ba.d){ba.d=1;snd(ba.g?"swish":"thud",.6);if(ba.cb)ba.cb(ba.g);}B.v-=11*dt;B.position.y+=B.v*dt;B.position.z+=dt*.5;if(B.position.y<.26){B.position.y=.26;B.v=-B.v*.6;if(!ba.g)B.position.x+=dt;}if(u>1.9){ba=null;B.v=0;B.position.set(7.05-1.6,.26,.4);}}}
      else if(A.V.ball&&A.at==="ball"&&cur){A.V.ball.position.set(p.x-CX.o+S1(yaw)*.5,hgt*.45,p.z+C1(yaw)*.5+.05);}
      // yorgan, kapı, su, ördek
      if(A.V.blanket&&(AB(bl.t-bl.v)>.002||bl.w!==Rb)){bl.v+=(bl.t-bl.v)*Math.min(1,dt*4.5);bl.w=Rb;A.V.blanket(bl.v,Rb*1.55+.24,Rb*1.55+.1);}
      if(A.V.doors&&AB(dr.t-dr.v)>.002){dr.v+=(dr.t-dr.v)*Math.min(1,dt*5);A.V.doors[0].rotation.y=-dr.v*1.75;A.V.doors[1].rotation.y=dr.v*1.75;}
      if(A.V.water){wv*=Math.exp(-dt*1.6);A.V.water.position.y=.74+S1(tm*2)*.008+S1(tm*13)*.05*wv;A.V.water.rotation.z=S1(tm*3)*.04*wv;}
      if(A.V.duck){A.V.duck.rotation.z=S1(tm*1.6)*.05+S1(tm*12)*.3*wv;}
      if(fo&&foN.length){var c3=0;foN=foN.filter(function(x){x.s+=((x.go?0:1)-x.s)*Math.min(1,dt*(x.go?9:12));if(x.go){x.p.y-=dt*1.4;if(x.s<.06)return false;}return true;});foN.forEach(function(x){ob.position.copy(x.p);ob.scale.setScalar(Math.max(.001,x.s*x.m));ob.rotation.set(0,0,0);ob.updateMatrix();fo.setMatrixAt(c3++,ob.matrix);});fo.count=c3;fo.instanceMatrix.needsUpdate=true;}else if(fo&&fo.count)fo.count=0;
      if(DR.l.length||DR.im.count)runP(DR,dt);if(BU.l.length||BU.im.count)runP(BU,dt);
      place(dt); vis();
    };
    st.house=A; A.st=st; pv.position.set(0,0,ST.s[1]); A.save(); return A;
  };
})();
