(function(){
  var q=document.getElementById('q'),hits=document.getElementById('hits');
  function pane(){return document.querySelector('.pane:not([hidden])')}
  function run(){
    var s=q.value.trim().toLowerCase(),n=0,rows=pane().querySelectorAll('tr');
    for(var i=1;i<rows.length;i++){var ok=!s||rows[i].textContent.toLowerCase().indexOf(s)>=0;rows[i].hidden=!ok;if(ok)n++}
    hits.textContent=s?n+'건':'';
  }
  q.addEventListener('input',run);
  document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('on',x===b)});
    document.querySelectorAll('.pane').forEach(function(p){p.hidden=p.id!==b.dataset.t});
    run();
  })});
})();
