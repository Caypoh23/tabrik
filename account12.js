'use strict';
// In-memory sample data. There is no paid entitlement or recipient URL here.
function makeNotebook(member,now=Date.now){
 const records=new Map();
 const end=now()+330*86400000;
 let next=null,index=0;
 const validPin=code=>typeof code==='string'&&/^\d{6}$/.test(code);
 function add(card,code,date=now(),sample=false){
  if(code!==null&&!validPin(code))throw Error('Invalid code');
  const id=++index;
  records.set(id,{id,date,sample,scene:card.id,language:card.l,protected:code!==null,
   closed:false,card:structuredClone(card),code});
  return id
 }
 function list(){
  return [...records.values()].reverse().map(({card,code,...info})=>({...info,to:card?.to||''}))
 }
 function preview(id){
  const record=records.get(id);
  return record?.card?structuredClone(record.card):null
 }
 function accepts(id,attempt){
  const entry=records.get(id);
  return !!entry&&!entry.closed&&(!entry.protected||entry.code===attempt)
 }
 function reset(id,code){
  const entry=records.get(id);
  if(!entry?.protected||entry.closed||!validPin(code)||entry.code===code)return false;
  entry.code=code;return true
 }
 function revoke(id){
  const entry=records.get(id);
  if(!entry||entry.closed)return false;
  entry.closed=true;entry.card=null;entry.code=null;return true
 }
 function plan(){return member&&now()<end?{plan:2,end,next}:null}
 function choose(n){
  if(!plan()||![1,2,null].includes(n))return false;
  next=n;return true
 }
 return Object.freeze({add,list,preview,accepts,reset,revoke,plan,choose})
}
if(typeof module!=='undefined')module.exports={makeNotebook};

