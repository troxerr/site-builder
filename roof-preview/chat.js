const $=s=>document.querySelector(s),[one,two,question,phone]=Array.from($('#info').content.children,e=>e.textContent),box=$('#history'),options=$('#choices'),name=$('h1').textContent
let stage,lead
function say(text,user=false){const el=document.createElement('div');el.textContent=text;if(user)el.className='user';box.append(el);box.scrollTop=box.scrollHeight}
function choices(...values){options.replaceChildren();for(const v of values){let b=document.createElement('button');b.textContent=v;b.onclick=()=>reply(v);options.append(b)}}
function start(){lead=[];stage=0;box.replaceChildren();$('input').value='';$('#subject').textContent='Waiting for a request';$('#summary').textContent='Choose a service in the chat to begin.';say('Welcome to the '+name+' preview. What can we help you with?');choices(one,two,'Estimate','Phone number')}
function reply(v){
 v=v.trim();if(!v)return
 if(v==='Start again')return start()
 say(v,true)
 if(stage===0){
 if(v==='Phone number'||/phone|call you|number/i.test(v)){say('The business lists '+phone+'. Would you like a sample callback?');return choices(one,two)}
 if(v==='Estimate'||/cost|price|quote|estimate/i.test(v)){say('The team would need to confirm pricing. Which service is closest?');return choices(one,two,'Other roofing request')}
 if(![one,two,'Other roofing request'].includes(v)&&!/roof|storm|gutter|leak|shingle|repai|inspect|metal|damage|callback/i.test(v)){say('I can show a sample request for '+one+' or '+two+'. Please confirm other details with the office at '+phone+'.');return choices(one,two)}
 lead=[v];stage=1;say(question);return choices('Discuss by phone')}
 if(stage===1){lead.push(v);stage=2;say('What ZIP code is the property in? Use a sample ZIP.');return choices('38117','38134','38671')}
 if(stage===2){if(!/^\d{5}$/.test(v))return say('Please enter a five-digit sample ZIP.');lead.push(v);stage=3;say('Use this fictional contact to preview the handoff. No real phone number needed.');return choices('Alex · 901-555-0142')}
 if(stage===3){if(v!=='Alex · 901-555-0142')return say('Tap the sample contact below.');lead.push(v);stage=4;say('Show the callback request in the simulated inbox?');return choices('Preview notification','Start again')}
 if(stage===4&&v==='Preview notification'){stage=5;$('#subject').textContent='New callback • '+lead[0];$('#summary').textContent=question+'\n'+lead[1]+'\nZIP '+lead[2]+'\n'+lead[3];say('Preview ready. No message was sent.');choices('Start again');$('#inbox').scrollIntoView({block:'nearest'});return}
 say('Use the buttons below to continue.')
}
$('form').onsubmit=e=>{e.preventDefault();reply($('input').value);$('input').value=''}
$('#reset').onclick=start;start()
