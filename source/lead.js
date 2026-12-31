// who is looking. first name, last name and email are asked once, kept on this device, and sent to chad's studio (book.clpcrm.app/lead).
// if that address is ever down, the guide still opens and the quote falls back to a normal email.
var lead=(function(){
  var TO='https://book.clpcrm.app/lead',mem=null,seen={};
  var id=function(){try{return crypto.randomUUID()}catch(e){var b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;var h=[].map.call(b,function(x){return (x+256).toString(16).slice(1)}).join('');return h.replace(/^(.{8})(.{4})(.{4})(.{4})/,'$1-$2-$3-$4-')}};
  var who=function(){if(mem)return mem;try{var w=JSON.parse(localStorage.getItem('who'));if(w&&w.first&&w.last&&w.email)mem=w}catch(e){}return mem};
  var keep=function(w){mem=w;try{w?localStorage.setItem('who',JSON.stringify(w)):localStorage.removeItem('who')}catch(e){}};
  var post=function(body){var stop=window.AbortController?new AbortController():null,t=stop&&setTimeout(function(){stop.abort()},12000);
    return fetch(TO,{method:'POST',mode:'cors',credentials:'omit',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:stop?stop.signal:undefined}).then(function(r){return r.json()}).then(function(r){clearTimeout(t);return r},function(){clearTimeout(t);return {ok:false}})};
  var tell=function(){var w=who();if(!w||w.told)return;post({id:w.id,what:'looked',first:w.first,last:w.last,email:w.email,referenceCode:w.trap||''}).then(function(r){if(r.ok&&mem===w){w.told=1;keep(w)}})};
  tell(); // tries again if it didn't get through last time
  return {who:who,
    enter:function(first,last,email,trap){keep({id:id(),first:first,last:last,email:email,trap:trap});tell()},
    leave:function(){keep(null)},
    // the same words sent twice are one quote
    send:function(text){var w=who();if(!w)return Promise.resolve({ok:false});seen[text]=seen[text]||id();return post({id:seen[text],what:'sent',first:w.first,last:w.last,email:w.email,quote:text.slice(0,4000)})}
  };
})();
// a "send" button, used by the guide and the custom build. it always leaves a way to email instead.
function sender(b,note,text,mail){
  var sent='',label=b.innerHTML,plain=note.innerHTML;
  b.addEventListener('click',function(){
    if(b.disabled)return;var t=text();b.disabled=true;b.textContent='sending...';
    lead.send(t).then(function(r){
      note.textContent='';
      if(r.ok){sent=t;b.textContent='sent';note.textContent="got it, "+lead.who().first+". i'll write back to "+lead.who().email+" within 1 to 3 business days. nothing is booked yet.";note.classList.add('g-ok')}
      else{b.disabled=false;b.innerHTML=label;note.classList.add('g-ok');note.appendChild(document.createTextNode((r.reason?r.reason.toLowerCase():"that didn't send.")+' '));var a=document.createElement('a');a.href=mail();a.textContent='email it to me instead';note.appendChild(a)}
    });
  });
  return function(){if(sent&&text()!==sent){sent='';b.disabled=false;b.innerHTML=label;note.innerHTML=plain;note.classList.remove('g-ok')}}; // they changed something, so it can go again
}
// the "book ..." buttons and the address at the bottom open an email. chad gets a note, so they aren't counted as people who left.
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="mailto:booking@"]');if(!a||!a.closest('#all')||a.dataset.told||!lead.who())return;a.dataset.told=1;
  lead.send('I tapped "'+a.textContent.replace(/[^\w@. ]/g,'').trim()+'" on your pricing page, and an email to you opened. Look for it in your inbox.');
});
