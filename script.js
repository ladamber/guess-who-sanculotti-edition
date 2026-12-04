const $=id=>document.getElementById(id), IMG=i=>IMG_DIR+CH[i].img;
let mode,peer,conn,isHost,phase,secret,oppSecret,ready,oppReady,myTurn,over,guessing,asked,cards,qbtns;
const show=g=>{$('menu').hidden=g;$('game').hidden=!g}, setStatus=t=>$('status').textContent=t, msg=t=>$('menuMsg').textContent=t;
const send=o=>conn&&conn.open&&conn.send(o);

function build(){
  $('board').innerHTML='';$('board').className='';$('questions').innerHTML='';$('log').innerHTML='';
  CH.forEach((c,i)=>{const d=document.createElement('div');d.className='card';d.innerHTML=`<img src="${IMG(i)}" alt="">`;d.onclick=()=>clickCard(i,d);$('board').append(d)});
  cards=[...$('board').children];
  qbtns=QUESTIONS.map((q,i)=>{const b=document.createElement('button');b.textContent=q;b.onclick=()=>ask(i);$('questions').append(b);return b});
  asked=new Set();over=false;guessing=false;secret=null;$('modal').hidden=true;$('actionBtn').classList.remove('on');
}
function refresh(){
  const can=!over&&(mode==='solo'||(phase==='play'&&myTurn));
  qbtns.forEach((b,i)=>b.disabled=!can||asked.has(i));
  if(mode==='online'&&phase==='play'&&!over){setStatus(myTurn?'Tocca a te: fai una domanda o prova a indovinare':"Attendi: tocca all'avversario");$('actionBtn').disabled=!myTurn}
}
function startSolo(){
  mode='solo';phase='play';oppSecret=Math.floor(Math.random()*CH.length);build();show(true);
  $('mine').hidden=true;$('actionBtn').textContent='🎯 Indovina';$('actionBtn').disabled=false;setStatus('Ho scelto un personaggio. Fai una domanda!');refresh();
}
function startPick(){
  mode='online';phase='pick';ready=oppReady=false;myTurn=false;build();show(true);$('mine').hidden=true;
  $('actionBtn').textContent='Conferma personaggio';$('actionBtn').disabled=true;setStatus('Clicca una card per scegliere il TUO personaggio segreto');refresh();
}
function clickCard(i,d){
  if(over)return;
  if(phase==='pick'){secret=i;cards.forEach((c,k)=>c.classList.toggle('mine',k===i));$('mine').hidden=false;
    $('mine').innerHTML=`<img src="${IMG(i)}"><span>Il tuo personaggio segreto</span>`;$('actionBtn').disabled=false;return}
  if(guessing)return finalGuess(i);
  d.classList.toggle('down');
}
function record(q,yes,who){
  const li=document.createElement('li');li.innerHTML=`${who} ${QUESTIONS[q]} <span class="${yes?'yes':'no'}">${yes?'SÌ':'NO'}</span>`;$('log').prepend(li);
}
function ask(q){
  if(over||asked.has(q))return;
  if(mode==='solo'){const y=CH[oppSecret].a[q];asked.add(q);record(q,y,'');$('questions').children[q].disabled=true;setStatus(`${QUESTIONS[q]} → ${y?'SÌ':'NO'}`);autoFlip(q,y);refresh();return}
  if(!myTurn)return;asked.add(q);send({t:'ask',q});myTurn=false;refresh();setStatus('Domanda inviata…');
}
function autoFlip(q,y){if($('auto').checked)cards.forEach((c,k)=>{if(CH[k].a[q]!==y)c.classList.add('down')})}
$('actionBtn').onclick=()=>{
  if(phase==='pick'){ready=true;send({t:'ready'});$('actionBtn').disabled=true;setStatus('In attesa che anche l’avversario scelga…');maybeStart();return}
  if(over||(mode==='online'&&!myTurn))return;
  guessing=!guessing;$('board').className=guessing?'guessing':'';$('actionBtn').classList.toggle('on',guessing);
  setStatus(guessing?'Clicca la card che pensi sia giusta (un solo tentativo!)':'Fai una domanda!');
};
function maybeStart(){if(ready&&oppReady){phase='play';myTurn=isHost;$('actionBtn').textContent='🎯 Indovina';$('actionBtn').disabled=false;refresh()}}
function finalGuess(i){
  guessing=false;$('board').className='';$('actionBtn').classList.remove('on');
  if(mode==='solo')return end(i===oppSecret,oppSecret,i===oppSecret?`Domande fatte: ${asked.size}.`:'Non era quello!');
  send({t:'guess',c:i});myTurn=false;setStatus('Attendo il risultato…');refresh();
}
function end(win,reveal,txt){
  over=true;refresh();$('mTitle').textContent=win?'🎉 Hai vinto!':'❌ Hai perso';$('mImg').src=IMG(reveal);$('mText').textContent=txt;$('modal').hidden=false;
}
function handle(d){
  if(d.t==='ready'){oppReady=true;maybeStart()}
  else if(d.t==='ask'){const y=CH[secret].a[d.q];send({t:'ans',q:d.q,a:y});record(d.q,y,'Avversario:');myTurn=true;refresh()}
  else if(d.t==='ans'){record(d.q,d.a,'');autoFlip(d.q,d.a);$('questions').children[d.q].disabled=true;setStatus(`${QUESTIONS[d.q]} → ${d.a?'SÌ':'NO'}`)}
  else if(d.t==='guess'){const ok=d.c===secret;send({t:'res',ok,secret});
    ok?end(false,secret,"L'avversario ha indovinato il tuo personaggio."):end(true,secret,"L'avversario ha sbagliato: hai vinto!")}
  else if(d.t==='res'){d.ok?end(true,d.secret,`Hai indovinato! Domande fatte: ${asked.size}.`):end(false,d.secret,'Sbagliato! Questo era il suo personaggio.')}
  else if(d.t==='again')startPick();
}
function wire(){
  conn.on('open',startPick);conn.on('data',handle);
  conn.on('close',()=>{if(!over){over=true;setStatus("L'avversario si è disconnesso");refresh()}});
  if(conn.open)startPick();
}
const net=()=>typeof Peer!=='undefined'||(msg('Modalità online non disponibile (connessione assente?)'),false);
function host(){
  if(!net())return;isHost=true;const code=[...Array(4)].map(()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');
  peer=new Peer('indovinachi-'+code);
  peer.on('open',()=>msg(`Codice stanza: ${code} — comunicalo al tuo avversario e attendi…`));
  peer.on('connection',c=>{if(conn)return c.close();conn=c;wire()});
  peer.on('error',e=>e.type==='unavailable-id'?host():msg('Errore di connessione: '+e.type));
}
function join(){
  const code=$('code').value.trim().toUpperCase();if(code.length!==4)return msg('Inserisci il codice di 4 lettere');
  if(!net())return;isHost=false;peer=new Peer();
  peer.on('open',()=>{conn=peer.connect('indovinachi-'+code,{reliable:true});wire();msg('Connessione in corso…')});
  peer.on('error',e=>msg(e.type==='peer-unavailable'?'Stanza non trovata: controlla il codice':'Errore di connessione: '+e.type));
}
$('soloBtn').onclick=startSolo;$('createBtn').onclick=host;$('joinBtn').onclick=join;$('exitBtn').onclick=()=>location.reload();
$('mBtn').onclick=()=>{if(mode==='solo')startSolo();else{send({t:'again'});startPick()}};