'use strict';
Object.assign(strings,{
 deskTitle:['Мои открытки','Tabriknomalarim','My cards'],
 deskHistory:['Отправленные','Yuborilgan','Sent cards'],
 deskPlan:['Подписка','Obuna','Subscription'],
 deskGuest:['Гость','Mehmon','Guest'],
 deskGuestHint:['Открытки гостя видны только в этой сессии. Для подписки войдите по почте.','Bir martalik tabriklar mehmon seansida saqlanadi. Obuna uchun email orqali kiring.','One-off cards are available in your guest session. Sign in by email for a subscription.'],
 deskDemo:['Демо · Пробные отправки и изменения хранятся до обновления страницы.','Demo · Sinov tabriklari va o‘zgarishlar sahifa yangilanguncha saqlanadi.','Demo · Test cards and changes last until you refresh this page.'],
 deskNew:['Создать открытку','Tabriknoma yaratish','Create a card'],
 deskSample:['Пример','Namuna','Sample'],
 deskNoAuto:['Без автопродления','Avtomatik uzaytirilmaydi','No auto-renewal'],
 deskSigned:['Вход по почте','Email bilan kirish','Sign in by email'],
 deskNone:['Нет подписки','Obuna yo‘q','No subscription'],
 deskActive:['Действует до','Amal qilish muddati','Active until'],
 deskManage:['Управлять подпиской','Obunani boshqarish','Manage subscription'],
 deskExplore:['Посмотреть тарифы','Tariflarni ko‘rish','See plans'],
 deskChoices:['Следующий период','Keyingi muddat','Next period'],
 deskChoose:['Сохранить выбор','Tanlovni saqlash','Save choice'],
 deskSaved:['Выбор сохранён','Tanlov saqlandi','Choice saved'],
 deskNext:['Выбрано на будущее','Keyingi tarif','Next plan'],
 deskNoRenew:['Не продлевать','Uzaytirmaslik','Do not renew'],
 deskRenewHelp:['После окончания срока вы сможете оплатить выбранный тариф. Сейчас ничего не спишется.','Muddat tugaganda tanlangan tarifni to‘lashingiz mumkin. Hozir pul yechilmaydi.','You can pay for this plan when the current period ends. There is no charge now.'],
 deskPlanInfo:['Открытки по подписке не требуют доплаты. У каждой отправленной ссылки свой срок действия.','Obunada har bir tabrik uchun alohida to‘lov yo‘q. Har bir havolaning o‘z muddati bor.','Cards are included in the subscription. Each link has its own expiry date.'],
 deskNoCharge:['Оплата вручную','Qo‘lda to‘lash','Manual payment'],
 deskNotActive:['Войдите по почте, чтобы посмотреть пример действующей подписки.','Faol obuna namunasini ko‘rish uchun email orqali kiring.','Sign in by email to see an example subscription.'],
 deskProtected:['С кодом','Kodli','With code'],
 deskOpen:['По ссылке','Havola orqali','By link'],
 deskClosed:['Доступ закрыт','Kirish yopildi','Access closed'],
 deskAll:['Все','Barchasi','All'],
 deskEmpty:['Здесь пока нет открыток','Hozircha tabriknomalar yo‘q','No cards here yet'],
 deskMore:['Управление доступом','Kirishni boshqarish','Manage access'],
 deskRevoke:['Закрыть доступ','Kirishni yopish','Revoke access'],
 deskConfirm:['Закрыть доступ к открытке?','Tabriknomaga kirish yopilsinmi?','Revoke access to this card?'],
 deskWarning:['Старая ссылка перестанет работать. Вернуть доступ по ней не получится. Уже сохранённые копии останутся у получателя.','Havola butunlay o‘chadi. Avval saqlangan nusxalar qabul qiluvchida qoladi.','This link will be permanently disabled. The recipient will keep any copies already saved.'],
 deskCancel:['Отмена','Bekor qilish','Cancel'],
 deskReset:['Сменить код','Kodni almashtirish','Change code'],
 deskNewPin:['Новый код из 6 цифр','Yangi 6 xonali kod','New 6-digit code'],
 deskRepeat:['Повторите код','Kodni takrorlang','Repeat the code'],
 deskMismatch:['Коды не совпадают. Проверьте второе поле.','Kodlar mos kelmayapti. Ikkinchi maydonni tekshiring.','Codes do not match. Check the second field.'],
 deskDifferent:['Выберите другой код из шести цифр.','Boshqa 6 xonali kod tanlang.','Choose a different 6-digit code.'],
 deskResetHint:['Старый код не нужен. Задайте новый и передайте его получателю отдельно от ссылки. Ссылка останется прежней.','Eski kod kerak emas. Yangi kodni havoladan alohida yuboring. Havola o‘zgarmaydi.','You don’t need the old code. Send the new code separately. The link stays the same.'],
 deskChanged:['Код изменён','Kod o‘zgardi','Code changed'],
 deskChangedHint:['Старый код больше не действует. Передайте новый код получателю.','Eski kod endi ishlamaydi. Yangi kodni qabul qiluvchiga yuboring.','The old code no longer works. Give the recipient the new code.'],
 deskTest:['Проверить код','Kodni tekshirish','Test code'],
 deskOK:['Готово','Tayyor','Done'],
 deskBack:['К открыткам','Tabriknomalarga','Back to cards'],
 deskTrial:['Проба','Sinov','Test'],
 deskTry:['Пробная отправка','Sinov tabrigi','Test send']
});
Object.assign(paths,{
 dots:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
 keyhole:'<circle cx="8" cy="9" r="5.3"/><path d="M11.8 12.8 20 21m-4-4 3-3m-1 5 3-3"/>',
 shut:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',
 addcard:'<path d="M12 4v16M4 12h16"/>'
});
const notebooks=[null,null];
let deskTab='cards',deskFilter='all',deskScroll=0,deskChoice=null;
function currentBook(){
 if(till)return till.book();
 const owner=Number(mailPreview);
 if(!notebooks[owner]){
  const book=makeNotebook(mailPreview);
  const samples=mailPreview?[[19,12,null],[16,5,null],[13,2,'016824']]:[[12,8,null],[18,4,null],[14,1,'038625']];
  for(const [id,age,pin] of samples){
   const card=blankCard(id,lang);
   book.add(card,pin,Date.now()-86400000*age,true)
  }
  notebooks[owner]=book
 }
 return notebooks[owner]
}
// Some WebKit builds render the Uzbek short month as M12.
const deskFormats=['ru-RU','en-GB','en-GB'].map((locale,i)=>new Intl.DateTimeFormat(locale,{
 day:'numeric',month:i===1?'numeric':'short',year:'numeric',timeZone:'Asia/Tashkent'
}));
const uzMonths='yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr'.split(' ');
function deskDate(time){
 if(lang!==1)return deskFormats[lang].format(time);
 const parts=Object.fromEntries(deskFormats[1].formatToParts(time).map(p=>[p.type,p.value]));
 return Number(parts.day)+'-'+uzMonths[parts.month-1]+', '+parts.year
}
function deskLabel(key,icon){
 return ico(icon,17)+'<span>'+tr(key)+'</span>'
}
function deskTicket(){
 const plan=currentBook().plan(),member=!!plan;
 return `<aside class="planSlip">
 <div class="slipTop"><span>${tr('deskPlan')}${member&&!till?' · '+tr('deskSample'):''}</span>${emblem}</div>
 <h2>${tr(member?'plan'+plan.plan:'deskNone')}</h2>
 ${member?`<p>${price(lang,plan.plan)} · ${tr('deskNoAuto')}</p>
  <p class="endDate">${tr('deskActive')} <b>${deskDate(plan.end)}</b></p>
  ${plan.next?`<p>${tr('deskNext')} · ${tr('plan'+plan.next)}</p>`:''}`:`<p>${tr('deskGuestHint')}</p>`}
 <div class="slipFoot">${deskTab==='cards'?btn('deskplan',tr(member?'deskManage':'deskExplore')+ico('right',16),'ticketLink'):member||till?.member()?tr('deskNoCharge'):btn('desklogin',deskLabel('deskSigned','mail'),'ticketLink')}</div>
 </aside>`
}
function deskHeader(){
 const signed=till?till.member():mailPreview;
 return `<header><div class="wrap shopTop">
 ${btn('home',emblem+productName+'<small>'+tr('demoShort')+'</small>','brand','aria-label="'+productName+'"')}
 ${btn('catalog',deskLabel('catalog','all'),'deskHome')}
 <div class="tools">${languageMenu()}${btn(signed?'desklogout':'desklogin',deskLabel(signed?'logout':'emailAction','person'),'deskUser')}</div>
 </div></header>`
}
function drawDesk(tab=deskTab,focus=false){
 if(modal.open)closeBox(false);
 if(playing){playing.finish();playing=null}
 const book=currentBook();
 active=null;previewCode=null;stopTune();showState=null;releaseEdition();
 screenMode='account';deskTab=tab;
 document.documentElement.lang=languages[lang];
 document.title=productName+' · '+tr('account');
 const isPlan=tab==='plan';
 if(isPlan)deskChoice=book.plan()?.next??null;
 app.innerHTML=`<div class="shop desk">${deskHeader()}<main class="wrap">
  <div class="deskIntro"><div><h1>${tr('account')}</h1><p>${till?till.profile():tr('demoShort')+' · '+(mailPreview?'demo@example.com':tr('deskGuest'))}</p></div>
   ${btn('catalog',deskLabel('deskNew','addcard'),'primary deskCreate')}</div>
  <div class="deskNav">${btn('deskcards',tr('deskTitle'),'','aria-pressed="'+!isPlan+'"')}
   ${btn('deskplan',tr('deskPlan'),'','aria-pressed="'+isPlan+'"')}</div>
  <div class="deskLayout">${deskTicket()}<div class="deskMain">${isPlan?nextPeriod():historyList()}${till?till.payments():''}</div></div>
  ${till?.security()||''}<p class="sessionNote">${tr('deskDemo')}</p>
 </main></div>`;
 if(focus)$('[data-a="'+(isPlan?'deskplan':'deskcards')+'"]').focus({preventScroll:true})
}
function nextPeriod(){
 const plan=currentBook().plan();
 if(till&&!plan)return till.offers();
 const choices=plan?[1,2,null]:[0,1,2];
 return `<section class="period"><h2>${tr(plan?'deskChoices':'otherPlans')}</h2>
 <p>${tr(plan?'deskRenewHelp':'deskNotActive')}</p>
 <div class="periods">${choices.map(n=>{
  const label=n===null?tr('deskNoRenew'):tr('plan'+n);
  const info=n===null?tr('deskNoAuto'):n===0?tr('guestLabel'):n===2?money(lang,yearDeal.month)+' '+tr('perMonth'):tr('deskNoCharge');
  const row=`<div><b>${label}</b><small>${info}</small></div>${n===null?'':'<strong>'+price(lang,n)+'</strong>'}`;
  return plan?btn('future-'+(n??0),row+'<span>'+ico('check',14)+'</span>','future','aria-pressed="'+(n===deskChoice)+'"'):`<div class="future">${row}</div>`
 }).join('')}</div>
 ${plan?btn('savefuture',tr('deskChoose'),'primary','disabled')+
 '<p class="periodInfo">'+tr('deskPlanInfo')+'</p>':''}
 </section>`
}
function historyList(){
 const all=currentBook().list();
 const rows=all.filter(r=>deskFilter==='all'||(deskFilter==='private'?r.protected&&!r.closed:r.closed));
 const choices=[['all','deskAll'],['private','deskProtected'],['closed','deskClosed']];
 return `<section class="deskHistory"><div class="historyHead"><h2>${tr('deskHistory')}</h2>
 <select id="byAccess" aria-label="${tr('deskMore')}">${choices.map(([v,k])=>`<option value="${v}" ${v===deskFilter?'selected':''}>${tr(k)}</option>`).join('')}</select></div>
 <div class="mailList">${rows.map(rowHTML).join('')||'<p class="deskEmpty">'+tr('deskEmpty')+'</p>'}</div></section>`
}
function rowHTML(r){
 if(till&&r.closed)return till.closed(r);
 const title=scene(r.scene).titles[lang],photo=posterURL(r.scene,r.language);
 const caption=escapeHTML(r.to||title),status=r.closed?'deskClosed':r.protected?'deskProtected':'deskOpen';
 const subject=[title,r.to,deskDate(r.date),'№ '+(r.id+1)].filter(Boolean).join(' · ');
 const name=key=>'aria-label="'+escapeHTML(tr(key)+' · '+subject)+'"';
 const image=`<span class="postStamp"><img src="${photo}" alt="" width="150" height="102"></span>`;
 const label=`<span class="sentText"><small>${deskDate(r.date)} · ${short[r.language]} · ${tr(r.sample?'deskSample':'deskTrial')}</small>
 <strong>${caption}</strong>${r.to?'<small>'+title+'</small>':''}
 <span class="sentState">${ico(r.closed?'shut':r.protected?'lock':'mail',14)}${tr(status)}</span>${r.expiresAt?'<small>'+tr('labAccess')+' '+deskDate(r.expiresAt)+'</small>':''}</span>`;
 const main=r.closed?'div':'button';
 return `<article class="sentRow${r.closed?' isClosed':''}">
 <${main} class="sentPreview" ${r.closed?'':'type="button" data-a="owned-'+r.id+'" '+name('open')}>${image}${label}</${main}>
 ${r.closed?'':`<div class="sentButtons">
 ${till?btn('lablink-'+r.id,deskLabel('labGet','copy'),'openSent',name('labGet')):btn('owned-'+r.id,deskLabel('shortOpen','play'),'openSent',name('shortOpen'))}
 ${r.protected?btn('newpin-'+r.id,deskLabel('deskReset','keyhole'),'codeSent',name('deskReset')):''}
 ${iconBtn('manage-'+r.id,'dots','deskMore','moreSent','',subject)}</div>`}
 </article>`
}
document.addEventListener('change',e=>{
 if(e.target.id!=='byAccess')return;
 deskFilter=e.target.value;drawDesk('cards');$('#byAccess').focus({preventScroll:true})
});
function sendExample(){
 if(previewAccess(previewCode,'')==='incomplete'){
  const field=$('#privateDigits');field.setCustomValidity(tr('createCode'));field.reportValidity();field.focus();return
 }
 if(selectedPlan&&!mailPreview){mailExample();return}
 const copy=normaliseCard(active);
 if(!copy)return;
 currentBook().add(copy,previewCode);
 deskFilter='all';goDesk('cards');tell(tr('deskTry')+' · '+tr('deskTitle'))
}
function ownerView(id){
 const book=currentBook(),card=book.preview(id);
 if(!card)return;
 if(!hasArt(card.id))return whenReady(()=>ownerView(id),card.id,true);
 deskScroll=scrollY;active=card;current=scenes.findIndex(s=>s.id===card.id);
 mount('owned',card,true)
}
function deskDialog(body,title){
 openBox('plainBox deskDialog','<div class="pad"><h2>'+tr(title)+'</h2>'+body+'</div>')
}
function manageCard(id){
 const row=currentBook().list().find(r=>r.id===id&&!r.closed);
 if(!row)return;
 deskDialog(`<p>${scene(row.scene).titles[lang]} · ${deskDate(row.date)}</p>
 ${btn('owned-'+id,deskLabel('open','play'),'soft wide')}
 ${row.protected?btn('newpin-'+id,deskLabel('deskReset','keyhole'),'soft wide')+btn('testpin-'+id,deskLabel('deskTest','lock'),'soft wide'):''}
 ${btn('deny-'+id,deskLabel('deskRevoke','shut'),'plain danger wide')}`,'deskMore')
}
function pinDialog(id,check=false){
 const book=currentBook(),row=book.list().find(r=>r.id===id&&r.protected&&!r.closed);
 if(!row)return;
 const prompt=check?'receiveCode':'deskNewPin';
 deskDialog(`<p>${scene(row.scene).titles[lang]} · ${deskDate(row.date)}</p><p>${check?tr('forgotHint'):tr('deskResetHint')}</p>
 <form id="codeForm" novalidate>
 <label>${tr(prompt)}${digitInput('deskDigits')}</label>
 ${check?'':'<label>'+tr('deskRepeat')+digitInput('deskAgain')+'</label>'}
 <div role="alert" class="pinWarning"></div>
 <button class="primary wide" type="submit">${tr(check?'shortOpen':'deskReset')}</button></form>`,check?'deskTest':'deskReset');
 const first=$('#deskDigits'),second=$('#deskAgain'),error=$('.pinWarning');
 for(const input of [first,second].filter(Boolean)){
  input.type='password';input.autocomplete='new-password';
  input.oninput=()=>{digits(input);error.textContent=''}
 }
 first.focus();
 $('#codeForm').onsubmit=e=>{
  e.preventDefault();
  if(book!==currentBook())return;
  if(check){
   if(book.accepts(id,first.value))ownerView(id);
   else{error.textContent=tr('wrongCode');first.select()}
   return
  }
  if(!/^\d{6}$/.test(first.value)){error.textContent=tr('createCode');first.focus();return}
  if(first.value!==second.value){error.textContent=tr('deskMismatch');second.select();return}
  if(!book.reset(id,first.value)){error.textContent=tr('deskDifferent');first.select();return}
  deskDialog('<p>'+tr('deskChangedHint')+'</p>'+btn('testpin-'+id,tr('deskTest'),'primary wide')+btn('close',tr('deskOK'),'plain wide'),'deskChanged')
 }
}
function deskAction(op,n){
 switch(op){
  case 'ownerback':drawDesk('cards');scrollTo(0,deskScroll);break;
  case 'deskcards':goDesk('cards');break;
  case 'deskplan':goDesk('plan');break;
  case 'desklogin':mailExample();break;
  case 'desklogout':mailPreview=false;deskFilter='all';drawDesk();break;
  case 'owned':ownerView(n);break;
  case 'manage':manageCard(n);break;
  case 'newpin':pinDialog(n);break;
  case 'testpin':pinDialog(n,true);break;
  case 'deny':deskDialog('<p>'+scene(currentBook().list().find(r=>r.id===n).scene).titles[lang]+'</p><p>'+tr('deskWarning')+'</p>'+btn('revoke-'+n,tr('deskRevoke'),'primary wide')+btn('close',tr('deskCancel'),'plain wide'),'deskConfirm');break;
  case 'revoke':if(currentBook().revoke(n)){drawDesk('cards');tell(tr('deskClosed'))}break;
  case 'future':
   deskChoice=n||null;
   for(const item of $$('button.future'))item.setAttribute('aria-pressed',String(item.dataset.a==='future-'+n));
   $('[data-a=savefuture]').disabled=deskChoice===currentBook().plan().next;break;
  case 'savefuture':
   if(currentBook().choose(deskChoice)){drawDesk('plan');tell(tr('deskSaved'))}break
 }
}

