(function(){
  var R={time:300,asst:25,light:750,edit:40,ecom:25,gallery:150,egallery:75};           // rates
  var PK={
    solo:{name:'solo session.',hrs:1.5,ast:0,lt:0,ed:5,why:"just me and you. short, simple, and polished."},
    plus:{name:'solo session plus.',hrs:2.5,ast:0,lt:0,ed:6,why:"a full extra hour, so there's room for more looks and no rushing."},
    essentials:{name:'essentials.',hrs:3,ast:1,lt:0,ed:10,why:"enough time for a clean, simple concept, with an assistant to keep things moving."},
    elevated:{name:'elevated.',hrs:4,ast:2,lt:0,ed:10,why:"more looks and a smoother day, without going full production."},
    full:{name:'full production.',hrs:8,ast:2,lt:1,ed:10,why:"a full day and a full crew, built for a campaign."},
    // ecom only: clean product + model shots at the ecom edit rate. off = visible discount
    ecom1:{name:'ecom starter.',hrs:1.5,ast:0,lt:0,ed:10,off:150,why:"clean, simple ecom for a small drop."},
    ecom2:{name:'ecom standard.',hrs:2,ast:1,lt:0,ed:20,why:"more pieces, with an assistant to keep things moving."},
    ecom3:{name:'ecom full.',hrs:3,ast:1,lt:0,ed:30,why:"enough time to get through a bigger collection."}
  };
  var EC=['ecom1','ecom2','ecom3'];
  var TYPES={
    personal:[['birthday','birthday.',['work-2','proedit-1','solo','essentials']],['ambassador','brand ambassador.',['light-4','gallery-1','light-1','gallery-5'],'savage x fenty, fashion nova, or any brand you rep'],['branding','personal branding.',['flawless-1','natural-5','gallery-3','essentials']],['portfolio','model portfolio.',['natural-3','natural-9','gallery-4','cover-4']],['maternity','maternity.',null],['other-personal','something else.',['solo','work-2','cover-1','natural-3']]],
    brand:[['hair','hair brand.',['proedit-2','work-1','flawless-2','natural-6']],['beauty','beauty brand.',['flawless-3','flawless-4','flawless-5','natural-3']],['fashion','fashion brand.',['cover-3','gallery-1','natural-7','gallery-5']],['ecom','ecom / product.',['ecom-1','ecom-2','ecom-3','ecom-4']],['music','music artist.',['work-4','natural-1','full-production','cover-2'],'campaign, pr, or cover shoot'],['other-brand','something else.',['cover-4','gallery-2','proedit-1','cover-3']]]
  };
  var SIZES={
    personal:[['solo','one or two looks.','about an hour and a half'],['plus','a few looks.','two and a half hours, no rushing'],['solo','not sure yet.',"i'll start you simple",'unsure']],
    brand:[['solo','quick + simple.','one or two looks, just me and you'],['essentials','one clear concept.','up to 3 people, about 3 hours'],['elevated','a few looks.','up to 4 people, about 4 hours'],['full','a full campaign.','all day, multiple setups, full crew'],['essentials','not sure yet.',"i'll start you in the middle",'unsure']]
  };
  SIZES.ambassador=[['solo','one or two outfits.','about an hour and a half'],['plus','one or two, more time.','two and a half hours, no rushing'],['brand','more than that.','more people or more outfits'],['solo','not sure yet.',"i'll start you simple",'unsure']];
  SIZES.ecom=[['ecom1','just a few.','10 photos, about an hour and a half'],['ecom2','a small collection.','20 photos, about 2 hours'],['ecom3','a full collection.','30 photos, about 3 hours'],['ecom1','not sure yet.',"i'll start you simple",'unsure']];
  var isEc=function(){return s.type==='ecom'&&!s.mix};
  var sizes=function(){return isEc()?SIZES.ecom: s.type==='ambassador'?SIZES.ambassador:SIZES[s.who]};
  var FIN=[['edits','a few, perfected.','you pick favorites. i fully retouch them. best in studio.',[['proedit-1','50% 30%'],['proedit-2','50% 15%'],['flawless-3','50% 30%'],['flawless-1','50% 40%']]],['gallery','all of them, light touch.','every good photo, with quick color and small blemishes cleaned up. shooting on location? this is the most bang for your buck.',[[['gallery-1','45% 40%'],['light-4','62% 70%']],['light-1','50% 50%'],['light-2','50% 25%'],['light-3','50% 30%'],['gallery-3','50% 12%']]],['both','both.','the full set, plus your favorites fully retouched.',[['work-1','50% 30%']]]];

  var TIP={edits:'best in studio, or when the background, skin, and hair need to be perfect.',gallery:'best on location, when you want a lot of content and a natural look. backgrounds, stray hairs, and body shaping stay as shot.',both:'a lot of content, plus perfect versions of your favorites.'};
  var $=function(i){return document.getElementById(i)},main=$('g-main');
  var s={},first=true,fresh=null;
  var esc=function(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var fmt=function(n){return (n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})},hr=function(n){return n+(n===1?' hour':' hours')};
  var type=function(){return TYPES[s.who].filter(function(t){return t[0]===s.type})[0]};
  var back='<button type="button" class="g-back" data-back>&larr; back</button>';
  function quote(){
    var L=[['photographer',hr(s.hrs)+' × $300',s.hrs*R.time]];
    if(s.ast)L.push([s.ast>1?'photo assistants ('+s.ast+')':'photo assistant',(s.ast>1?s.ast+' × ':'')+hr(s.hrs+1)+' × $25. includes setup',s.ast*(s.hrs+1)*R.asst]);
    if(s.lt)L.push(['lighting technician','flat rate for the day',R.light]);
    if(s.fin!=='gallery'&&s.ed){var er=isEc()?R.ecom:R.edit;L.push([isEc()?'ecom edits':'pro edits',s.ed+' × $'+er,s.ed*er])}
    if(isEc()&&s.eg)L.push(['full gallery add-on',hr(s.hrs)+' × $'+R.egallery,s.hrs*R.egallery]);
    if(s.off)L.push(['starter discount','on me',-s.off]);
    if(s.fin!=='edits')L.push(['full gallery',hr(s.hrs)+' × $150',s.hrs*R.gallery]);
    return {L:L,t:L.reduce(function(a,l){return a+l[2]},0)};
  }
  function priceOf(k){var p=PK[k],o={hrs:s.hrs,ast:s.ast,lt:s.lt,ed:s.ed,off:s.off};s.off=p.off||0;s.hrs=p.hrs;s.ast=p.ast;s.lt=p.lt;s.ed=p.ed;var t=quote().t;for(var i in o)s[i]=o[i];return t}
  function use(k){var p=PK[k];s.pk=k;s.off=p.off||0;s.hrs=p.hrs;s.ast=p.ast;s.lt=p.lt;s.ed=p.ed}
  var custom=function(){var p=PK[s.pk];return s.hrs!==p.hrs||s.ast!==p.ast||s.lt!==p.lt};
  var ar=' <span aria-hidden="true">&rarr;</span>',one='<p class="g-one">choose one to keep going.</p>';
  var row=function(attr,name,blurb,right,label){return '<button type="button" class="g-row" '+attr+'><span class="name">'+name+'</span>'+(blurb?'<span class="blurb">'+blurb+'</span>':'')+(right||'')+(label===0?'':'<span class="g-btn">'+(label||'choose')+ar+'</span>')+'</button>'};

  var V={
    hello:function(){return '<div class="g-who"><div><p class="g-hi">hello, welcome to chad lawson\'s pricing guide.</p><h1 class="g-q">first, who are you?</h1></div><form id="g-who" novalidate>'+
      [['first','first name','given-name','text'],['last','last name','family-name','text'],['email','email','email','email']].map(function(f){return '<p><label for="w-'+f[0]+'">'+f[1]+'</label><input id="w-'+f[0]+'" name="'+f[0]+'" type="'+f[3]+'" autocomplete="'+f[2]+'" maxlength="'+(f[0]==='email'?254:60)+'"'+(f[0]==='email'?' autocapitalize="none" spellcheck="false"':'')+' aria-describedby="w-'+f[0]+'-no"><span class="g-no" id="w-'+f[0]+'-no" role="alert"></span></p>'}).join('')+
      '<p class="g-trap" aria-hidden="true"><label for="w-code">leave this empty</label><input id="w-code" name="referenceCode" tabindex="-1" autocomplete="off"></p>'+
      '<button class="g-btn">show me pricing'+ar+'</button><p class="fine">i\'ll only use this to email you about working together.</p></form></div>'},
    start:function(){return '<p class="g-hi">hello, welcome to chad lawson\'s pricing guide. let\'s figure out the right package and pricing for you.</p><h1 class="g-q">what are we shooting?</h1><p class="g-one g-pre">choose personal or brand to see my premade packages for each.</p><div class="g-two">'+
      '<button type="button" class="g-tile" data-who="personal"><img src="img/personal-5.jpg" alt="" style="object-position:50% 0"><span class="g-cap"><b>personal shoot.</b><small>birthday, brand ambassador (savage x fenty, fashion nova + more), personal branding, portfolio</small><span class="g-btn">choose personal'+ar+'</span></span></button>'+
      '<button type="button" class="g-tile" data-who="brand"><img src="img/brand-4.jpg" alt="" style="object-position:50% 0"><span class="g-cap"><b>brand shoot.</b><small>brand campaign (fashion, hair, beauty + more), ecom, music artist</small><span class="g-btn">choose brand'+ar+'</span></span></button></div><p class="g-or"><a href="#custom">or build your own custom quote <span aria-hidden="true">&rarr;</span></a></p>'},
    type:function(){return back+'<h1 class="g-q">'+(s.who==='personal'?"what's it for?":'what kind of brand?')+'</h1>'+one+'<div class="g-list">'+TYPES[s.who].map(function(t){return row('data-type="'+t[0]+'"',t[1],t[3],t[2]?'':'<span class="soon">coming soon</span>',t[2]?'':0)}).join('')+'</div>'},
    ecom:function(){var g=function(a,b,c){for(var o='';a<=b;a++)o+='<img src="img/ecom-'+a+'.jpg" alt="'+c+'">';return o};return back+'<h1 class="g-q">just ecom?</h1><p class="g-hi">this is what you\'re getting: clean, standard ecom on a plain background. no campaign style shots, creative angles, or concepts.</p><p class="g-hi">every ecom edit includes color, light blemish and skin touch-ups, background cleanup, and light wrinkle removal on the clothes.</p><div class="g-ecm">'+g(1,4,'ecom example on a model')+'</div><div class="g-ecf">'+g(5,8,'ecom example, product only')+'</div>'+one+'<div class="g-list">'+row('data-ec="1"',"yes, that's what i need.",'show me ecom pricing')+row('data-ec="0"','i want creative shots too.','show me brand packages')+'</div>'},
    maternity:function(){return back+'<div class="g-soon"><img src="img/maternity.jpg" alt="maternity portrait in black lace"><div><h1 class="g-q" style="margin-bottom:20px">maternity is coming soon.</h1><p class="intro">my maternity shoots are fully creative directed, not traditional. i\'m still building the package, so check back soon.</p><p class="small" style="margin-top:14px">looking for a traditional maternity session? i\'m not the right fit for that one.</p><div class="acts"><button type="button" class="cta" data-back>see other personal shoots</button></div></div></div>'},
    size:function(){return back+'<h1 class="g-q">'+(isEc()?'how many photos?':'how big is it?')+'</h1>'+(isEc()?'<p class="g-hi">you can always add more at $25 each.</p>':'')+(s.type==='ambassador'?'<p class="g-hi">this pricing is for one person, just you.</p>':'')+one+'<div class="g-list">'+sizes().map(function(z,i){return row('data-size="'+i+'"',z[1],z[2])}).join('')+'</div>'},
    photos:function(){var fussy=s.type==='hair'||s.type==='beauty';return back+'<h1 class="g-q">how do you want your photos?</h1>'+(fussy?'<p class="g-hi">for '+s.type+', i recommend having your favorites fully retouched. the light touch won\'t fix stray hairs or detailed skin.</p>':'')+'<p class="g-one">swipe the examples, then choose one to keep going.</p><div class="g-three">'+FIN.map(function(f){var n=f[3].length;return '<div class="g-tile">'+
      '<div class="g-sl"><div class="g-track"'+(n>1?' tabindex="0" role="group" aria-label="'+f[1].replace('.','')+' examples"':'')+'>'+f[3].map(function(p,i){var im=function(q){return '<img src="img/'+q[0]+'.jpg" alt="'+f[1].replace('.','')+' example" style="object-position:'+q[1]+'">'};return '<div class="g-slide">'+(Array.isArray(p[0])?p.map(im).join(''):im(p))+'</div>'}).join('')+'</div>'+
      (n>1?'<button type="button" class="g-ar" data-sl="-1" aria-label="previous example">&lsaquo;</button><button type="button" class="g-ar nx" data-sl="1" aria-label="next example">&rsaquo;</button><span class="g-ct" aria-hidden="true">1 / '+n+'</span>':'')+'</div>'+
      '<button type="button" class="g-pick" data-fin="'+f[0]+'"><b>'+f[1]+'</b><small>'+f[2]+'</small><span class="g-btn">choose this'+ar+'</span></button></div>'}).join('')+'</div>'+
      '<details class="g-more"><summary>which one fits me?</summary><div class="two"><div><h3>light touch</h3><p class="g-best">best on location, or in a lifestyle scene. the background usually needs no cleanup, so you get a lot more photos and more bang for your buck.</p>'+
      '<div class="g-pics"><img src="img/light-4.jpg" alt="light edit example, patio with a painted screen"><img src="img/light-1.jpg" alt="light edit example, on a sports field"><img src="img/light-2.jpg" alt="light edit example, red outfit"></div><h4>pick this if</h4><ul class="plain"><li>you need a lot of content, like for a rollout</li><li>you like a natural, raw look</li><li>you don\'t need much retouching on skin or body</li></ul>'+
      '<h4>it won\'t fix</h4><ul class="plain no"><li>messy or studio backgrounds</li><li>stray hairs</li><li>wrinkles, lint, or fit</li><li>body shaping or slimming</li></ul></div>'+
      '<div><h3>fully retouched</h3><p class="g-best">best in studio, or any time it has to look perfect. if you want backgrounds, hair, and skin all fixed, you probably won\'t love the light touch.</p>'+
      '<div class="g-pics"><img src="img/proedit-1.jpg" alt="full retouch example, red set"><img src="img/proedit-2.jpg" alt="full retouch example, hair campaign"><img src="img/flawless-1.jpg" alt="full retouch example, smooth skin"></div><h4>pick this if</h4><ul class="plain"><li>you want a clean, perfect background</li><li>you want skin, hair, or body retouched</li><li>the raw look isn\'t for you</li></ul>'+
      '<h4>it covers</h4><ul class="plain"><li>background cleanup</li><li>stray hairs, wrinkles, and lint</li><li>detailed skin, color, and lighting</li><li>body shaping, if you want it</li></ul></div></div></details>'},
    quote:function(){
      var ty=type(),others=s.who==='personal'?['solo','plus']:isEc()?EC:['solo','essentials','elevated','full'];
      return back+'<div class="g-res"><div class="g-card" id="g-card"></div><div class="g-side">'+
        (isEc()?'<div><h2>what you\'re getting.</h2><p class="g-note">clean, standard ecom on a plain background. no campaign or creative shots.</p><h3>every ecom edit includes</h3><ul class="plain"><li>color, plus light blemish and skin touch-ups</li><li>background cleanup</li><li>light wrinkle removal on the clothes</li></ul><button type="button" class="g-link" data-ec="0">want creative shots too? see brand packages &rarr;</button></div><div><h2>want every photo?</h2><p class="g-sm">choose one. your price updates.</p><div class="g-seg" role="group" aria-label="full gallery add-on"><button type="button" data-eg="0">just my edits</button><button type="button" data-eg="1">add the gallery<small id="g-egp"></small></button></div><p class="fine">every good photo with a light edit, on top of your ecom edits. $75 per hour of your shoot. background cleanup and wrinkle removal are only on your ecom edits.</p></div>':'<div><h2>your photos.</h2><p class="g-sm">choose one. your price updates.</p><div class="g-seg" role="group" aria-label="how your photos come back">'+[['edits','a few, perfected'],['gallery','light touch'],['both','both']].map(function(f){return '<button type="button" data-set="'+f[0]+'">'+f[1]+'</button>'}).join('')+'</div><p class="fine" id="g-tip"></p></div>'+
        '<div id="g-look"><h2>pick a look.</h2><p class="g-sm">choose one.</p><div class="g-seg" role="group" aria-label="retouch style"><button type="button" data-look="flawless">flawless<small>smooth, perfect skin</small></button><button type="button" data-look="natural">natural<small>real skin texture</small></button></div></div>')+
        '<div><h2><label for="g-note">add a note.</label></h2><textarea id="g-note" maxlength="1500" placeholder="your idea, date, or any questions">'+esc(s.note||'')+'</textarea><div class="acts"><button type="button" class="cta" id="g-send">send it to chad <span aria-hidden="true">&rarr;</span></button><button type="button" class="cta alt" id="g-copy">copy it</button></div><p class="fine" id="g-sent" role="status">goes straight to me from '+esc(lead.who().email)+'. <button type="button" class="g-ink" data-notme>not you?</button> nothing is booked yet.</p></div></div></div>'+
        '<h2 class="g-h">from my work.</h2><div class="g-ex">'+ty[2].map(function(i){return '<img src="img/'+i+'.jpg" alt="example from chad\'s work" loading="lazy">'}).join('')+'</div>'+
        '<h2 class="g-h">'+(s.who==='personal'?'the other option.':'other options.')+'</h2><div class="g-list" id="g-others" data-all="'+others.join()+'"></div>'}
  };

  function step(k,label,sub,val,d,lo,hi){return '<div class="field"><span>'+label+'<small>'+sub+'</small></span><div class="step"><button type="button" data-adj="'+k+'" data-d="-'+d+'"'+(s[k]<=lo?' disabled':'')+' aria-label="less: '+label+'">−</button><output>'+val+'</output><button type="button" data-adj="'+k+'" data-d="'+d+'"'+(s[k]>=hi?' disabled':'')+' aria-label="more: '+label+'">+</button></div></div>'}
  function card(){
    var c=$('g-card'); if(!c)return;
    var open=[].map.call(c.querySelectorAll('details'),function(d){return d.open}),q=quote(),p=PK[s.pk],cu=custom();
    var get=[hr(s.hrs)+' with me'+(s.ast?', '+s.ast+(s.ast>1?' assistants':' assistant'):'')+(s.lt?', and a lighting tech':'')];
    if(s.fin!=='gallery'&&s.ed)get.push(s.ed+(s.ed===1?' photo':' photos')+(isEc()?' with ecom edits':' fully retouched'));
    if(isEc()&&s.eg)get.push('plus every good photo, lightly edited');
    if(s.fin!=='edits')get.push('every good photo, lightly cleaned up');
    if(s.ast&&s.hrs>=3)get.push('behind the scenes photos + 4k video');
    get.push('a planning call before we shoot');
    c.innerHTML='<p class="lead">'+(cu?'your custom quote':s.picked?'you picked':'i recommend')+'</p><h1>'+(cu?'built for you.':p.name)+'</h1><p class="why">'+(cu?'started from '+p.name.replace('.','')+', changed to fit your shoot.':p.why)+'</p><p class="g-price" aria-live="polite">'+fmt(q.t)+'</p><ul class="get">'+get.map(function(g){return '<li>'+g+'</li>'}).join('')+'</ul>'+
      '<details><summary>see the breakdown</summary><ul class="ledger">'+q.L.map(function(l){return '<li><span>'+l[0]+'<small>'+l[1]+'</small></span><b>'+fmt(l[2])+'</b></li>'}).join('')+'<li class="total"><span>total</span><b>'+fmt(q.t)+'</b></li></ul></details>'+
      '<details><summary>make changes</summary>'+(s.fin!=='gallery'?(isEc()?step('ed','ecom photos','$25 each, 10 minimum',s.ed,1,10,100):step('ed','retouched photos','$40 each',s.ed,1,1,60)):'')+step('hrs','time','$300 per hour, 1.5 hour minimum',s.hrs+(s.hrs===1?' hr':' hrs'),.5,1.5,12)+
        (s.who==='brand'?step('ast','assistants',s.hrs<2?'shoots under 2 hours are just me':'$25 per hour each',s.ast,1,0,s.hrs<2?0:4)+'<div class="field"><span>lighting tech<small>$750 for the day</small></span><button type="button" class="tog" data-lt aria-pressed="'+!!s.lt+'">'+(s.lt?'added':'add')+'</button></div>':'')+'</details>'+
      '<p class="foot-n">'+fmt(q.t/2)+' to book your date, the rest on shoot day. travel and special locations are extra.</p>';
    c.querySelectorAll('details').forEach(function(d,i){d.open=!!open[i]});
    document.querySelectorAll('[data-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===s.fin)});
    document.querySelectorAll('[data-look]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.look===s.look)});
    if(isEc()){$('g-egp').textContent='+'+fmt(s.hrs*R.egallery);document.querySelectorAll('[data-eg]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.eg===(s.eg?1:0))})}else{$('g-tip').textContent=TIP[s.fin];$('g-look').hidden=s.fin==='gallery'}
    var o=$('g-others');o.innerHTML=o.dataset.all.split(',').filter(function(k){return k!==s.pk||cu}).map(function(k){var x=PK[k];return row('data-pk="'+k+'"',x.name,(isEc()?x.ed+' photos, ':'')+hr(x.hrs)+(x.ast?', '+x.ast+(x.ast>1?' assistants':' assistant'):', just me')+(x.lt?', lighting tech':''),'<b class="price">'+fmt(priceOf(k))+'</b>','switch')}).join('');
    msg();
  }
  function msg(){
    var q=quote(),cu=custom(),t=type();
    s.text='Hey Chad, here is what I picked from your pricing guide:\n\n'+(s.who==='personal'?'Personal shoot: ':'Brand shoot: ')+t[1].replace(/\.$/,'')+(s.type==='ecom'?(s.mix?' (with creative shots too)':' (standard ecom only)'):'')+'\nPackage: '+(cu?'custom, started from ':'')+PK[s.pk].name.replace(/\.$/,'')+(s.fin!=='gallery'&&s.look?'\nRetouch look: '+s.look:'')+(s.unsure?"\n(I wasn't sure about the size)":'')+'\n\n'+q.L.map(function(l){return '- '+l[0]+' ('+l[1]+'): '+fmt(l[2])}).join('\n')+'\nEstimated total: '+fmt(q.t)+'\n\nMy note: '+(s.note||'')+'\n';
    s.mail='mailto:booking@chadlawson.info?subject='+encodeURIComponent('My shoot: '+t[1].replace(/\.$/,''))+'&body='+encodeURIComponent(s.text);
    if(fresh)fresh();
  }
  var NEED={start:[],type:['who'],maternity:['who'],ecom:['who','type'],size:['who','type'],photos:['who','type','pk'],quote:['who','type','pk','fin']};
  function render(){
    var h=location.hash.slice(1)||'start';if(!lead.who()||h==='hello')h=lead.who()?'start':'hello'; // asked once, whatever page they came in on
    var isAll=!V[h];
    if(!isAll&&h!=='hello'&&NEED[h].some(function(k){return !s[k]})){location.replace('#start');return}
    $('guide').hidden=isAll;$('all').hidden=!isAll;$('all').classList.toggle('solo',h==='custom');
    if(isAll){if(h==='everything'||h==='custom')scrollTo(0,0);else{var el=$(h);if(el&&!el.classList.contains('item'))el.scrollIntoView()}first=false;return}
    if(h==='start')s={};
    $('g-over').hidden=h==='start'||h==='hello';$('guide').classList.toggle('deep',h!=='start');$('g-all').hidden=s.who==='personal'||h==='hello';
    main.innerHTML='<div class="g-in g-v-'+h+'">'+V[h]()+'</div>';
    fresh=null;if(h==='quote'){card();fresh=sender($('g-send'),$('g-sent'),function(){return s.text},function(){return s.mail})}
    if(h==='hello')$('g-who').addEventListener('submit',enter);
    main.querySelectorAll('.g-ct').forEach(function(c){var t=c.parentNode.querySelector('.g-track');t.addEventListener('scroll',function(){if(t.clientWidth)c.textContent=Math.round(t.scrollLeft/t.clientWidth)+1+' / '+t.children.length})});
    scrollTo(0,0); if(!first)main.focus({preventScroll:true}); first=false;
  }
  function go(h){location.hash=h}
  function enter(e){
    e.preventDefault();var f=e.target,bad=null,v={};
    ['first','last','email'].forEach(function(k){var x=f.elements[k],t=v[k]=x.value.trim(),no=!t?'please fill this in.':/[<>]/.test(t)?'please use plain words.':k==='email'&&!/^[^\s@,;:<>()"\\]+@[a-z\d-]+(\.[a-z\d-]+)*\.[a-z][a-z\d-]+$/i.test(t)?"this email doesn't look right.":'';
      $('w-'+k+'-no').textContent=no;x.setAttribute('aria-invalid',!!no);if(no&&!bad)bad=x});
    if(bad){bad.focus();return}
    lead.enter(v.first,v.last,v.email,f.elements.referenceCode.value);render();
  }
  main.addEventListener('click',function(e){
    var b=e.target.closest('button');
    if(!b&&e.target.matches('.g-track img'))b=e.target.closest('.g-tile').querySelector('.g-pick');
    if(!b)return;var d=b.dataset;
    if('notme' in d){lead.leave();render()}
    else if('back' in d)history.back();
    else if(d.sl){var t=b.parentNode.querySelector('.g-track'),n=t.children.length,k=(Math.round(t.scrollLeft/t.clientWidth)+ +d.sl+n)%n;t.scrollTo({left:k*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
    else if(d.who){s.who=d.who;go('type')}
    else if(d.type){s.type=d.type;s.mix=0;s.eg=0;s.pk='';go(d.type==='maternity'||d.type==='ecom'?d.type:'size')}
    else if(d.ec){s.mix=d.ec==='0';s.pk='';s.fin='';go('size')}
    else if(d.size){var z=sizes()[+d.size];if(z[0]==='brand'){s={who:'brand'};go('type');return}use(z[0]);s.unsure=z[3];s.picked=0;if(isEc()){s.fin='edits';s.look='';go('quote')}else go('photos')}
    else if(d.fin){s.fin=d.fin;go('quote')}
    else if(d.set){s.fin=d.set;if(!s.ed)s.ed=PK[s.pk].ed;card()}
    else if(d.eg){s.eg=+d.eg;card()}
    else if(d.look){s.look=s.look===d.look?'':d.look;card()}
    else if(d.pk){use(d.pk);s.picked=1;card();scrollTo({top:0,behavior:'smooth'})}
    else if(d.adj||'lt' in d){
      if(d.adj)s[d.adj]+=+d.d;else s.lt=s.lt?0:1;
      if(s.hrs<2)s.ast=0;
      var sel=d.adj?'[data-adj="'+d.adj+'"][data-d="'+d.d+'"]':'[data-lt]';card();var n=main.querySelector(sel);if(n)n.focus({preventScroll:true});
    }
    else if(b.id==='g-copy'){var done=function(t){b.textContent=t;setTimeout(function(){b.textContent='copy it'},1800)};try{navigator.clipboard.writeText(s.text).then(function(){done('copied')},function(){done("couldn't copy")})}catch(x){done("couldn't copy")}}
  });
  main.addEventListener('input',function(e){if(e.target.id==='g-note'){s.note=e.target.value;msg()}});
  addEventListener('hashchange',render);
  render();
})();
