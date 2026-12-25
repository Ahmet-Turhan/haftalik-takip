// Ek maskotlar, aksesuarlar, efektler (pets.js'in ardından yüklenir)
(function(){
  if(!window.PET3)return; var H=PET3.h,T=H.T,M=H.M,G=H.G,mat=H.mat,grp=H.grp,V=H.V,face=H.face,limb=H.limb,feet=H.feet,INK=H.INK,PI=Math.PI,P=PET3.P,A=PET3.A;
  function two(f){return [-1,1].map(f);}
  function egg(p){return G.lathe(G.curve(p));}

  P.nazar={n:["Boncuk","Beady"],k:["Nazar boncuğu","Evil-eye bead"],price:300,col:[["#1748C8","#7FD0FF"],["#0E8F8A","#A9F0E0"],["#7A2FD0","#D9B8FF"],["#D8345F","#FFC1D0"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,1.08,0]),m=mat(a,{r:.07,e:1.5}),gd=mat("#FFC83D",{r:.22,m:.5,e:1.4}); r.add(bd);
      bd.add(M(G.sph(.86,56),m,null,[1,1,.46])); bd.add(M(G.sph(.66,48),mat("#FFFFFF",{r:.1,e:1.2}),[0,-.02,.19],[1,1,.4])); bd.add(M(G.sph(.5,44),mat(b,{r:.08,e:1.4}),[0,-.02,.29],[1,1,.42]));
      bd.add(M(G.tor(.11,.035,0,30),gd,[0,.93,0])); var f=face([0,.02,.48],{dx:.19,s:.98,turn:.14}); bd.add(f.g);
      var ar=two(function(k){var p=grp([k*.8,-.1,0]);p.add(limb(m,.07,.26,[k*.12,-.1,.02],[0,0,k*.8]));p.add(M(G.sph(.115),mat("#FFFFFF",{r:.25}),[k*.26,-.23,.03]));bd.add(p);return p;});
      two(function(k){r.add(limb(m,.075,.16,[k*.26,.24,0]));}); feet(mat("#FFFFFF",{r:.25}),.27,.85,.08).forEach(function(x){r.add(x);});
      return {root:r,body:bd,face:f,hat:[1.88,0,.72],eye:[1.11,.55,.19,1],neck:[.58,.36,.4],back:[1.15,-.36,1],tick:function(t,h){bd.rotation.z=Math.sin(t*1.5)*.06;bd.rotation.y=Math.sin(t*.8)*.12;ar[0].rotation.z=-Math.sin(t*2)*.15-h*2;ar[1].rotation.z=Math.sin(t*2)*.15+h*2;}};
    }};
  P.penguin={n:["Buz","Chilly"],k:["Penguen","Penguin"],price:450,col:[["#2C3558","#FF9F2E"],["#2F86D8","#FFC23C"],["#6E5BD6","#FF8A5C"],["#D85A86","#FFB03A"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,.94,0]),m=mat(a,{r:.42}),o=mat(b,{r:.4}),w=mat("#FFFFFF",{r:.6}); r.add(bd);
      bd.add(M(egg([[0,-.8],[.5,-.72],[.74,-.3],[.66,.3],[.48,.72],[.2,.96],[0,1]]),m,null,[1,1,.94]));
      bd.add(M(G.sph(.58,44),w,[0,-.2,.25],[.95,.9,.9])); two(function(k){bd.add(M(G.sph(.29),w,[k*.18,.4,.38],[.95,1,.72]));});
      var f=face([0,.42,.6],{dx:.21,s:.95,turn:.3,beak:1,cheek:"#FFA3B1"}); bd.add(f.g);
      var bk=M(G.lathe(G.curve([[.13,0],[.1,.1],[0,.2]]),24),o,[0,.27,.62],[1.25,1,.72],[PI/2-.1,0,0]); bd.add(bk); f.beak(bk);
      var fl=two(function(k){var p=grp([k*.6,.18,0]);p.add(M(G.sph(.3),m,[k*.1,-.28,0],[.36,1.28,.72],[0,0,k*.28]));bd.add(p);return p;}); feet(o,.28,1.1,.26).forEach(function(x){r.add(x);});
      bd.add(M(G.cone(.09,.3,12),m,[.02,1.02,-.05],[1,1,.7],[-.3,0,-.5]));
      return {root:r,body:bd,face:f,hat:[1.86,-.02,.62],eye:[1.36,.68,.21,.95],neck:[.93,.68,.6],back:[1.05,-.56,1.1],tick:function(t,h){bd.rotation.z=Math.sin(t*2.1)*.08;fl[0].rotation.z=-.1-Math.abs(Math.sin(t*2.1))*.22-h*(1.3+Math.sin(t*22)*.35);fl[1].rotation.z=.1+Math.abs(Math.sin(t*2.1))*.22+h*(1.3+Math.sin(t*22)*.35);}};
    }};
  P.ghost={n:["Puf","Boo"],k:["Sevimli hayalet","Friendly ghost"],price:550,col:[["#F4F6FF","#8FA6FF"],["#D6FFE9","#3ED598"],["#FFE3F1","#FF7BB8"],["#3A3F66","#9C8BFF"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,1.15,0]),m=mat(a,{r:.4,e:.62,glow:b,gi:.07}); r.add(bd);
      var g=G.lathe(G.curve([[.66,-.86],[.7,-.5],[.68,.1],[.56,.52],[.3,.78],[0,.86]]),72),ps=g.attributes.position; for(var i=0;i<ps.count;i++){var x=ps.getX(i),y=ps.getY(i),z=ps.getZ(i),A1=Math.atan2(z,x),q=Math.max(0,(-.3-y)/.56); ps.setY(i,y+Math.sin(A1*7)*.1*q);ps.setX(i,x*(1+Math.cos(A1*7)*.05*q));ps.setZ(i,z*(1+Math.cos(A1*7)*.05*q));} g.computeVertexNormals(); m.side=T.DoubleSide; bd.add(M(g,m));
      bd.add(M(G.sph(1,28),mat(b,{r:.9}),[0,-.72,0],[.6,.06,.6]));
      var f=face([0,.12,.64],{dx:.24,s:1.15,turn:.28,cheek:b}); bd.add(f.g);
      var ar=two(function(k){var p=grp([k*.62,-.02,.12]);p.add(M(G.sph(.2),m,[k*.12,-.04,.06],[1.25,.78,.8],[0,0,-k*.5]));bd.add(p);return p;});
      var tw=grp([.1,.84,0]);tw.add(M(G.tube([[0,-.06,0],[.02,.1,0],[.14,.18,0],[.2,.1,0]],.05),m));bd.add(tw);
      return {root:r,body:bd,face:f,air:.14,hat:[1.98,0,.7],hatPush:tw,eye:[1.28,.7,.24,1.12],neck:[.8,.66,.64],back:[1.1,-.62,1.05],tick:function(t,h){bd.position.y=1.2+Math.sin(t*1.5)*.1;bd.rotation.z=Math.sin(t*1.1)*.07;bd.scale.set(1+Math.sin(t*3)*.012,1-Math.sin(t*3)*.012,1);ar[0].rotation.z=-Math.sin(t*2)*.2-h*1.1;ar[1].rotation.z=Math.sin(t*2)*.2+h*1.1;}};
    }};
  P.bunny={n:["Fındık","Hazel"],k:["Tavşan","Bunny"],price:650,col:[["#F3E3D3","#FF9DAE"],["#FFFFFF","#FFB3C7"],["#A98467","#F4C9B4"],["#B9C2DC","#FFC1D8"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.75}),p=mat(b,{r:.8}),w=mat("#FFFFFF",{r:.8}),bd=grp(); r.add(bd);
      bd.add(M(egg([[0,.04],[.42,.07],[.56,.34],[.44,.7],[.24,.92],[0,.96]]),m)); bd.add(M(G.sph(.36),w,[0,.42,.26],[.9,1,.75])); bd.add(M(G.sph(.2),w,[-.3,.32,-.5]));
      feet(m,.3,1.15,.36).forEach(function(x,i){r.add(x);r.add(M(G.sph(.09),p,[x.position.x,.13,.66],[1,.8,.35]));});
      var hd=grp([0,1.14,.06]); bd.add(hd); hd.add(M(G.sph(.54),m,null,[1.1,.95,.95])); two(function(k){hd.add(M(G.sph(.19),w,[k*.13,-.17,.42],[1,.8,.75]));}); hd.add(M(G.sph(.062),p,[0,-.07,.585],[1.25,.85,.8]));
      hd.add(M(G.rbox(.13,.12,.04,.02),w,[0,-.27,.5]));
      var er=two(function(k){var e=grp([k*.2,.42,-.04]);e.add(M(egg([[0,-.05],[.12,.06],[.17,.4],[.12,.74],[0,.86]]),m,null,[1,1,.6]));e.add(M(egg([[0,.04],[.07,.12],[.1,.4],[.06,.66],[0,.74]]),p,[0,.02,.055],[1,1,.55]));hd.add(e);return e;});
      var f=face([0,.07,.505],{dx:.24,turn:.32,my:-.2,mz:.09}); hd.add(f.g);
      var cr=grp([0,.52,.62]); bd.add(cr); cr.rotation.z=.5; cr.add(M(G.lathe(G.curve([[0,-.26],[.05,-.14],[.1,.06],[.08,.14],[0,.16]]),20),mat("#FF8A2B",{r:.5}))); for(var i=-1;i<2;i++)cr.add(M(G.sph(.05,12),mat("#4CB05A"),[i*.04,.24,0],[.7,2,.7],[0,0,-i*.4])); two(function(k){bd.add(M(G.sph(.12),m,[k*.14,.5,.6],[1,.9,1]));});
      return {root:r,body:bd,face:f,hat:[1.58,.05,.56],hx:0,eye:[1.21,.63,.24,1],neck:[.82,.36,.36],back:[.72,-.36,.9],tick:function(t,h){hd.rotation.z=Math.sin(t*1.2)*.05;var n=Math.max(0,Math.sin(t*.9))*.25;er[0].rotation.z=.14+Math.sin(t*1.7)*.05-h*.1;er[1].rotation.z=-.16-n-Math.sin(t*1.7+1)*.05+h*.1;er[1].rotation.x=n*.5;cr.position.y=.52+Math.sin(t*6)*.012;}};
    }};
  P.cat={n:["Mırmır","Purrl"],k:["Van kedisi","Van cat"],price:750,col:[["#FFFFFF","#F2A65A"],["#F4A24B","#FFF1DC"],["#7F8797","#E8ECF4"],["#2D2F3D","#7A7F96"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.75,e:.7}),o=mat(b,{r:.75}),pk=mat("#FF9DAE",{r:.6}),bd=grp(); r.add(bd);
      bd.add(M(egg([[0,.04],[.46,.06],[.6,.32],[.46,.7],[.28,.94],[0,1]]),m,null,[1,1,.94])); two(function(k){bd.add(limb(m,.115,.3,[k*.19,.32,.44],[.12,0,k*.04]));bd.add(M(G.sph(.13),m,[k*.2,.14,.52],[1.05,.8,1.2]));bd.add(M(G.sph(.2),m,[k*.42,.18,.22],[1,.85,1.3]));});
      var hd=grp([0,1.26,.08]); bd.add(hd); hd.add(M(G.sph(.58),m,null,[1.14,.93,.92])); two(function(k){var e=grp([k*.38,.4,-.02]);e.rotation.z=-k*.3;e.add(M(G.cone(.27,.5,28),o,[0,.12,0],[1,1,.5]));e.add(M(G.cone(.17,.34,24),pk,[0,.08,.075],[1,1,.35]));hd.add(e);hd.add(M(G.sph(.15),m,[k*.1,-.17,.47],[1,.78,.7]));
        for(var i=0;i<3;i++)hd.add(M(G.cyl(.007,.004,.36,6),mat("#C9CEDB",{r:.4}),[k*.46,-.14+i*.055-.05,.42],null,[0,k*.45,PI/2-k*(i-1)*.2]));});
      hd.add(M(G.sph(.055),pk,[0,-.1,.58],[1.3,.85,.8])); hd.add(M(G.sph(.3),o,[.26,.3,-.02],[1,.75,.9]));
      var f=face([0,.05,.51],{dx:.25,s:1.08,turn:.32,my:-.16,mz:.08,iris:["#39A8F7","#FFA51F"]}); hd.add(f.g);
      bd.add(M(G.tor(.34,.045,0,40),mat("#E5484D"),[0,.9,.02],null,[PI/2,0,0])); bd.add(M(G.sph(.075),mat("#FFC83D",{r:.2,m:.5}),[0,.84,.36]));
      var tl=[];for(var i=0;i<20;i++){var s=M(G.sph(.19-Math.abs(i-9)*.0065,20),i>8?o:m);bd.add(s);tl.push(s);}
      return {root:r,body:bd,face:f,hat:[1.76,.04,.6],eye:[1.31,.66,.25,1.06],neck:[.88,.36,.36],back:[.78,-.42,.95],tick:function(t,h){hd.rotation.z=Math.sin(t*1)*.06;hd.rotation.x=Math.sin(t*1.6)*.02;tl.forEach(function(s,i){var k=i/19,w=Math.sin(t*1.7-k*2.2)*.3*k;s.position.set(.3+k*.55+Math.sin(k*3)*.1+w,.14+k*k*1.15,-.34-k*.12);});}};
    }};
  P.owl={n:["Bilge","Sage"],k:["Baykuş","Owl"],price:900,col:[["#8A5A3C","#FFE3B8"],["#4B5C9A","#DDE6FF"],["#C7682F","#FFE9C9"],["#2F8074","#D6F5E8"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,.94,0]),m=mat(a,{r:.7}),c=mat(b,{r:.75}),o=mat("#FFB02E",{r:.35}); r.add(bd);
      bd.add(M(egg([[0,-.8],[.46,-.74],[.72,-.3],[.7,.24],[.54,.68],[.26,.9],[0,.92]]),m,null,[1,1,.92])); bd.add(M(G.sph(.54,44),c,[0,-.26,.2],[.92,.84,.96]));
      for(var y=0;y<3;y++)for(var x=0;x<3+(y%2);x++){var px=(x-(2+(y%2))/2)*.2;bd.add(M(G.sph(.075,14),m,[px,-.1-y*.16,.7-Math.abs(px)*.34-Math.abs(y-1)*.03],[1,.6,.35]));}
      two(function(k){bd.add(M(G.sph(.36,40),c,[k*.27,.34,.4],[1,1,.6]));bd.add(M(G.cone(.15,.4,20),m,[k*.4,.88,.02],[1,1,.6],[0,0,-k*.45]));bd.add(M(G.tor(.29,.03,0,44),mat("#FFC83D",{r:.2,m:.5}),[k*.27,.34,.6],null,[0,k*.18,0]));}); bd.add(M(G.cyl(.02,.02,.1,10),mat("#FFC83D",{r:.2,m:.5}),[0,.36,.64],null,[0,0,PI/2]));
      var f=face([0,.34,.625],{dx:.27,s:1.3,turn:.18,beak:1,cheek:0}); bd.add(f.g); var bk=M(G.lathe(G.curve([[.1,0],[.07,.1],[0,.2]]),20),o,[0,.2,.66],[.9,1,.7],[PI-.5,0,0]); bd.add(bk); f.beak(bk);
      var wg=two(function(k){var p=grp([k*.62,.2,0]);[0,1,2].forEach(function(i){p.add(M(G.sph(.3),m,[k*(.08-i*.03),-.2-i*.17,-.02],[.3,.95-i*.18,.8-i*.12],[0,0,k*.2]));});bd.add(p);return p;});
      two(function(k){for(var i=-1;i<2;i++)r.add(M(G.sph(.075,14),o,[k*.26+i*.1,.07,.36],[1,.8,1.6]));});
      return {root:r,body:bd,face:f,hat:[1.8,.02,.62],eye:[1.28,.72,.27,1.3],neck:[.8,.62,.6],back:[.95,-.6,1],tick:function(t,h){bd.rotation.z=Math.sin(t*1.1)*.05;wg[0].rotation.z=-.05-h*(1.2+Math.sin(t*18)*.4);wg[1].rotation.z=.05+h*(1.2+Math.sin(t*18)*.4);bd.scale.y=1+Math.sin(t*2)*.012;}};
    }};
  P.turtle={n:["Caretta","Shelly"],k:["Deniz kaplumbağası","Sea turtle"],price:1000,col:[["#5DBE7E","#B9702F"],["#46B4C8","#E0884A"],["#9BCB4F","#7A4E9E"],["#F2A9B8","#C9577A"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.5}),s=mat(b,{r:.4}),cr=mat("#FFF0C9",{r:.7}),bd=grp([0,.74,0]); r.add(bd);
      bd.add(M(G.sph(.76,48),s,[0,.02,-.16],[1.08,1.04,.8])); bd.add(M(G.tor(.68,.1,0,56),s,[0,.02,.06],[1.08,1.04,1])); bd.add(M(G.sph(.58),cr,[0,-.01,.12],[1.02,.98,.68]));
      for(var i=0;i<7;i++){var q=i?[Math.cos(i*PI/3)*.42,Math.sin(i*PI/3)*.42]:[0,0];bd.add(M(G.sph(.2,6),mat("#8E4F1E",{r:.5}),[q[0],q[1],-.62+Math.hypot(q[0],q[1])*.45],[1,1,.35]));}
      var hd=grp([0,.82,.16]); bd.add(hd); hd.add(M(G.sph(.46),m,null,[1.12,.96,.98])); [[-.2,.3,.22,.07],[.05,.4,.14,.09],[.26,.27,.2,.06]].forEach(function(q){hd.add(M(G.sph(q[3],14),s,[q[0],q[1],q[2]],[1,.7,1]));});
      var f=face([0,.03,.43],{dx:.24,s:1,turn:.34,my:-.02}); hd.add(f.g);
      var fl=two(function(k){var p=grp([k*.62,.18,.14]);p.add(M(G.sph(.3),m,[k*.24,-.08,.02],[1.25,.5,.32],[0,k*.2,-k*.6]));bd.add(p);return p;}); feet(m,.36,1.2,.26).forEach(function(x){r.add(x);});
      return {root:r,body:bd,face:f,hat:[1.94,.12,.58],eye:[1.61,.72,.24,1],neck:[1.2,.4,.4],back:[.8,-.7,1],tick:function(t,h){hd.rotation.z=Math.sin(t*.9)*.09;hd.position.y=.82+Math.sin(t*1.6)*.025;fl[0].rotation.z=Math.sin(t*1.8)*.2-h*1.2;fl[1].rotation.z=-Math.sin(t*1.8)*.2+h*1.2;}};
    }};
  P.axo={n:["Lila","Axie"],k:["Aksolotl","Axolotl"],price:1150,col:[["#FFB7D0","#F2558A"],["#C9B6FF","#7A55E8"],["#A8E6F0","#2F9FC4"],["#FFE08A","#FF8A3D"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.4}),g=mat(b,{r:.55}),lt=mat("#FFF3F7",{r:.6}),bd=grp(); r.add(bd);
      bd.add(M(egg([[0,.05],[.36,.08],[.46,.34],[.36,.7],[0,.92]]),m)); bd.add(M(G.sph(.32),lt,[0,.42,.2],[.85,1,.7]));
      var hd=grp([0,1.16,.06]); bd.add(hd); hd.add(M(G.sph(.6,48),m,null,[1.28,.86,.92]));
      var gi=[]; two(function(k){[0,1,2].forEach(function(i){var p=grp([k*(.6-i*.03),.26-i*.2,-.1]);p.rotation.z=-k*(.75+i*.42);var L=.62-Math.abs(i-1)*.06;p.add(M(G.lathe(G.curve([[.06,0],[.055,L*.5],[0,L]]),14),g));for(var j=0;j<6;j++){var y=.12+j*L*.14;two(function(q){p.add(M(G.sph(.06-j*.004,12),g,[q*.075,y,0],[1.5,.55,.6],[0,0,q*.6]));});}hd.add(p);gi.push({p:p,z:p.rotation.z,i:i,k:k});});});
      var f=face([0,.02,.545],{dx:.36,s:.95,turn:.42,my:.02,cheek:b}); hd.add(f.g);
      var tl=grp([0,.3,-.36]); bd.add(tl); tl.add(M(G.shape(function(s){s.moveTo(0,-.2);s.quadraticCurveTo(.5,-.3,.95,.12);s.quadraticCurveTo(.6,.5,0,.26);},.06,.05),g,[0,0,0],[.9,.9,1])); tl.add(M(G.lathe(G.curve([[0,0],[.17,.1],[.1,.5],[0,.86]]),18),m,[0,.02,0],[1,1,1],[0,0,-1.45]));
      var hn=two(function(k){var p=grp([k*.36,.62,.18]);p.add(limb(m,.075,.16,[k*.06,-.08,.06],[.5,0,k*.6]));p.add(M(G.sph(.09),m,[k*.13,-.17,.13]));bd.add(p);return p;}); feet(m,.24,.85,.24).forEach(function(x){r.add(x);});
      return {root:r,body:bd,face:f,hat:[1.62,.05,.6],eye:[1.2,.68,.36,.95],neck:[.78,.36,.34],back:[.8,-.36,1.15],tick:function(t,h){hd.rotation.z=Math.sin(t*1.1)*.05;gi.forEach(function(q){q.p.rotation.z=q.z+Math.sin(t*2.2+q.i*.8)*.1*q.k-h*.25*q.k*-1;});tl.rotation.y=Math.sin(t*2)*.4-.2;hn[0].rotation.z=-h*1.9;hn[1].rotation.z=h*1.9;}};
    }};
  P.panda={n:["Bambu","Bamboo"],k:["Panda","Panda"],price:1500,col:[["#FFFFFF","#2A2C3A"],["#FFF1DC","#8A4B2A"],["#E9F7FF","#2F5D9E"],["#FFE9F2","#B0407A"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.8,e:.7}),d=mat(b,{r:.7}),bd=grp(); r.add(bd);
      bd.add(M(egg([[0,.04],[.5,.06],[.68,.38],[.54,.76],[.3,1],[0,1.04]]),m,null,[1,1,.95])); bd.add(M(G.tor(.42,.2,0,48),d,[0,.82,0],[1,1,.85],[PI/2,0,0]));
      two(function(k){var ft=M(G.sph(.24),d,[k*.44,.2,.42],[1,1,.8]);r.add(ft);r.add(M(G.sph(.12),mat("#F2B6A8",{r:.8}),[k*.45,.19,.59],[1,1,.35]));[-1,0,1].forEach(function(i){r.add(M(G.sph(.042,10),mat("#F2B6A8",{r:.8}),[k*.45+i*.09,.34-Math.abs(i)*.03,.57],[1,1,.5]));});});
      var hd=grp([0,1.34,.06]); bd.add(hd); hd.add(M(G.sph(.6),m,null,[1.14,.94,.94])); two(function(k){hd.add(M(G.sph(.2),d,[k*.5,.44,-.02],[1,1,.65]));hd.add(M(G.sph(.17),d,[k*.25,.03,.49],[.95,1.2,.45],[0,k*.3,k*.5]));}); hd.add(M(G.sph(.22),m,[0,-.18,.45],[1.1,.75,.8])); hd.add(M(G.sph(.07),INK,[0,-.1,.63],[1.3,.85,.8]));
      var f=face([0,.05,.57],{dx:.24,s:.86,turn:.3,my:-.2,mz:.07,ring:"#FFFFFF"}); hd.add(f.g);
      var hn=two(function(k){var p=grp([k*.5,.78,.16]);p.add(limb(d,.13,.24,[k*.02,-.14,.14],[.9,0,k*.2]));bd.add(p);return p;});
      var bm=grp([.36,.56,.6]); bm.rotation.z=-.32; bd.add(bm); for(var i=0;i<4;i++){bm.add(M(G.cyl(.052,.052,.2,16),mat("#7CC04A",{r:.4}),[0,-.3+i*.21,0]));bm.add(M(G.tor(.052,.014,0,20),mat("#5A9A32"),[0,-.2+i*.21,0],null,[PI/2,0,0]));} two(function(k){bm.add(M(H.leafG(),mat("#58B04A",{r:.5}),[0,.42,0],.26,[0,0,-k*.9]));});
      return {root:r,body:bd,face:f,hat:[1.86,.02,.62],eye:[1.39,.72,.24,.96],neck:[.96,.5,.5],back:[.85,-.5,1],tick:function(t,h){hd.rotation.z=Math.sin(t*1)*.07;bd.rotation.z=Math.sin(t*1)*.025;hn[0].rotation.x=-h*1.7;bm.rotation.z=-.32+Math.sin(t*1.4)*.06;bm.position.y=.56+h*.12;}};
    }};
  P.dog={n:["Paşa","Pasha"],k:["Kangal yavrusu","Kangal puppy"],price:2000,col:[["#E8C48E","#3B2E2C"],["#F4F1EA","#8A6A55"],["#B98A5E","#2C2323"],["#9AA3B5","#363B4C"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.75}),d=mat(b,{r:.65}),w=mat("#FFF6E8",{r:.8}),bd=grp(); r.add(bd);
      bd.add(M(egg([[0,.04],[.46,.06],[.58,.34],[.48,.72],[.3,.96],[0,1.02]]),m,null,[1,1,.94])); bd.add(M(G.sph(.38),w,[0,.52,.26],[.8,1.05,.74])); two(function(k){bd.add(limb(m,.13,.3,[k*.22,.34,.44],[.1,0,k*.04]));bd.add(M(G.sph(.15),w,[k*.23,.14,.53],[1.05,.8,1.2]));bd.add(M(G.sph(.22),m,[k*.45,.19,.2],[1,.85,1.3]));});
      var hd=grp([0,1.3,.08]); bd.add(hd); hd.add(M(G.sph(.57),m,null,[1.1,.96,.94])); hd.add(M(G.sph(.29),d,[0,-.17,.42],[1.12,.82,.92])); hd.add(M(G.sph(.095),INK,[0,-.06,.68],[1.3,.9,.8]));
      var er=two(function(k){var e=grp([k*.5,.3,.02]);e.add(M(egg([[0,-.56],[.15,-.42],[.2,-.16],[.12,.04],[0,.08]]),d,null,[1,1,.42]));e.rotation.z=k*.36;hd.add(e);return e;}); two(function(k){hd.add(M(G.sph(.05,12),d,[k*.22,.33,.44],[1.5,.6,.5],[0,0,-k*.35]));});
      var tg=M(G.sph(.1),mat("#FF7C93",{r:.35}),[0,-.36,.6],[.85,1.3,.4],[.2,0,0]); hd.add(tg);
      var f=face([0,.09,.525],{dx:.25,s:1,turn:.32,my:-.34,mz:.14}); hd.add(f.g);
      var tl=[];for(var i=0;i<9;i++){var s=M(G.sph(.17-i*.007,20),i>6?d:m);bd.add(s);tl.push(s);} bd.add(M(G.tor(.37,.055,0,40),mat("#2F6BFF"),[0,.93,.02],null,[PI/2,0,0])); bd.add(M(G.cyl(.085,.085,.03,24),mat("#FFC83D",{r:.2,m:.5}),[0,.84,.4],null,[PI/2-.2,0,0]));
      return {root:r,body:bd,face:f,hat:[1.82,.04,.6],eye:[1.39,.68,.25,1],neck:[.9,.4,.4],back:[.82,-.44,.95],tick:function(t,h){hd.rotation.z=Math.sin(t*1.2)*.08;tg.scale.y=.13+Math.sin(t*7)*.02;er[0].rotation.z=-.36-Math.abs(Math.sin(t*1.2))*.08-h*.5;er[1].rotation.z=.36+Math.abs(Math.sin(t*1.2))*.08+h*.5;var w=Math.sin(t*(8+h*8))*.22;tl.forEach(function(s,i){var k=i/8,A1=k*4.4;s.position.set(.12+Math.cos(A1-1.2)*.26+w*k+.06,.52+Math.sin(A1-1.2)*.28+k*.3,-.56-k*.08);});}};
    }};
  P.astro={n:["Nova","Nova"],k:["Astronot","Astronaut"],price:2900,col:[["#F5F7FB","#FF7A3D"],["#FFD6E4","#8A5CF6"],["#C9F2E6","#1F8F7A"],["#3B4164","#FFC83D"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.45}),o=mat(b,{r:.35}),g=mat("#AEB6C8",{r:.3,m:.4}),bd=grp([0,.24,0]); r.add(bd);
      bd.add(M(egg([[0,0],[.36,.02],[.48,.2],[.46,.5],[.32,.72],[0,.74]]),m,null,[1,1,.9])); bd.add(M(G.rbox(.42,.26,.1,.07),g,[0,.42,.42])); [["#FF5A5F",-.11],["#FFD23F",0],["#3AD0A0",.11]].forEach(function(q){bd.add(M(G.sph(.036,12),mat(q[0],{glow:q[0],gi:.4}),[q[1],.45,.48]));}); bd.add(M(G.rbox(.7,.62,.3,.12),o,[0,.42,-.46]));
      bd.add(M(G.tor(.36,.07,0,48),o,[0,.72,0],null,[PI/2,0,0]));
      var hd=grp([0,1.16,0]); bd.add(hd); hd.add(M(G.sph(.44),mat("#FFD9B8",{r:.7}),[0,-.02,.02])); hd.add(M(new T.SphereGeometry(.455,32,18,0,PI*2,0,PI*.42),mat("#6A3E2A",{r:.8}),[0,0,-.02],[1.02,1.02,1.02],[-.35,0,0])); hd.add(M(G.sph(.15),mat("#6A3E2A",{r:.8}),[.12,.38,.24],[1.3,.6,.8],[0,0,-.3]));
      var gl=M(G.sph(.64,48),new T.MeshPhysicalMaterial({color:0xdff1ff,transparent:true,opacity:.2,roughness:.03,clearcoat:1,depthWrite:false,envMapIntensity:2})); gl.castShadow=false;gl.renderOrder=5; hd.add(gl); hd.add(M(G.tor(.645,.04,PI,56),m,[0,0,-.02],null,[0,PI/2,0])); two(function(k){hd.add(M(G.cyl(.13,.13,.12),o,[k*.64,0,0],null,[0,0,PI/2]));}); hd.add(M(G.cyl(.018,.018,.24,8),g,[.72,.2,0])); hd.add(M(G.sph(.055),mat("#FF5A5F",{glow:"#FF2A2F",gi:.7}),[.72,.34,0]));
      var f=face([0,-.02,.44],{dx:.19,s:.86,turn:.28}); hd.add(f.g);
      var ar=two(function(k){var p=grp([k*.46,.56,.04]);p.add(limb(m,.12,.22,[k*.1,-.14,.02],[0,0,k*.5]));p.add(M(G.tor(.115,.035,0,28),o,[k*.17,-.26,.02],null,[PI/2,k*.5,0]));p.add(M(G.sph(.13),m,[k*.21,-.34,.02]));bd.add(p);return p;}); two(function(k){r.add(limb(m,.15,.12,[k*.22,.24,0]));}); feet(o,.23,.95,.08).forEach(function(x){r.add(x);});
      var pl=grp(); r.add(pl); pl.add(M(G.sph(.15,28),mat("#FFC24D",{r:.5}))); pl.add(M(G.tor(.24,.022,0,48),mat("#FF7FA8"),null,[1,1,.5],[PI/2-.35,.3,0]));
      return {root:r,body:bd,face:f,air:.1,hat:[2.0,0,.66],eye:[1.38,.55,.19,.88],neck:[.98,.36,.42],back:[.8,-.62,.95],tick:function(t,h){bd.position.y=.3+Math.sin(t*1.3)*.07;bd.rotation.z=Math.sin(t*.9)*.05;hd.rotation.z=Math.sin(t*1.1+1)*.05;ar[0].rotation.z=-Math.sin(t*1.3)*.15-h*2;ar[1].rotation.z=.5+Math.sin(t*1.3)*.25+h*1.6;pl.position.set(Math.cos(t*.7)*1.05,1.55+Math.sin(t*.7)*.25,Math.sin(t*.7)*.8);pl.rotation.y=t;}};
    }};
  P.unicorn={n:["Masal","Fable"],k:["Tek boynuzlu at","Unicorn"],price:3300,col:[["#FFFFFF","#FF8AC2"],["#E6DCFF","#7A5CFF"],["#D8F6FF","#2FB4E8"],["#FFE9C9","#FF9A3D"]],
    build:function(a,b){
      var r=grp(),m=mat(a,{r:.5,e:.8}),d=mat(b,{r:.5}),bd=grp(),RB=["#FF6B8B","#FF9F45","#FFD93D","#5ED08A","#4DA8FF","#9B7BFF"]; r.add(bd);
      bd.add(M(egg([[0,.06],[.42,.08],[.56,.36],[.46,.72],[.3,.98],[0,1.02]]),m,null,[1,1,.98])); two(function(k){bd.add(limb(m,.13,.24,[k*.24,.32,.38],[.12,0,0]));bd.add(M(G.cyl(.14,.16,.14,28),d,[k*.24,.1,.42]));bd.add(M(G.cyl(.14,.16,.14,28),d,[k*.44,.08,.02]));bd.add(M(G.sph(.2),m,[k*.42,.24,.06]));});
      var hd=grp([0,1.28,.1]); bd.add(hd); hd.add(M(G.sph(.53),m,null,[1.06,.98,.96])); hd.add(M(G.sph(.33),m,[0,-.2,.34],[1.08,.76,.86])); two(function(k){hd.add(M(G.sph(.028,10),d,[k*.1,-.16,.62]));var e=grp([k*.36,.42,-.04]);e.rotation.z=-k*.35;e.add(M(G.lathe(G.curve([[.1,0],[.12,.12],[.06,.28],[0,.36]]),20),m,null,[1,1,.6]));e.add(M(G.lathe(G.curve([[.06,.02],[.07,.12],[.03,.22],[0,.28]]),16),mat("#FFC1D8"),[0,0,.035],[1,1,.55]));hd.add(e);});
      var hr=grp([0,.46,.24]); hr.rotation.x=.32; hd.add(hr); hr.add(M(G.lathe([[.115,0],[.085,.2],[.045,.42],[0,.6]],28),mat("#FFC933",{r:.18,m:.45,e:1.5}))); for(var i=0;i<4;i++)hr.add(M(G.tor(.1-i*.022,.016,0,28),mat("#FFE79A",{r:.2,m:.3}),[0,.07+i*.12,0],null,[PI/2-.25,0,0]));
      var mn=[]; for(i=0;i<9;i++){var A1=-.55+i*.32,s=M(G.sph(.19-(i>5?(i-5)*.012:0),22),mat(RB[i%6],{r:.55}),[Math.sin(i*2.1)*.1+(i>3?.12:0),.52-Math.pow(Math.max(0,i-1),1.35)*.072,-.02-Math.sin(Math.min(2.2,i*.32))*.52+.12]);hd.add(s);mn.push(s);} [["#FF6B8B",-.2,.44,.36,.13],["#FFD93D",-.32,.32,.36,.1],["#4DA8FF",.18,.46,.32,.11]].forEach(function(q){hd.add(M(G.sph(q[4],18),mat(q[0],{r:.55}),[q[1],q[2],q[3]],[1.2,.9,.8]));});
      var f=face([0,.08,.485],{dx:.25,s:1.05,turn:.34,my:-.32,mz:.12}); hd.add(f.g);
      var tl=[]; for(i=0;i<8;i++){s=M(G.sph(.2-i*.012,20),mat(RB[i%6],{r:.55}));bd.add(s);tl.push(s);}
      var sp=[]; for(i=0;i<4;i++){s=M(G.shape(H.star5(.08,.035),.015,.01),mat("#FFE08A",{glow:"#FFC933",gi:.6}));r.add(s);sp.push(s);}
      return {root:r,body:bd,face:f,hat:[1.7,-.06,.5],hatPush:hr,eye:[1.36,.68,.25,1.04],neck:[.9,.4,.4],back:[.8,-.46,1],tick:function(t,h){hd.rotation.z=Math.sin(t*1.1)*.06;hd.rotation.x=Math.sin(t*1.7)*.03;mn.forEach(function(s,i){s.scale.setScalar(1+Math.sin(t*2-i*.6)*.05);});tl.forEach(function(s,i){var k=i/7;s.position.set(.2+k*.62+Math.sin(t*2-k*2)*.12*k,.72+Math.sin(k*2.6)*.3-k*k*.7,-.5-k*.1);});sp.forEach(function(s,i){var q=(t*.35+i/4)%1,A2=i*1.7+t*.5;s.position.set(Math.cos(A2)*.95,.6+q*1.5,Math.sin(A2)*.5);s.scale.setScalar(Math.sin(q*PI)*1.2+.01);s.rotation.z=t+i;});}};
    }};
  P.phoenix={n:["Anka","Phoenix"],k:["Zümrüdüanka","Phoenix"],price:5000,col:[["#F2452F","#FFC02E"],["#2F6BFF","#7CF3FF"],["#8A3FE0","#FF8AE0"],["#14A06E","#D9FF6B"]],
    build:function(a,b){
      var r=grp(),bd=grp([0,.98,0]),m=mat(a,{r:.42,glow:a,gi:.1}),y=mat(b,{r:.38,glow:b,gi:.28}),md=mat("#FF8A2B",{r:.4}); r.add(bd);
      var c1=new T.Color(a).lerp(new T.Color(b),.45); md.color.copy(c1.convertSRGBToLinear()); function fth(L,W){return G.lathe(G.curve([[0,0],[W*.7,L*.2],[W,L*.55],[W*.6,L*.85],[0,L]]),18);}
      bd.add(M(egg([[0,-.66],[.36,-.6],[.56,-.22],[.5,.16],[.4,.5],[.26,.8],[0,.88]]),m,null,[1,1,.94])); bd.add(M(G.sph(.42,40),y,[0,-.18,.19],[.92,.95,.92])); for(var i=0;i<3;i++)two(function(k){bd.add(M(G.sph(.1,14),md,[k*(.08+(i%2)*.09),.04-i*.14,.565-(i%2)*.03],[1,.65,.4]));});
      var f=face([0,.44,.41],{dx:.21,s:1.05,turn:.36,beak:1,cheek:"#FF8A6A"}); bd.add(f.g); var bk=M(G.lathe(G.curve([[.1,0],[.08,.1],[0,.24]]),22),mat("#FFB42B",{r:.25}),[0,.3,.44],[1.05,1,.75],[PI/2+.35,0,0]); bd.add(bk); f.beak(bk);
      var cr=grp([0,.84,-.04]); bd.add(cr); [[-.5,.42,0],[-.22,.6,1],[.08,.72,2],[.36,.56,1],[.62,.38,0]].forEach(function(q){var x=M(fth(q[1],.09),[m,md,y][q[2]],[q[0]*.18,0,-Math.abs(q[0])*.08],[1,1,.6],[-.15,0,-q[0]*.9]);cr.add(x);});
      var wg=two(function(k){var p=grp([k*.44,.2,-.1]);for(var j=0;j<3;j++)for(var i=0;i<5-j;i++){var x=M(fth(.98-j*.24-i*.06,.13),[m,md,y][j],[k*(.05+i*.05),-.02-i*.03,j*.055],[1,1,.35],[0,0,-k*(.55+i*.36)]);p.add(x);}bd.add(p);return p;});
      var tl=[]; [-2,-1,0,1,2].forEach(function(k){var p=grp([k*.08,-.42,-.36]);p.add(M(fth(1.35-Math.abs(k)*.16,.13),k%2?md:m,null,[1,1,.35]));p.add(M(G.sph(.11,18),y,[0,1.08-Math.abs(k)*.14,.05],[1,1.2,.4]));p.add(M(G.sph(.055,14),mat("#2F6BFF",{r:.2}),[0,1.08-Math.abs(k)*.14,.09],[1,1.2,.4]));bd.add(p);tl.push({p:p,k:k});});
      two(function(k){r.add(limb(mat("#FFB42B",{r:.3}),.045,.14,[k*.18,.24,.04]));for(var i=-1;i<2;i++)r.add(M(G.sph(.055,12),mat("#FFB42B",{r:.3}),[k*.18+i*.075,.06,.14],[1,.8,1.9]));});
      var em=[]; for(i=0;i<9;i++){var x=M(G.sph(.045,10),mat("#FFC02E",{glow:i%2?a:b,gi:1.3}));x.castShadow=false;r.add(x);em.push(x);}
      return {root:r,body:bd,face:f,air:.08,hat:[1.84,.02,.52],hatPush:cr,eye:[1.44,.54,.21,1.04],neck:[1.04,.42,.44],back:[1,-.5,1],wings:wg,tick:function(t,h){bd.position.y=1.02+Math.sin(t*1.6)*.07;var fl=Math.sin(t*(2.4+h*12))*(.16+h*.35);wg[0].rotation.z=fl-.1+h*.4;wg[1].rotation.z=-fl+.1-h*.4;wg[0].rotation.y=.2;wg[1].rotation.y=-.2;tl.forEach(function(q){q.p.rotation.z=-q.k*.34+Math.sin(t*1.5+q.k*.6)*.06;q.p.rotation.x=-.55+Math.sin(t*1.2)*.04;});cr.rotation.z=Math.sin(t*2.2)*.08;em.forEach(function(s,i){var q=(t*.4+i/9)%1,A1=i*2.4+t*.6;s.position.set(Math.cos(A1)*(.75+q*.3),.2+q*2,Math.sin(A1)*.55);s.scale.setScalar(Math.sin(q*PI)*(1+i%3*.35)+.01);});}};
    }};

  /* ---------- aksesuarlar ---------- */
  function add(id,tr,en,slot,price,build){A[id]={n:[tr,en],slot:slot,price:price,build:build};}
  add("party","Parti külahı","Party hat","hat",90,function(){var g=grp();g.add(M(G.cone(.4,.86,36),mat("#FF5C8A",{r:.5}),[0,.43,0]));[["#FFD93D",.16,.33],["#4DA8FF",.4,.215],["#5ED08A",.6,.12]].forEach(function(q){g.add(M(G.tor(q[2],.035,0,40),mat(q[0]),[0,q[1],0],null,[PI/2,0,0]));});g.add(M(G.sph(.12),mat("#FFFFFF",{r:1}),[0,.88,0]));return g;});
  add("santa","Yılbaşı şapkası","Santa hat","hat",200,function(){var g=grp(),m=mat("#E23B45",{r:.85}),w=mat("#FFFFFF",{r:1});g.add(M(G.tor(.5,.13,0,48),w,[0,.06,0],null,[PI/2,0,0]));g.add(M(G.lathe(G.curve([[.5,.02],[.44,.3],[.28,.56],[.12,.7],[0,.74]])),m));g.add(M(G.tube([[0,.62,0],[.2,.74,0],[.42,.62,.04],[.52,.36,.08]],.12),m));g.add(M(G.sph(.15),w,[.54,.24,.09]));return g;});
  add("chef","Aşçı şapkası","Chef hat","hat",180,function(){var g=grp(),w=mat("#FFFFFF",{r:.8,e:.7});g.add(M(G.cyl(.42,.4,.36),w,[0,.16,0]));[[0,.5,0,.36],[-.27,.45,.08,.25],[.27,.45,.08,.25],[0,.46,.27,.25],[0,.46,-.25,.25]].forEach(function(q){g.add(M(G.sph(q[3]),w,[q[0],q[1],q[2]]));});return g;});
  add("cowboy","Kovboy şapkası","Cowboy hat","hat",240,function(){var g=grp(),m=mat("#A8683A",{r:.75}),b=G.cyl(.82,.82,.05,64),p=b.attributes.position;for(var i=0;i<p.count;i++)p.setY(i,p.getY(i)+Math.pow(Math.abs(p.getX(i)),2)*.42);b.computeVertexNormals();g.add(M(b,m,[0,.02,0],[1,1,.78]));g.add(M(G.lathe(G.curve([[.42,0],[.4,.24],[.32,.46],[.14,.42],[0,.38]])),m,[0,.02,0],[1,1,.86]));g.add(M(G.tor(.42,.04,0,48),mat("#5B2F18"),[0,.09,0],[1,.86,1],[PI/2,0,0]));g.add(M(G.shape(H.star5(.09,.04),.02,.01),mat("#FFC83D",{r:.2,m:.5}),[0,.13,.385]));return g;});
  add("phones","Kulaklık","Headphones","hat",260,function(){var g=grp(),d=mat("#23263A",{r:.35}),c=mat("#FF5C8A",{r:.35});g.add(M(G.tor(.82,.06,PI,48),d,[0,-.42,-.05]));[-1,1].forEach(function(k){g.add(M(G.cyl(.25,.25,.16),c,[k*.84,-.46,-.05],null,[0,0,PI/2]));g.add(M(G.tor(.19,.075,0,32),d,[k*.76,-.46,-.05],null,[0,PI/2,0]));g.add(M(G.cyl(.12,.12,.03),mat("#FFFFFF"),[k*.93,-.46,-.05],null,[0,0,PI/2]));});return g;});
  add("bunny","Tavşan kulağı","Bunny ears","hat",160,function(){var g=grp(),w=mat("#FFFFFF",{r:.8}),p=mat("#FFA9BF",{r:.8});g.add(M(G.tor(.52,.04,PI,40),p,[0,-.14,0]));[-1,1].forEach(function(k){var e=grp([k*.24,.3,0]);e.rotation.z=-k*.18;e.add(M(G.sph(.17),w,[0,.34,0],[.85,2.6,.45]));e.add(M(G.sph(.1),p,[0,.34,.055],[.85,2.9,.35]));g.add(e);});return g;});
  add("wizard","Büyücü şapkası","Wizard hat","hat",380,function(){var g=grp(),m=mat("#4B36B8",{r:.6}),y=mat("#FFD34D",{r:.3,glow:"#FFB300",gi:.25});g.add(M(G.cyl(.78,.8,.05,56),m,[0,.02,0]));g.add(M(G.lathe(G.curve([[.48,0],[.4,.3],[.24,.7],[.1,1.02],[0,1.08]])),m,null,null,[0,0,-.06]));g.add(M(G.sph(.1),m,[.2,1.08,0],[1.8,.9,.9],[0,0,-.5]));g.add(M(G.tor(.47,.05,0,48),y,[0,.09,0],null,[PI/2,0,0]));[[-.12,.4,.39,.1],[.16,.62,.27,.07],[.12,.27,.46,.05]].forEach(function(q){g.add(M(G.shape(H.star5(q[3],q[3]*.45),.015,.01),y,[q[0],q[1],q[2]],null,[-.3,0,.2]));});return g;});
  add("halo","Hale","Halo","hat",500,function(){var g=grp();g.add(M(G.tor(.42,.055,0,56),mat("#FFE28A",{r:.2,glow:"#FFC933",gi:.85}),[0,.42,0],null,[PI/2-.12,0,0]));return g;});
  add("shades","Güneş gözlüğü","Sunglasses","eye",180,function(dx){var g=grp(),m=mat("#15161F",{r:.08,e:1.8});[-1,1].forEach(function(k){g.add(M(G.shape(function(s){s.moveTo(-.2,.12);s.lineTo(.2,.12);s.quadraticCurveTo(.22,-.16,0,-.17);s.quadraticCurveTo(-.22,-.16,-.2,.12);},.03,.03),m,[k*Math.max(dx,.24),0,.05]));});g.add(M(G.rbox(.2,.05,.05,.02),m,[0,.1,.05]));return g;});
  add("hglass","Kalp gözlük","Heart glasses","eye",240,function(dx){var g=grp(),m=mat("#FF3D6E",{r:.2});[-1,1].forEach(function(k){var x=k*Math.max(dx,.25);g.add(M(G.shape(H.heart,.05,.05),m,[x,0,.03],.34));g.add(M(G.shape(H.heart,.03,.03),mat("#5A0F2C",{r:.06,e:1.6}),[x,0,.075],.24));});g.add(M(G.rbox(.12,.045,.04,.02),m,[0,.04,.04]));return g;});
  add("mono","Monokl","Monocle","eye",200,function(dx){var g=grp(),m=mat("#FFC83D",{r:.2,m:.5}),x=Math.max(dx,.22);g.add(M(G.tor(.2,.03,0,40),m,[x,0,.05]));g.add(M(G.cyl(.19,.19,.01),mat("#DFF1FF",{r:.05,op:.3}),[x,0,.05],null,[PI/2,0,0]));g.add(M(G.tube([[x+.2,-.02,.04],[x+.28,-.24,.02],[x+.2,-.5,-.04]],.012),m));return g;});
  add("hero","Kahraman maskesi","Hero mask","eye",150,function(dx){var g=grp(),m=mat("#2F6BFF",{r:.45}),w=dx+.24;g.add(M(G.shape(function(s){s.moveTo(-w,.16);s.quadraticCurveTo(0,.1,w,.16);s.quadraticCurveTo(w+.02,-.16,dx,-.18);s.quadraticCurveTo(.06,-.16,0,-.06);s.quadraticCurveTo(-.06,-.16,-dx,-.18);s.quadraticCurveTo(-w-.02,-.16,-w,.16);[-1,1].forEach(function(k){var h=new T.Path();h.absellipse(k*dx,0,.115,.14,0,PI*2,true);s.holes.push(h);});},.02,.02),m,[0,0,-.01]));return g;});
  add("bell","Çıngıraklı tasma","Bell collar","neck",90,function(){var g=grp(),y=mat("#FFC83D",{r:.2,m:.5});g.add(M(G.sph(.13),y,[0,-.04,.04]));g.add(M(G.tor(.13,.018,0,30),y,[0,-.04,.04],null,[PI/2,0,0]));g.add(M(G.sph(.03,10),INK,[0,-.1,.145]));[-1,1].forEach(function(k){g.add(M(G.rbox(.2,.08,.05,.03),mat("#E5484D"),[k*.17,.06,-.01],null,[0,k*.35,k*.25]));});return g;});
  add("band","Bandana","Bandana","neck",110,function(){var g=grp(),m=mat("#E5484D",{r:.8});g.add(M(G.shape(function(s){s.moveTo(-.36,.1);s.quadraticCurveTo(0,0,.36,.1);s.quadraticCurveTo(.2,-.2,0,-.36);s.quadraticCurveTo(-.2,-.2,-.36,.1);},.02,.025),m,[0,0,0],null,[-.15,0,0]));[[-.14,.0],[.14,.0],[0,-.1],[0,-.24]].forEach(function(q){g.add(M(G.sph(.03,10),mat("#FFFFFF"),[q[0],q[1],.045],[1,1,.4]));});return g;});
  add("pearl","İnci kolye","Pearls","neck",280,function(){var g=grp();for(var i=0;i<11;i++){var a=(i-5)*.2;g.add(M(G.sph(.055+(i===5?.02:0),18),mat("#FFFDF6",{r:.12,e:1.5}),[Math.sin(a)*.42,-.06-Math.cos(a)*.12+.08,Math.cos(a)*.16-.14]));}return g;});
  add("medal","Madalya","Medal","neck",350,function(){var g=grp(),y=mat("#FFC02B",{r:.22,m:.5,e:1.4});[-1,1].forEach(function(k){g.add(M(G.rbox(.09,.34,.03,.015),mat(k<0?"#E5484D":"#2F6BFF"),[k*.09,.0,.0],null,[0,0,-k*.5]));});g.add(M(G.cyl(.15,.15,.05,40),y,[0,-.24,.03],null,[PI/2,0,0]));g.add(M(G.shape(H.star5(.08,.036),.02,.01),mat("#FFF0C0"),[0,-.24,.07]));return g;});
  add("cape","Pelerin","Cape","back",450,function(){var g=grp(),m=mat("#D8293F",{r:.65,side:1}),b=new T.PlaneGeometry(1.5,1.25,24,16),p=b.attributes.position;for(var i=0;i<p.count;i++){var x=p.getX(i),y=p.getY(i),q=(.625-y)/1.25;p.setX(i,x*(.52+q*.62));p.setZ(i,-Math.cos(x*1.5)*.12-q*.3+Math.sin(x*9)*.05*q);}b.computeVertexNormals();g.add(M(b,m,[0,-.34,0]));g.userData.tick=function(t){g.rotation.x=.12+Math.sin(t*2)*.05;};return g;});
  add("pack","Sırt çantası","Backpack","back",300,function(){var g=grp();g.add(M(G.rbox(.86,.86,.36,.2),mat("#FF9F2E",{r:.6}),[0,-.1,-.1]));g.add(M(G.rbox(.6,.34,.14,.1),mat("#E07F16",{r:.6}),[0,-.3,-.32]));g.add(M(G.tor(.12,.035,PI,24),mat("#5A3420"),[0,.34,-.1]));[-1,1].forEach(function(k){g.add(M(G.cyl(.1,.1,.32),mat("#3BC9B0"),[k*.52,-.2,-.08]));g.add(M(G.sph(.1),mat("#FFFFFF"),[k*.52,-.03,-.08],[1,.6,1]));});return g;});
  add("bfly","Kelebek kanadı","Butterfly wings","back",650,function(){var g=grp(),w=[-1,1].map(function(k){var p=grp();[["#FF7AB8",.62,.42,.66,.5],["#8A6BFF",.5,-.34,.48,.42]].forEach(function(q){p.add(M(G.sph(1,30),mat(q[0],{r:.35}),[k*q[1],q[2],-.03],[q[3],q[4],.05],[0,0,k*(q[2]>0?.5:-.4)]));p.add(M(G.sph(1,20),mat("#FFE28A",{r:.4}),[k*q[1]*1.08,q[2],.0],[q[3]*.45,q[4]*.45,.055],[0,0,k*(q[2]>0?.5:-.4)]));});g.add(p);return p;});g.userData.tick=function(t){w[0].rotation.y=.3+Math.sin(t*4)*.35;w[1].rotation.y=-.3-Math.sin(t*4)*.35;};return g;});
  add("angel","Melek kanadı","Angel wings","back",800,function(){var g=grp(),m=mat("#FFFFFF",{r:.7,e:.7}),q=function(L,W){return G.lathe(G.curve([[0,0],[W*.75,L*.2],[W,L*.55],[W*.65,L*.85],[0,L]]),18);},w=[-1,1].map(function(k){var p=grp([k*.12,.12,0]);for(var i=0;i<6;i++)p.add(M(q(1.02-i*.1,.13),m,[k*i*.03,-i*.05,-.04],[1,1,.34],[0,0,-k*(.62+i*.3)]));for(i=0;i<5;i++)p.add(M(q(.6-i*.06,.1),m,[k*i*.03,.02-i*.05,.05],[1,1,.4],[0,0,-k*(.6+i*.3)]));g.add(p);return p;});g.userData.tick=function(t){w[0].rotation.y=.2+Math.sin(t*2.4)*.24;w[1].rotation.y=-.2-Math.sin(t*2.4)*.24;};return g;});
  add("jet","Jet çantası","Jetpack","back",1200,function(){var g=grp(),fl=[];[-1,1].forEach(function(k){g.add(M(G.cap(.2,.5),mat("#C9D0DE",{r:.25,m:.45,e:1.3}),[k*.5,.02,-.06]));g.add(M(G.sph(.2),mat("#FF4F5E"),[k*.5,.3,-.06],[1.02,.8,1.02]));g.add(M(G.cone(.17,.2,24),mat("#4A5168"),[k*.5,-.5,-.06]));var f=M(G.lathe(G.curve([[0,-.5],[.07,-.26],[.12,0],[0,.06]]),18),mat("#FFB020",{glow:"#FF7A00",gi:1.2}),[k*.5,-.62,-.06]);g.add(f);fl.push(f);});g.add(M(G.rbox(.8,.18,.12,.06),mat("#4A5168"),[0,.05,-.06]));g.userData.tick=function(t,h){fl.forEach(function(f,i){var q=.7+Math.sin(t*23+i)*.15+(h||0)*.8;f.scale.set(1,q,1);});};return g;});
  // çevrede uçuşan efektler
  function aura(id,tr,en,price,n,mk,mv){add(id,tr,en,"fx",price,function(icon){var g=grp(),L=[];if(icon){[[0,.05,.95],[.78,.5,.55],[-.72,.55,.5],[-.6,-.55,.6],[.66,-.5,.45]].forEach(function(q,i){var x=mk(i),b=new T.Box3().setFromObject(x).getSize(V(0,0,0)),k=q[2]/Math.max(b.x,b.y);x.scale.multiplyScalar(k);x.position.set(q[0],q[1],0);x.rotation.set(id==="apetal"?1.15:.2,.2,q[0]*.9);g.add(x);});return g;}for(var i=0;i<n;i++){var x=mk(i);x.castShadow=false;g.add(x);L.push(x);}g.userData.tick=function(t){L.forEach(function(x,i){mv(x,i,t,n);});};g.userData.tick(0);return g;});}
  function rise(sp,R){return function(x,i,t,n){var q=(t*sp+i/n)%1,a=i*2.4;x.position.set(Math.cos(a)*R+Math.sin(t+i)*.06,.1+q*2.2,Math.sin(a)*R*.5);x.scale.setScalar(Math.sin(q*PI)+.01);};}
  function fall(sp,R){return function(x,i,t,n){var q=(t*sp+i/n)%1,a=i*2.4;x.position.set(Math.cos(a)*R*(.7+(i%3)*.2)+Math.sin(t*1.3+i)*.12,2.35-q*2.3,Math.sin(a)*R*.6);x.scale.setScalar(Math.min(1,Math.sin(q*PI)*2.4)+.01);x.rotation.set(t+i,t*.7+i,0);};}
  aura("abub","Baloncuklar","Bubbles",180,9,function(i){var x=M(G.sph(.07+(i%3)*.035,22),new T.MeshPhysicalMaterial({color:0xcfeeff,transparent:true,opacity:.42,roughness:.03,clearcoat:1,depthWrite:false,envMapIntensity:2.4}));x.renderOrder=6;return x;},rise(.16,1));
  aura("aheart","Uçuşan kalpler","Floating hearts",200,8,function(i){return M(G.shape(H.heart,.08,.06),mat(["#FF3D6E","#FF8FB3","#FF6B8B"][i%3],{r:.25}),null,.14+(i%2)*.05);},function(x,i,t,n){var q=(t*.2+i/n)%1,a=i*2.4;x.position.set(Math.cos(a)*1.02+Math.sin(t*1.5+i)*.08,.2+q*2.1,Math.sin(a)*.45);x.scale.setScalar((Math.sin(q*PI)*.17+.001)*(1+(i%2)*.35));x.rotation.y=Math.sin(t+i)*.6;});
  aura("asnow","Kar taneleri","Snowfall",220,16,function(i){return M(G.sph(.035+(i%3)*.012,12),mat("#FFFFFF",{r:.8,glow:"#CFE4FF",gi:.3}));},fall(.13,1.1));
  aura("astar","Dönen yıldızlar","Orbiting stars",250,7,function(i){return M(G.shape(H.star5(.12,.055),.03,.02),mat(i%2?"#FFD23F":"#FFF0B0",{r:.25,glow:"#FFC02E",gi:.4}));},function(x,i,t,n){var a=t*.8+i*PI*2/n;x.position.set(Math.cos(a)*1.06,1.05+Math.sin(a*2+t*.3)*.32,Math.sin(a)*.8);x.rotation.y=t*2+i;});
  aura("afire","Ateş böcekleri","Fireflies",320,11,function(i){return M(G.sph(.034,12),mat("#F6FF9A",{glow:"#D8FF3D",gi:1.6}));},function(x,i,t){var a=i*2.4;x.position.set(Math.cos(a+Math.sin(t*.4+i)*.7)*(.85+(i%3)*.15),.35+(i%5)*.4+Math.sin(t*.9+i*2)*.18,Math.sin(a+t*.2)*.6);x.scale.setScalar(.55+Math.max(0,Math.sin(t*2.2+i*1.7))*1.1);});
  aura("apetal","Kiraz çiçekleri","Cherry petals",400,13,function(i){return M(G.sph(.075,14),mat(i%3?"#FFC1D8":"#FF9DBF",{r:.7}),null,[1,.2,.7]);},function(x,i,t,n){fall(.11,1.1)(x,i,t,n);x.scale.y*=.2;x.scale.z*=.65;});
})();
