// Anonymer Nutzungszähler: pro Tag (Berliner Zeit) Besucher, Aufrufe, Online-Spiele, Computer-Spiele.
// Nur Hochzählen ist erlaubt, lesen kann man die Zahlen von der Seite aus nicht.
(function(){
  var live=/(\.web\.app|\.firebaseapp\.com|\.github\.io)$/.test(location.hostname);
  function day(){try{return new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'})}catch(e){return new Date().toISOString().slice(0,10)}}
  window.svStat=function(key){
    try{
      var c=window.FIREBASE_CONFIG;if(!live||!c||!c.databaseURL)return;
      fetch(c.databaseURL+'/stats/'+day()+'/'+key+'.json',{method:'PUT',body:JSON.stringify({'.sv':{increment:1}}),keepalive:true}).catch(function(){});
    }catch(e){}
  };
  var d=day();svStat('aufrufe');
  try{if(localStorage.getItem('sv-stat-day')!==d){localStorage.setItem('sv-stat-day',d);svStat('besucher')}}catch(e){}
})();
