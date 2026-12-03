/* Önizleme sürümü: Firebase ve giriş yok; bellek içinde uydurma deneme verisi.
   Bu dosyadaki isimler ve telefonlar gerçek değildir. Sayfa yenilenince sıfırlanır. */
(function(){
  window.__DEMO=true;
  var seed=7;function rnd(){seed=seed*16807%2147483647;return (seed-1)/2147483646}
  function pick(a){return a[Math.floor(rnd()*a.length)]}
  function dstr(n){var d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
  var MUS=['Kemal Usta','Hasan Elektrik','Yılmaz İnşaat','Murat Kaya','Ahmet Tesisat','Selim Usta','Bayram Marangoz','Nuri Boya','Cemil Kaynak','Recep Demir','Halil Alüminyum','Ferhat Sıhhi Tesisat','Osman Usta','Kadir Mobilya'];
  var BOR=['Merkez Hırdavat','Kardeşler Nalbur','Yedek Parça Deposu','Toptancı Ali'];
  var NOT=['Matkap','Taşlama makinesi','Kömür değişimi','Şarjlı vidalama tamiri','Kırıcı delici','Spiral tamiri','Testere bıçağı','Akü ve şarj aleti','Dekupaj','Planya bakımı','','','',''];
  var people=[],entries=[],id=0,now=Date.now();
  function nid(){return 'd'+(++id)}
  MUS.forEach(function(n,i){people.push({id:nid(),name:n,phone:i%3===2?'':'0555 0'+String(10+i)+' '+String(20+i)+' '+String(30+i),type:'musteri',ts:now-(400-i)*864e5})});
  BOR.forEach(function(n,i){people.push({id:nid(),name:n,phone:'0555 1'+String(10+i)+' 00 0'+i,type:'borc',ts:now-(380-i)*864e5})});
  people.forEach(function(p,i){
    var k=p.type==='musteri'?3+Math.floor(rnd()*6):2+Math.floor(rnd()*4);
    var stale=(i===2||i===6||i===10); /* uzun süredir ödemeyenler */
    var start=stale?200:120,bal=0;
    for(var j=0;j<k;j++){
      var ago=Math.max(stale?70:0,Math.round(start-(start/k)*j-rnd()*8));
      var plus=j===0||bal<=0||rnd()<.55;
      if(stale)plus=true;
      var amt=plus?pick([350,500,750,1200,1500,2500,3200,4800,6500]):Math.min(bal,pick([500,1000,1500,2000,3000]));
      if(p.type==='borc'&&plus)amt*=3;
      if(!plus&&amt<=0)continue;
      bal+=plus?amt:-amt;
      entries.push({id:nid(),personId:p.id,kind:plus?'borc':'odeme',amount:amt,date:dstr(ago),note:plus&&p.type==='musteri'?pick(NOT):'',ts:now-ago*864e5-j*6e4});
    }
  });
  /* ana sayfadaki "Son hareketler" dolu görünsün: bugün yapılmış birkaç işlem */
  [[0,'borc',2500,'Şarjlı vidalama'],[1,'odeme',1500,''],[4,'borc',850,'Kömür değişimi']].forEach(function(x,i){
    entries.push({id:nid(),personId:people[x[0]].id,kind:x[1],amount:x[2],date:dstr(0),note:x[3],ts:now-(3-i)*36e5});
  });
  var store={people:people,entries:entries},subs={people:[],entries:[]};
  function snap(c){var arr=store[c].map(function(o){var x=Object.assign({},o);var did=x.id;delete x.id;return{id:did,data:function(){return Object.assign({},x)}}});
    return{docs:arr,metadata:{hasPendingWrites:false,fromCache:false}}}
  function emit(c){var s=snap(c);subs[c].forEach(function(cb){setTimeout(function(){cb(s)},0)})}
  var db={
    collection:function(c){return{
      add:function(d){var o=Object.assign({},d);o.id=nid();store[c].push(o);emit(c);return Promise.resolve({id:o.id})},
      onSnapshot:function(cb){subs[c].push(cb);setTimeout(function(){cb(snap(c))},150);return function(){}}
    }},
    doc:function(p){var a=p.split('/'),c=a[0],i=a[1];return{
      update:function(d){var o=store[c].find(function(x){return x.id===i});if(o)Object.assign(o,d);emit(c);return Promise.resolve()},
      delete:function(){store[c]=store[c].filter(function(x){return x.id!==i});emit(c);return Promise.resolve()}
    }}
  };
  window.__localDb={
    replaceAll:async function(obj){store.people=(obj.people||[]).slice();store.entries=(obj.entries||[]).slice();emit('people');emit('entries')},
    count:function(){return{p:store.people.length,e:store.entries.length}}
  };
  /* uygulama önce bu sahte katmana bakar; mikrofon (dictation) için window.claude'a dokunulmaz */
  window.__demoDb=db;
  /* önizlemede yapay zeka: Claude, sayfanın 'sample' yeteneğiyle (anahtar gerekmez). Hızlı olsun diye 'quick' seviyesi. */
  (function bagla(n){
    if(!(window.claude&&window.claude.use)){if((n||0)<20)setTimeout(function(){bagla((n||0)+1)},250);return}
    window.claude.use('sample').then(function(s){
      if(!s)return;
      window.__aiAsk=function(prompt){return s.json(prompt,{modelTier:'quick',cache:false})};
      window.dispatchEvent(new Event('ai-hazir'));
    }).catch(function(){});
  })();
})();
