(function(){
  var map=L.map('map',{scrollWheelZoom:false}).setView([36.2,127.8],7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,
    attribution:'&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  map.on('click',function(){map.scrollWheelZoom.enable()});
  var css=getComputedStyle(document.documentElement);
  function col(h){return css.getPropertyValue('--h-'+h.toLowerCase()).trim()||'#777'}
  var layer=L.layerGroup().addTo(map);
  function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  function sci(n){var m=n.match(/^([A-Z][a-z]+ [a-z-]+)(.*)$/);return m?'<i>'+esc(m[1])+'</i>'+esc(m[2]):esc(n)}
  function draw(){
    layer.clearLayers();
    var on={};document.querySelectorAll('.hab').forEach(function(c){on[c.value]=c.checked});
    var nl=0,ns=0;
    LOCS.forEach(function(l){
      var sp=l.species.filter(function(s){return on[s.habitat]!==false});
      if(!sp.length)return;
      nl++;ns+=sp.length;
      var c=col(sp[0].habitat);
      L.circleMarker([l.lat,l.lng],{radius:6+Math.min(8,2*(sp.length-1)),color:c,weight:2,fillColor:c,fillOpacity:.55})
        .bindPopup('<b>'+esc(l.region)+'</b><br><span style="opacity:.7">'+l.lat.toFixed(4)+', '+l.lng.toFixed(4)+'</span><ul>'+
          sp.map(function(s){return '<li>'+sci(s.name)+' <span style="opacity:.7">· '+esc(s.habitat)+'</span></li>'}).join('')+'</ul>')
        .bindTooltip(sp.length+' sp. · '+l.region).addTo(layer);
    });
    document.getElementById('mapcount').textContent=nl+' localities · '+ns+' species';
  }
  document.querySelectorAll('.hab').forEach(function(c){c.addEventListener('change',draw)});
  draw();
})();
