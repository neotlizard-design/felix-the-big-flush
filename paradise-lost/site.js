// השפה וההשתקה של העמוד הזה נשמרות לבד, ולא נוגעות במה ששמר האתר הראשון.
const $=(q,root=document)=>root.querySelector(q);
const all=(q,root=document)=>[...root.querySelectorAll(q)];
const store={get(k){try{return localStorage.getItem(k)}catch{}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const calm=matchMedia("(prefers-reduced-motion: reduce)");
const VOICE=0,FELIX=1,IDO=2;
const words={
  he:{
    title:"Felix 2: Paradise Lost — הכיבוש של נמרה", other:"Русский",
    nimra:"נמרה", about:"הסיפור", shots:"מהמשחק",
    tag:"סוף סוף נמרה. אבל יש נהלים.", see:"לסרטונים מהמשחק", state:"להורדה בחינם ל־Windows ול־Mac",
    turn:"אותה נמרה. משני צדי הכיבוש.", was:"לפני", now:"אחרי", compare:"לפני ואחרי הכיבוש",
    sides:["הבסיס שכולם חלמו עליו. שולחן אחד ארוך, ומקום לכולם.","המפעל שעידו כפה על החיילים. השולחן נהיה מסוע, ואותם אנשים עובדים."],
    storyTitle:"חסרים רק האנשים", shotsTitle:"מתוך המשחק", films:"סרטונים מהמשחק",
    reel:[["הבוקר.","רצים בין הבתים ומחליקים על החבל."],["הרחוב.","גרפס ליד אש מפוצץ את המחסום."],["הקרב.","עוברים בדאש דרך המשאבה, ומגרפסים עליה כשהיא תקועה."]],
    pics:[["המגורים.","מטפסים על הארונות, מושכים ידיות ובודקים מי עוד ישן."],["המסדרון.","כשהזרקור עובר, מתחבאים בפתח."],["משאבת המשימות.","היא שואפת? דוחפים לה ארגז לפה."]],
    music:"מוזיקה", close:"סגירה", next:"התמונה הבאה", prev:"התמונה הקודמת", more:"להמשך",
    key:"פליקס דוחף פומפה אדומה בגבול שבין נמרה הצבעונית לנמרה האפורה, ועידו מושיט יד מעליו",
    before:"כיכר צבעונית בנמרה. חיילים אוכלים יחד בשולחן ארוך מתחת לסוכך", after:"אותה כיכר אחרי הכיבוש. אותם חיילים עובדים ליד מסוע, ועידו עומד מעליהם",
    empty:"שולחן ערוך בנמרה, עם אוכל ובלי אף אחד לידו",
    names:["נמרה","פליקס","עידו"],
    talk:[[VOICE,"פליקס? אתה יוצא?"],[FELIX,"טוב נמרה הנה אני יוצא"],[FELIX,"סוף סוף נמרה. איפה אוכלים?"],[IDO,"יש נהלים."]]
  },
  ru:{
    title:"Felix 2: Paradise Lost — захват Нимры", other:"עברית",
    get:"Скачать", cta:"Скачать игру", stamp:"йеш Нэалим", version:"Felix 2: Paradise Lost · Версия 1.0.0", how:"Как установить?",
    winhelp:"В Windows запустите установщик и выберите папку. Игра установится для текущего пользователя.",
    machelp:"На Mac откройте DMG и перетащите игру в папку «Программы». Подробности в файле READ ME FIRST.",
    notice:"Файлы не подписаны сертификатом проверенного разработчика. Система может показать предупреждение.",
    nimra:"Нимра", about:"История", shots:"Из игры",
    tag:"Наконец-то Нимра. Но йеш Нэалим.", see:"Видео из игры", state:"Бесплатно для Windows и Mac",
    turn:"Та же Нимра. По обе стороны захвата.", was:"До", now:"После", compare:"До и после захвата",
    sides:["База, о которой все мечтали. Один длинный стол, и место есть каждому.","Завод, который Идо навязал солдатам. Стол стал конвейером, а люди те же."],
    storyTitle:"Не хватает только людей", shotsTitle:"Кадры из игры", films:"Видео из игры",
    reel:[["Утро.","Беги между домами и скользи по канату."],["Улица.","Отрыжка у огня взрывает преграду."],["Бой.","Рывок сквозь насос, потом отрыжка, пока он застрял."]],
    story1:"Феликс вышел из туалета и наконец-то добрался до Нимры. Еда отличная, вид потрясающий, и только одного не хватает в столовой. Людей. Идо отправил всех работать, и теперь Феликс тоже в списке.",
    story2:"С каждым днём Нимра теряет ещё немного цвета. Если Феликс и его друзья не остановят Идо здесь, он наведёт порядок во всём мире.",
    pics:[["Казарма.","Лезь на шкафчики, дёргай рычаги и смотри, кто ещё спит."],["Коридор.","Когда проходит прожектор, прячься в дверном проёме."],["Насос месимот.","Всасывает? Толкай ящик ему в пасть."]],
    music:"Музыка", close:"Закрыть", next:"Следующий кадр", prev:"Предыдущий кадр", more:"Дальше",
    key:"Феликс толкает красный вантуз на границе цветной и серой Нимры, а Идо тянет к нему руку",
    before:"Цветная площадь в Нимре. Солдаты вместе едят за длинным столом под навесом", after:"Та же площадь после захвата. Те же солдаты работают у конвейера, а Идо стоит над ними",
    empty:"Накрытый стол в Нимре, за которым никого нет",
    names:["Нимра","Феликс","Идо"],
    talk:[[VOICE,"Феликс, ты выходишь?"],[FELIX,"Ладно, Нимра, я выхожу."],[FELIX,"Наконец-то Нимра. Где тут кормят?"],[IDO,"йеш Нэалим."]]
  }
};
for(const el of all("[data-t]")) words.he[el.dataset.t]??=el.textContent;
let lang="he",side=0,pic=0;

// ----- סרטונים. בלי פס קול, ולכן המוזיקה של האתר ממשיכה -----
const film=$(".cinema video");
let reel=0,seen=false,held=calm.matches,ours=false;
const roll=()=>{if(seen&&!held&&!document.hidden)film.play().catch(()=>{})};
const rest=()=>{if(!film.paused){ours=true;film.pause()}};
// מי שעצר בעצמו נשאר עצור גם אחרי גלילה. עצירה שלנו, כשהסרטון יוצא מהמסך, לא נחשבת.
film.onpause=()=>{if(!ours)held=true;ours=false};
film.onplay=()=>{held=false};
const strips=words.he.reel.map((_,i)=>{
  const b=document.createElement("button");
  b.type="button";
  b.innerHTML='<img width="1280" height="640" loading="lazy" alt=""><b></b>';
  b.onclick=()=>{
    reel=i;held=false;load();
    film.play().catch(()=>{});
    // אם הסרטון חתוך למעלה או למטה, מחזירים את כולו לעין.
    const at=film.getBoundingClientRect();
    if(at.top<72||at.bottom>innerHeight)film.scrollIntoView({block:"start",behavior:calm.matches?"instant":"smooth"});
  };
  $(".reel").append(b);
  return b;
});
function load(){
  const [name,what]=words[lang].reel[reel],at="assets/film-"+(reel+1)+"-"+lang;
  if(film.getAttribute("src")!==at+".mp4"){
    rest();
    film.poster=at+".webp";
    film.src=at+".mp4";
  }
  film.setAttribute("aria-label",name+" "+what);
  $(".told").innerHTML="<b></b> <span></span>";
  $(".told b").textContent=name;
  $(".told span").textContent=what;
  strips.forEach((b,i)=>{
    $("img",b).src="assets/film-"+(i+1)+"-"+lang+".webp";
    $("b",b).textContent=words[lang].reel[i][0].replace(".","");
    b.setAttribute("aria-pressed",i===reel);
  });
}
new IntersectionObserver(([e])=>{seen=e.intersectionRatio>=.5;if(seen)roll();else rest()},{threshold:[0,.5]}).observe(film);

// ----- צילומים -----
const photo=$("#photo");
const shots=words.he.pics.map((_,i)=>{
  const b=document.createElement("button");
  b.type="button";
  b.className="shot";
  b.innerHTML='<img width="1600" height="800" loading="lazy" alt=""><span><b></b> <i></i></span>';
  b.onclick=()=>{pic=i;enlarge();photo.showModal()};
  $(".grid").append(b);
  return b;
});
const file=i=>"assets/shot-"+(i+1)+"-"+lang+".webp";
function enlarge(){
  const [where,what]=words[lang].pics[pic];
  $("img",photo).src=file(pic);
  $("img",photo).alt=where+" "+what;
  $("p",photo).textContent=where+" "+what;
}
const step=n=>{pic=(pic+n+shots.length)%shots.length;enlarge()};
$(".prev").onclick=()=>step(-1);
$(".next").onclick=()=>step(1);
$(".close").onclick=()=>photo.close();
photo.onclick=e=>{if(e.target===photo)photo.close()};
photo.onkeydown=e=>{
  const way={ArrowLeft:-1,ArrowRight:1}[e.key];
  if(way)step(lang==="he"?-way:way);
};
let touch;
photo.addEventListener("touchstart",e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
photo.addEventListener("touchend",e=>{
  const d=touch&&e.changedTouches[0].clientX-touch.clientX;
  if(touch&&Math.abs(d)>45&&Math.abs(d)>1.5*Math.abs(e.changedTouches[0].clientY-touch.clientY))step((lang==="he")===(d>0)?1:-1);
});

// ----- שפה -----
function speak(to){
  lang=to==="ru"?"ru":"he";
  const w=words[lang];
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="he"?"rtl":"ltr";
  document.title=w.title;
  for(const el of all("[data-t]"))el.textContent=w[el.dataset.t];
  for(const el of all("[data-alt]"))el.alt=w[el.dataset.alt];
  for(const el of all("[data-label]"))el.setAttribute("aria-label",w[el.dataset.label]);
  for(const k of ["music","close","next","prev"])$("."+k).setAttribute("aria-label",w[k]);
  $(".lang").textContent=w.other;
  $(".lang").lang=lang==="he"?"ru":"he";
  shots.forEach((b,i)=>{
    $("img",b).src=file(i);
    $("b",b).textContent=w.pics[i][0];
    $("i",b).textContent=w.pics[i][1];
  });
  $(".compare p").textContent=w.sides[side];
  load();
  roll();
}
function choose(to){speak(to);store.set("felix2-lang",lang)}
$(".lang").onclick=()=>choose(lang==="he"?"ru":"he");
speak(store.get("felix2-lang"));

// ----- לפני ואחרי -----
const turn=$(".turn");
function cut(k){
  turn.style.setProperty("--cut",k);
  $(".drag").value=Math.round(k*100);
  const s=+(k>.5);
  if(s===side)return;
  side=s;
  $(".compare p").textContent=words[lang].sides[side];
  all("[data-side]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.side===side));
}
// עצירה קצרה בכל קצה, כדי שיהיה זמן להסתכל על התמונה השלמה.
const road=()=>turn.offsetHeight-innerHeight;
function scrolled(){
  $("header").classList.toggle("solid",scrollY>40);
  if(!calm.matches&&!dragging)cut(clamp(((scrollY-turn.offsetTop)/road()-.14)/.68));
  sceneFrame();
  let here="";
  for(const a of all("nav a"))if($(a.hash).getBoundingClientRect().top<innerHeight*.4)here=a.hash;
  for(const a of all("nav a"))a.toggleAttribute("aria-current",a.hash===here);
}
for(const b of all("[data-side]"))b.onclick=()=>{
  const to=+b.dataset.side;
  if(calm.matches)cut(to);
  else scrollTo({top:turn.offsetTop+road()*(to?.9:.04),behavior:"smooth"});
};
// Keep all scroll-driven work to one frame. Pointer, keys and scroll share the same cut.
let dragging=false,pending=false;
const clamp=x=>Math.max(0,Math.min(1,x));
const drag=$(".drag");
drag.onpointerdown=()=>{dragging=true};
addEventListener("pointerup",()=>{dragging=false});
drag.onlostpointercapture=drag.onpointercancel=drag.onchange=()=>{dragging=false};
drag.oninput=()=>{
  const k=drag.valueAsNumber/100;
  cut(k);
  if(!calm.matches)scrollTo({top:turn.offsetTop+road()*(.14+.68*k),behavior:"instant"});
};
const hero=$(".hero"),story=$(".story"),ending=$(".download"),header=$("header");
const bits=Array.from({length:24},(_,i)=>{
  const bit=document.createElement("i");
  bit.className=i%3?"petal":"order";
  bit.style.left=(i%3?3+i*19%31:54+i*23%21)+"%";
  bit.style.top=(6+(i*43)%91)+"%";
  $(".wind").append(bit);
  return bit;
});
function sceneFrame(){
  const h=innerHeight;
  const a=hero.getBoundingClientRect(),b=story.getBoundingClientRect(),c=ending.getBoundingClientRect();
  header.style.setProperty("--read",clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-h)));
  if(calm.matches)return;
  if(a.bottom>-80){
    const t=clamp(-a.top/a.height);
    hero.style.setProperty("--away",t);
    bits.forEach((bit,i)=>{
      const phase=i*2.4+t*5;
      bit.style.transform="translate3d("+Math.sin(phase)*(18+i)+"px,"+(-t*(90+21*(i%9)))+"px,0) rotate("+(i*77+t*(250+i*13))+"deg) scale("+(.55+i%4*.22)+")";
    });
  }
  if(b.top<h+50&&b.bottom>-50)story.style.setProperty("--drift",clamp((h-b.top)/(h+b.height)));
  if(c.top<h+50)ending.style.setProperty("--bloom",clamp((h-c.top)/Math.min(h*.77,c.height*.9)));
}
const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.add("arrived");
    reveal.unobserve(entry.target);
  }
},{rootMargin:"0px 0px -6% 0px"});
for(const el of all(".words>*,.evidence,.shots h2,.cinema,.shot,.dlcopy")){
  el.classList.add("enter");
  reveal.observe(el);
}
addEventListener("scroll",()=>{
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scrolled()})}
},{passive:true});
addEventListener("resize",scrolled);
calm.addEventListener("change",()=>{if(calm.matches){held=true;rest();cut(side)} scrolled()});
scrolled();

