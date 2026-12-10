(function(){
 var en=document.documentElement.lang==="en";
 var T=en?{btn:"Write to me",title:"Contact, ideas & reflections",intro:"Share a question, a suggestion or what your colour code set in motion.",types:["Contact","Suggestion","Reflection"],name:"Your name (optional)",msg:"Your message",send:"Send by email",note:"Opens your email program – nothing is stored on this website.",empty:"Please write a message first.",from:"from"}
        :{btn:"Schreib mir",title:"Kontakt, Anregungen & Reflexionen",intro:"Teile eine Frage, eine Anregung oder das, was dein Farbcode in dir angestoßen hat.",types:["Kontakt","Anregung","Reflexion"],name:"Dein Name (optional)",msg:"Deine Nachricht",send:"Per E-Mail senden",note:"Öffnet dein E-Mail-Programm – auf dieser Website wird nichts gespeichert.",empty:"Bitte schreib zuerst eine Nachricht.",from:"von"};
 var w=document.createElement("div");w.className="cw";
 w.innerHTML='<button class="cw-btn" type="button" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/></svg><span>'+T.btn+'</span></button>'+
 '<div class="cw-panel" role="dialog" aria-label="'+T.title+'"><button class="cw-x" type="button" aria-label="close">×</button>'+
 '<h4>'+T.title+'</h4><p>'+T.intro+'</p><div class="cw-types">'+T.types.map(function(t,i){return '<label><input type="radio" name="cwt" value="'+t+'"'+(i?'':' checked')+'><span>'+t+'</span></label>'}).join("")+'</div>'+
 '<input class="cw-name" type="text" placeholder="'+T.name+'"><textarea class="cw-msg" rows="5" placeholder="'+T.msg+'"></textarea>'+
 '<button class="btn cw-send" type="button">'+T.send+'</button><small>'+T.note+'</small></div>';
 document.body.appendChild(w);
 var b=w.querySelector(".cw-btn");
 function tog(o){w.classList.toggle("open",o);b.setAttribute("aria-expanded",o)}
 b.onclick=function(){tog(!w.classList.contains("open"))};
 w.querySelector(".cw-x").onclick=function(){tog(false)};
 w.querySelector(".cw-send").onclick=function(){
  var m=w.querySelector(".cw-msg").value.trim(),n=w.querySelector(".cw-name").value.trim(),t=w.querySelector("input[name=cwt]:checked").value;
  if(!m){alert(T.empty);return}
  location.href="mailto:hello@an-cs.de?subject="+encodeURIComponent(t+(n?" "+T.from+" "+n:""))+"&body="+encodeURIComponent(m+(n?"\n\n"+n:""));
 };
})();
