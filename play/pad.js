const $=s=>document.querySelector(s), pad=$('#pad'), stick=$('#stick'), canvas=$('canvas'), start=$('#start'), splash=$('#splash'), msg=$('p'), bar=$('progress')
let ru=false
try{ru=localStorage.getItem('felix-lang')==='ru'}catch{}
const T=(he,rus)=>ru?rus:he
document.documentElement.dir=ru?'ltr':'rtl'
$('#home').textContent=T('חזרה לאתר','На сайт')
start.textContent=T('התחלת משחק','Начать игру')
msg.textContent=T('כ־131 MB · מומלץ להתחבר ל־Wi-Fi','Около 131 МБ · Рекомендуем Wi-Fi')
bar.hidden=true
const labels={a:['אישור','OK'],s:['קפיצה','Прыжок'],j:['גרפס','Отрыжка'],k:['ירי','Огонь'],e:['פעולה','Действ.'],q:['לחץ','Удар'],h:['זינוק','Рывок'],b:['בוסים','Боссы'],c:['המשך','Далее'],f:['שמירה','Запись'],t:['טעינה','Заряд'],x:['Ⅱ','Ⅱ'],i:['Ⅰ','Ⅰ'],o:['Ⅱ','Ⅱ'],p:['Ⅲ','Ⅲ'],d:['↓','↓']}
let queue='',owner=null,active=new Map(),directions=new Set(),current=''
function key(k,on){queue+=on?k:k.toUpperCase()}
function analog(x,y){
 const n=Math.max(1,Math.hypot(x,y))
 x/=n;y/=n
 if(Math.hypot(x,y)<.22)x=y=0
 FelixPad.x=x;FelixPad.y=y
 stick.firstChild.style.transform='translate('+x*60+'%,'+y*60+'%)'
 const next=new Set()
 if(Math.abs(x)>.32)next.add(x<0?'l':'r')
 if(Math.abs(y)>.46)next.add(y<0?'u':'d')
 for(const k of directions)if(!next.has(k))key(k,false)
 for(const k of next)if(!directions.has(k))key(k,true)
 directions=next
}
function move(e){
 if(e.pointerId!==owner)return
 const r=stick.getBoundingClientRect()
 analog((e.clientX-r.left-r.width/2)/(r.width*.39),(e.clientY-r.top-r.height/2)/(r.height*.39))
}
stick.onpointerdown=e=>{if(owner!==null)return; owner=e.pointerId;stick.setPointerCapture(owner);move(e)}
stick.onpointermove=move
function release(id){
 if(id===owner){owner=null;analog(0,0)}
 const btn=active.get(id)
 if(btn){active.delete(id);btn.classList.remove('on');key(btn.dataset.key,false)}
}
function clearPad(){release(owner);for(const id of active.keys())release(id)}
for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,e=>release(e.pointerId),true)
window.addEventListener('blur',clearPad)
document.addEventListener('visibilitychange',clearPad)
// Forward the first touch to Godot's Web Audio unlock handler on its canvas.
pad.addEventListener('pointerdown',()=>{
 canvas.focus()
 for(const type of ['keydown','keyup'])canvas.dispatchEvent(new KeyboardEvent(type,{code:'Unidentified'}))
},{capture:true,once:true})
document.oncontextmenu=e=>e.preventDefault()
function button(k,col,row,name,style=''){
 const b=document.createElement('button')
 b.dataset.key=k;b.className=style;b.textContent=name||T(...labels[k])
 if(col!=null && !name && k!=='d'){
  const hint=document.createElement('small')
  hint.textContent=({s:'Space',h:'Shift'})[k]||k.toUpperCase()
  b.append(hint)
 }
 b.style.setProperty('--col',col);b.style.setProperty('--row',row)
 b.onpointerdown=e=>{
  e.preventDefault()
  if(b.classList.contains('on'))return
  canvas.focus()
  b.setPointerCapture(e.pointerId);active.set(e.pointerId,b);b.classList.add('on');key(k,true)
 }
 $(col==null?'#top':'#actions').append(b)
}
window.FelixPad={x:0,y:0,poll(){const q=queue;queue='';return q},display(mode,lang){
 clearPad();current=mode;ru=lang==='ru'
 $('#top').replaceChildren();$('#actions').replaceChildren()
 stick.hidden=mode==='story'||mode==='machinepause'
 if(mode==='story')button('a',0,0,T('דילוג','Далее'),'main')
 else if(mode==='machinepause'){
  button('x',0,0,'▶','main');button('t',1,0,T('לובי','Лобби'))
 }else if(mode==='menu'||mode==='heart'){
  button(mode==='menu'?'a':'s',0,0,mode==='menu'?T(...labels.a):'✓','main')
  button(mode==='menu'?'x':'h',1,0,'↩')
  if(mode==='heart')button('x')
 }else{
  button('x')
  button('s',0,0,null,'main');button('e',0,1)
  if(mode==='hub'){
   button('f');
   button('b');button('c');button('i',null,null,'1');button('o',null,null,'2');button('p',null,null,'3')
   button('j',1,1);button('a',1,0,T('שלב','Старт'),'fire')
  }else if(mode==='machine'){button('j',1,0);button('t',null,null,'↻')}else if(mode==='range'){button('k',1,0,null,'fire');button('t')}
  else{
   button('h',1,0);button('j',1,1)
   if(mode==='level'){button('f');button('d',2,0)}
   else{button('k',2,0,null,'fire');button('q',2,1);if(mode==='armed')button('t')}
  }
 }
 splash.hidden=true;pad.hidden=false;pad.dataset.mode=mode
}}
function pauseForRotation(){
 if(matchMedia('(orientation:portrait)').matches && ['machine','level','boss','armed','hub','heart'].includes(current)){clearPad();queue+='xX'}
}
const rotation=matchMedia('(orientation:portrait)')
if(rotation.addEventListener)rotation.addEventListener('change',pauseForRotation)
else rotation.addListener(pauseForRotation)
function fail(e){
 console.error(e);pad.hidden=true;splash.hidden=false;bar.hidden=true;start.hidden=false
 msg.textContent=T('הטעינה נכשלה. בדקו חיבור ותמיכה ב־WebGL 2.','Ошибка загрузки. Проверьте сеть и WebGL 2.')
 start.textContent=T('ניסיון חוזר','Повторить');start.onclick=()=>location.reload()
}
start.onclick=async()=>{
 start.hidden=true;bar.hidden=false
 try{
  if(!window.Engine||Engine.getMissingFeatures({threads:false}).length)throw Error('WebGL2 / WebAssembly')
  const engine=new Engine(GODOT_CONFIG)
  msg.textContent=T('טוען…','Загрузка…')
  await engine.startGame({canvas,onProgress:(n,total)=>{
   if(!total)return
   bar.value=n/total
   msg.textContent=bar.value>=1?T('מכין את העולם…','Подготовка мира…'):T('טוען ','Загрузка ')+Math.floor(bar.value*100)+'%'
  },onExit:()=>location.assign('../')})
 }catch(e){fail(e)}
}