// ----- מוזיקה. מתחילה רק אחרי לחיצה, ומי שהשתיק נשאר מושתק -----
const song=$("audio"),knob=$(".music");
song.volume=.35;
let muted=store.get("felix2-mute")==="1";
const play=()=>{if(!muted)song.play().catch(()=>{})};
song.onplay=song.onpause=()=>knob.setAttribute("aria-pressed",!song.paused);
knob.onclick=e=>{
  e.stopPropagation();
  muted=!song.paused;
  store.set("felix2-mute",muted?"1":"0");
  if(muted)song.pause();else play();
};
document.addEventListener("visibilitychange",()=>{
  if(document.hidden)rest();else roll();
  if(document.hidden){song.dataset.back=song.paused?"":"1";song.pause()}
  else if(song.dataset.back)play();
});

// ----- דלת השירותים. נפתחת בכל כניסה, חוץ מקישור ישיר לפרק -----
const door=$("#door");
function opening(){
  const ask=$(".ask"),speech=$(".speech"),line=$(".line"),face=$(".face");
  const leaf=new Image();
  leaf.src="assets/door-strip.webp";
  door.append($(".switch"),knob);
  knob.classList.add("aside");
  door.addEventListener("close",()=>{
    clearInterval(timer);
    document.body.append($(".switch"));
    $(".tools").prepend(knob);
    knob.classList.remove("aside");
    $(".logo").focus({preventScroll:true});
  },{once:true});
  let timer,at=-1,text="",shown=0;
  $('[data-lang="'+lang+'"]',ask).autofocus=true;
  door.showModal();
  ask.onclick=e=>{
    const to=e.target.closest("[data-lang]")?.dataset.lang;
    if(!to)return;
    choose(to);
    play();
    ask.hidden=true;
    speech.hidden=false;
    $(".more").textContent=words[lang].more;
    $(".dots").innerHTML="<i></i>".repeat(words[lang].talk.length);
    speech.focus({preventScroll:true});
    next();
  };
  function write(n){shown=n;line.textContent=text.slice(0,n);if(n>=text.length)clearInterval(timer)}
  function next(){
    const w=words[lang];
    if(++at>=w.talk.length)return shut();
    const [who,said]=w.talk[at];
    text=said;
    speech.style.setProperty("--who",who===FELIX?"var(--aqua)":"var(--gold)");
    $(".who").textContent=w.names[who];
    face.classList.toggle("voice",who===VOICE);
    if(who!==VOICE)$("img",face).src=who===FELIX?"assets/felix.webp":"assets/ido.webp";
    all(".dots i").forEach((d,i)=>d.classList.toggle("on",i===at));
    speech.setAttribute("aria-label",w.more);
    $(".sr",door).textContent=w.names[who]+": "+said;
    write(calm.matches?text.length:0);
    clearInterval(timer);
    if(!calm.matches)timer=setInterval(()=>write(shown+1),42);
  }
  // לחיצה ראשונה משלימה את המשפט, השנייה עוברת הלאה.
  speech.onclick=()=>{if(shown<text.length)write(text.length);else next()};
  function shut(){
    speech.hidden=true;
    door.classList.add("shut");
    if(!muted){const slam=new Audio("assets/door.mp3");slam.volume=.4;setTimeout(()=>slam.play().catch(()=>{}),430)}
    setTimeout(()=>door.classList.add("gone"),calm.matches?250:950);
    setTimeout(()=>door.close(),calm.matches?300:1500);
  }
}
if(!location.hash&&door.showModal)opening();
