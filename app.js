// Bağımsız uygulama katmanı: cihazda saklama, bildirim, dosya kaydetme, geri tuşu
(function(){
  var KEY="ht:", cache={}, subs=[], Cap=window.Capacitor, NAT=!!(Cap&&Cap.isNativePlatform&&Cap.isNativePlatform()), PL=NAT?Cap.Plugins:{};
  document.documentElement.classList.add("app"); if(NAT)document.documentElement.classList.add("nat");
  function read(c){if(!cache[c]){try{cache[c]=JSON.parse(localStorage.getItem(KEY+c)||"{}");}catch(e){cache[c]={};}}return cache[c];}
  function write(c){localStorage.setItem(KEY+c,JSON.stringify(read(c)));fire(c);}
  function cl(o){return JSON.parse(JSON.stringify(o));}
  function snap(c){var m=read(c);return {docs:Object.keys(m).map(function(id){return {id:id,exists:true,data:function(){return cl(m[id]);}};})};}
  function fire(c){subs.forEach(function(s){if(s.c===c)setTimeout(function(){s.f(snap(c));},0);});}
  function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8);}
  function doc(c,id){return {id:id,
    set:async function(d){read(c)[id]=cl(d);write(c);},
    update:async function(d){read(c)[id]=Object.assign({},read(c)[id],cl(d));write(c);},
    delete:async function(){delete read(c)[id];write(c);},
    get:async function(){var x=read(c)[id];return {id:id,exists:!!x,data:function(){return x?cl(x):undefined;}};}};}
  var db={collection:function(c){return {doc:function(id){return doc(c,id||uid());},get:async function(){return snap(c);},onSnapshot:function(f){var s={c:c,f:f};subs.push(s);setTimeout(function(){f(snap(c));},0);return function(){subs=subs.filter(function(x){return x!==s;});};}};},doc:function(p){var a=p.split("/");return doc(a[0],a[1]);}};
  // başka sekmede değişirse yenile
  window.addEventListener("storage",function(e){if(e.key&&e.key.indexOf(KEY)===0){var c=e.key.slice(KEY.length);delete cache[c];fire(c);}});
  window.claude={use:async function(n){return n==="db"?db:null;}};
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});

  function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%2000000000+1;}
  var LN=PL.LocalNotifications, perm=false, last="";
  function askPerm(){
    if(LN)return LN.requestPermissions().then(function(r){perm=r.display==="granted";last="";return perm;});
    if("Notification" in window)return Notification.requestPermission().then(function(r){return r==="granted";});
    return Promise.resolve(false);
  }
  if(LN){
    LN.checkPermissions().then(function(r){perm=r.display==="granted";});
    if(LN.createChannel)LN.createChannel({id:"plan",name:"Hatırlatmalar",importance:4,visibility:1}).catch(function(){});
  }
  async function schedule(list){
    if(!LN)return; if(!perm){perm=(await LN.checkPermissions()).display==="granted";if(!perm)return;}
    var sig=JSON.stringify(list); if(sig===last)return; last=sig;
    var p=await LN.getPending(); if(p.notifications.length)await LN.cancel({notifications:p.notifications.map(function(n){return {id:n.id};})});
    if(list.length)await LN.schedule({notifications:list.map(function(r){return {id:hash(r.id+r.at),title:r.t,body:r.b,channelId:"plan",schedule:{at:new Date(r.at),allowWhileIdle:true}};})});
  }
  // tarayıcıdan kurulan sürüm: yalnız uygulama açıkken/arka plandayken
  function notify(r){
    if(LN||!("Notification" in window)||Notification.permission!=="granted"||document.visibilityState==="visible")return;
    navigator.serviceWorker&&navigator.serviceWorker.ready.then(function(g){g.showNotification(r.t,{body:r.b,icon:"icon-192.png",badge:"icon-192.png",tag:r.id});}).catch(function(){});
  }
  async function saveFile(name,text){
    if(NAT&&PL.Filesystem&&PL.Share){
      var f=await PL.Filesystem.writeFile({path:name,data:text,directory:"CACHE",encoding:"utf8"});
      await PL.Share.share({title:name,files:[f.uri]}).catch(function(e){if(!/cancel/i.test(String(e&&e.message)))throw e;}); return;
    }
    var a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:"application/json"})); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){URL.revokeObjectURL(a.href);},5000);
  }
  async function saveImg(name,blob){
    if(NAT&&PL.Filesystem&&PL.Share){
      var d=await new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result).split(",")[1]);};r.onerror=no;r.readAsDataURL(blob);});
      var f=await PL.Filesystem.writeFile({path:name,data:d,directory:"CACHE"});
      await PL.Share.share({title:name,files:[f.uri]}).catch(function(e){if(!/cancel/i.test(String(e&&e.message)))throw e;}); return;
    }
    var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){URL.revokeObjectURL(a.href);},5000);
  }
  var HN=PL.HtNative; // ana ekran kutucuğu + Health Connect
  var NX=HN?{widget:function(s){return HN.widget({data:s}).catch(function(){});},widgetTaps:function(){return HN.taps().then(function(r){return r.taps||[];},function(){return [];});},widgetPin:function(){return HN.pin().then(function(r){return !!r.ok;},function(){return false;});},health:function(ask,from){return HN.health({ask:!!ask,from:from});}}:{};
  // telefonun takvimi (Google hesabı telefondaysa Google Takvim'in kendisi)
  if(HN){var CL=function(o){return HN.cal(o).then(function(r){if(r&&r.ok)return r;throw {code:r&&r.why||"err"};});};
    NX.cal={list:function(a,b){return CL({op:"list",a:a,b:b}).then(function(r){return r.l||[];});},create:function(x){return CL({op:"save",t:x.t,s:x.s,e:x.e,d:x.d||"",min:x.min||0}).then(function(r){return r.id;});},
      update:function(id,x){return CL({op:"save",id:String(id),t:x.t,s:x.s,e:x.e,d:x.d||""});},del:function(id){return CL({op:"del",id:String(id)});}};}
  window.__HT_APP=Object.assign(NX,{native:NAT,saveImg:saveImg,askPerm:askPerm,schedule:schedule,notify:notify,saveFile:saveFile,
    note:function(P){return NAT?P("Hatırlatmalar uygulama kapalıyken de telefonuna bildirim olarak gelir.","Reminders reach your phone even when the app is closed."):P("Hatırlatmalar uygulama açıkken gelir. Kapalıyken de bildirim almak için Android sürümünü kur.","Reminders work while the app is open. Install the Android version to get them when it is closed.");}});
  if(NAT&&PL.App)PL.App.addListener("backButton",function(){if(!(window.__HT_BACK&&window.__HT_BACK()))PL.App.exitApp();});
  if(!NAT&&"serviceWorker" in navigator&&/^https?:$/.test(location.protocol))window.addEventListener("load",function(){var had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",function(){if(had)window.dispatchEvent(new Event("ht-update"));had=true;});navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(function(g){document.addEventListener("visibilitychange",function(){if(!document.hidden)g.update().catch(function(){});});setInterval(function(){g.update().catch(function(){});},36e5);}).catch(function(){});});
})();