{const skin=document.createElement("style");skin.textContent="/* An album of posted cards and a perforated Tabrik subscription ticket. */\n.desk{--pine:#153e40;--ticket:#ffe1a9;--rust:#882943}\n.desk .wrap{max-width:1150px}\n.desk .shopTop{gap:clamp(18px,4vw,52px)}\n.desk .deskHome,.desk .deskUser{font-size:15px;min-height:42px;gap:8px}\n.desk .deskUser{color:var(--rust);font-weight:580}\n.desk .deskHome:hover,.desk .deskUser:hover,.codeSent:hover{color:var(--red);text-decoration:underline}\n.deskIntro,.deskNav,.historyHead,.slipTop,.sentRow,.sentButtons,.sentPreview,.sentState,.future{display:flex;align-items:center}\n.deskIntro,.historyHead,.slipTop,.sentRow{justify-content:space-between}\n.deskIntro{padding:38px 0 13px;gap:16px}\n.deskIntro h1{font:400 clamp(41px,4.7vw,62px)/1.05 Georgia,serif;letter-spacing:-.045em}\n.deskIntro p{font-size:15px;margin:9px 0;color:var(--muted)}\n.desk .deskCreate,.period .primary{border-radius:12px;min-height:46px;padding:0 20px;font-size:15px;font-weight:520}\n.deskNav{gap:32px;border-bottom:1px solid var(--line)}\n.deskNav button{align-self:stretch;min-height:50px;border-bottom:2px solid transparent;color:var(--muted);font-size:16px;letter-spacing:-.025em}\n.deskNav [aria-pressed=true]{color:var(--red);border-color:currentColor}\n.deskLayout{display:grid;grid-template-columns:minmax(0,1fr) minmax(282px,32%);gap:clamp(32px,5vw,78px);align-items:start;margin-top:30px}\n.deskMain{grid-column:1;grid-row:1;min-width:0}\n.planSlip{position:relative;grid-column:2;padding:25px 27px 0;border-radius:17px;background:radial-gradient(ellipse at top right,#346660,transparent 74%),var(--pine);color:#fff7e5;isolation:isolate;overflow:hidden}\n.slipTop{color:var(--ticket);font-size:15px;font-weight:570}\n.slipTop svg{color:var(--ticket);width:30px;height:30px;transform:rotate(12deg);--paper:var(--pine)}\n.planSlip h2{font:400 clamp(28px,2.5vw,38px)/1.1 Georgia,serif;letter-spacing:-.035em;margin:22px 0 10px}\n.planSlip p{font-size:14px;line-height:1.5;margin:7px 0;color:#edf5ee}\n.planSlip p.endDate{color:var(--ticket);margin-top:15px}\n.slipFoot{padding:18px 26px 20px;position:relative;margin:21px -27px 0;border-top:1px dashed #ffdeb878;color:var(--ticket);font-size:14px}\n.slipFoot:before,.slipFoot:after{content:\"\";border-radius:100%;position:absolute;width:20px;height:20px;background:var(--paper);top:-10px;left:-10px}\n.slipFoot:after{left:auto;right:-10px}\n.ticketLink{border-radius:10px;background:var(--ticket);color:#223036;min-height:43px;width:100%;font-size:15px;padding:4px 10px}\n.ticketLink:hover{background:#fff0d4}\n.deskMain h2{font:400 30px/1.16 Georgia,serif;letter-spacing:-.04em}\n.historyHead{margin:0 0 6px;gap:7px}\n#byAccess{font:500 14px Onest,Arial;color:var(--muted);border:none;background:transparent;min-height:40px;padding-inline:6px;cursor:pointer;max-width:43%}\n.sentRow{border-bottom:1px solid var(--line);padding:18px 0;gap:14px}\n.sentPreview{flex:1;min-width:0;gap:18px;text-align:left;justify-content:flex-start}\n.postStamp{display:block;flex:none;background:radial-gradient(circle,var(--paper) 2.8px,#fbf0d9 3px) -5px -5px / 10px 10px;padding:9px;filter:drop-shadow(0 2px 2px #46351b26);transform:rotate(-2deg)}\n.postStamp img{display:block;width:146px;max-width:13vw;object-fit:cover;aspect-ratio:1.47;height:auto;border:1px solid #76573b40}\n.sentRow:nth-child(even) .postStamp{transform:rotate(1.5deg)}\n@media(hover:hover) and (prefers-reduced-motion:no-preference){\n .postStamp{transition:transform .25s}\n .sentPreview:hover .postStamp{transform:rotate(0) translateY(-2px)}\n}\n.sentText{display:grid;min-width:0;gap:6px}\n.sentText small{font-size:13px;font-weight:430;line-height:1.3}\n.sentText strong{font:400 23px/1.12 Georgia,serif;letter-spacing:-.025em;overflow-wrap:anywhere;color:var(--ink)}\n.sentState{font-size:13px;font-weight:480;gap:5px;color:var(--muted)}\n.isClosed .postStamp{filter:grayscale(1);opacity:.7}\n.sentButtons{display:grid;grid-template-columns:1fr auto;gap:2px 7px;align-items:center}\n.sentButtons button{font-size:14px;min-height:40px;font-weight:550;gap:7px;white-space:nowrap}\n.openSent{padding:0 15px;border:1px solid #ddd1c2;border-radius:10px}\n.codeSent{grid-column:1;grid-row:2;color:var(--rust);padding:0 5px}\n.moreSent{width:38px;border-radius:10px;grid-row:1;grid-column:2}\n.moreSent:hover,.openSent:hover{background:#f3eade}\n.deskEmpty,.period p,.deskDialog .pad>p{font-size:15px;margin:12px 0 20px;color:var(--muted)}\n.sessionNote{color:var(--muted);font-size:13px;padding:22px 0 40px}\n.periods{display:grid;gap:9px;margin:18px 0}\n.future{gap:15px;min-height:74px;justify-content:space-between;padding:12px 18px;border:1px solid var(--line);border-radius:12px;background:#fffdf9;text-align:left}\n.future small{display:block;font-size:13px;font-weight:420;margin-top:3px}\n.future strong{white-space:nowrap;margin-left:auto}\n.future b,.future strong{font-size:16px;font-weight:570}\n.future span{display:grid;place-items:center;width:20px;height:20px;border:1px solid var(--line);border-radius:50%;color:transparent;flex:none}\n.future[aria-pressed=true]{border-color:var(--red);box-shadow:0 0 0 1px var(--red)}\n.future[aria-pressed=true] span{background:var(--red);color:#fff;border-color:transparent}\n.period .primary:disabled{opacity:.54;cursor:default}\n.period p.periodInfo{font-size:14px;max-width:38em}\n.deskDialog{max-width:min(440px,94vw)}\n.deskDialog .pad h2{font:400 30px/1.08 Georgia,serif;letter-spacing:-.028em;padding-right:23px}\n.deskDialog .wide{margin:12px 0 0;border-radius:11px}\n.deskDialog .plain{font-size:15px}\n.deskDialog .danger{color:var(--rust)}\n.deskDialog label+label{margin-top:13px}\n.pinWarning{font-size:14px;color:var(--rust);margin-top:7px}\n@media(max-width:970px){\n .deskLayout{grid-template-columns:minmax(0,1fr) 266px;gap:25px}\n .planSlip{padding:19px 20px 0}\n .slipFoot{margin-inline:-20px;padding:16px 20px}\n .sentRow{gap:6px}\n .sentText strong{font-size:21px}\n .sentButtons{gap:2px}.sentButtons button{font-size:13px}\n .postStamp img{width:104px}\n .sentPreview{gap:11px}\n}\n@media(max-width:850px){\n .desk .wrap{max-width:690px}\n .deskLayout{grid-template-columns:1fr;gap:22px;margin-top:20px}\n .planSlip{grid-column:1}\n .deskMain:has(.period){grid-row:2}\n .planSlip h2{margin:10px 0}\n .postStamp img{width:136px;max-width:20vw}\n .deskIntro{padding:27px 0 9px}\n .desk .deskHome{font-size:14px}\n .deskMain h2{font-size:27px}\n}\n@media(max-width:600px){\n .desk .deskHome svg,.desk .deskUser svg{display:none}\n .desk .deskHome,.desk .tools .deskUser{font-size:13px}\n .desk .deskCreate{padding:0 12px;font-size:13px;min-height:42px;gap:5px}\n .deskIntro{gap:7px}\n .deskIntro h1{font-size:36px}\n .deskIntro p{font-size:13px}\n .deskNav button{font-size:15px;min-height:44px}\n .deskMain h2{font-size:25px}\n .sentRow{display:grid;grid-template-columns:minmax(0,1fr);padding:14px 0 10px;gap:9px}\n .sentPreview{gap:15px;width:100%}\n .sentText{gap:4px}\n .postStamp{padding:7px}\n .postStamp img{width:106px;max-width:28vw}\n .sentButtons{display:flex;gap:5px}\n .sentButtons .moreSent{margin-left:auto}\n .sentButtons .openSent{min-width:calc(28vw + 14px);padding-inline:9px}\n .sentButtons .codeSent{padding:0 10px}\n .future{gap:8px;padding:10px 12px}.future b,.future strong{font-size:14px}\n .desk .tools .lang{gap:4px;padding:0 2px}\n}\n@media(max-width:390px){\n .desk .shopTop{gap:12px}\n .deskIntro h1{font-size:32px}\n .desk .deskCreate{font-size:12px;padding-inline:8px}\n .desk .deskCreate svg{display:none}\n .deskMain h2{font-size:23px}\n #byAccess{font-size:12px;max-width:42%}\n .sentButtons .codeSent{padding:0 4px}\n}\n@media(max-width:355px){\n .desk .deskHome{font-size:12px}.desk .tools{gap:4px}\n .deskIntro p{font-size:12px;overflow-wrap:anywhere}\n .deskIntro .deskCreate{max-width:42%}\n}\n\n.desk .sentButtons button,.desk .tools .deskUser,.desk .deskHome,.desk .deskCreate,#byAccess{min-height:44px}\n.sentButtons .moreSent{width:44px}\n.desk .sentText small{overflow-wrap:anywhere}\n.planSlip .ticketLink:focus-visible{outline-color:var(--ticket)}\n.desk .deskNav button[aria-pressed=true]{color:var(--rust)}\n.desk .deskNav button,.desk .deskCreate,.desk .ticketLink,.deskIntro h1,.desk .future{overflow-wrap:anywhere;white-space:normal}\n.desk .deskLayout>*{min-width:0}\n.desk .historyHead h2{min-width:0}\n@media(max-width:850px){\n .desk .deskLayout{grid-template-columns:minmax(0,1fr)}\n .desk .deskMain:has(.period){grid-row:1}\n .desk .deskMain:has(.periodInfo){grid-row:2}\n}\n@media(max-width:600px){\n .desk .wrap{width:91%}\n .desk .deskNav{gap:24px}\n .desk .future{padding:12px;gap:8px}\n .desk .future>div{min-width:0}\n .desk .deskCreate{max-width:49%;line-height:1.25}\n .desk .deskLayout{margin-top:18px}\n .desk .deskIntro p{line-height:1.35}\n .desk .deskIntro{padding-top:21px}\n .desk .deskNav button{font-size:14px}\n .desk .postStamp img{width:96px}\n .desk .sentButtons{flex-wrap:wrap}\n .desk .sentButtons button{font-size:14px}\n .desk .sentPreview{gap:13px}\n .desk .sentText strong{font-size:20px}\n .desk .deskMain .period h2{font-size:26px}\n}\n@media(max-width:390px){\n .shop.desk .shopTop{gap:12px}.shop.desk .shopTop .tools{gap:9px}\n .desk .tools{gap:6px}\n .desk .sentButtons .openSent{min-width:0}\n .desk .sentButtons .codeSent{padding:0 3px}\n .desk .future{padding:12px 9px}\n .desk .future b,.desk .future strong{font-size:14px}\n .desk .future small{line-height:1.3}\n .desk .future strong{white-space:nowrap;text-align:right}\n .desk .deskNav{gap:16px}\n .desk .historyHead h2{font-size:22px}\n .desk .deskHome,.desk .tools .deskUser{font-size:13px}\n .desk .sentButtons button{font-size:13px}\n}\n";document.head.append(skin)}