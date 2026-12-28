const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const strings = {
  he: {
    mobile:"שחק עכשיו בטלפון",
    title: "הורדת המשחק", home: "ראשי", about: "על המשחק", gallery: "גלריה", guide: "איך מתקינים?",
    tag: "הוא הוריד את המים. המים הורידו אותו.", win: "הורדה ל־Windows", mac: "הורדה ל־Mac",
    version: "גרסה 1.5.5", free: "להורדה בחינם", music:"מוזיקה", menu:"תפריט", down:"גלילה למטה",
    next:"התמונה הבאה", prev:"התמונה הקודמת", close:"סגירה", shot:"הגדלת תמונה",
    gameplay:"מתוך המשחק", playFilm:"ניגון הסרטון", stopFilm:"השהיית הסרטון", expand:"מסך מלא",
    frames:["ממלכת הפלוצים","רב־פקד סתימה","המלך הנפוח","הקרב מול לונה","מסלול הירח","רס״ר סחיטה","עולם השינה","המטבח של חתירה"]
  },
  ru: {
    mobile:"Играть на телефоне",
    title:"Скачать игру", home:"Главная", about:"Об игре", gallery:"Галерея", guide:"Как установить?",
    tag:"Он спустил воду. Вода спустила его.", win:"Скачать для Windows", mac:"Скачать для Mac",
    version:"Версия 1.5.5", free:"Бесплатно", music:"Музыка", menu:"Меню", down:"Прокрутить вниз",
    next:"Далее",prev:"Назад",close:"Закрыть",shot:"Увеличить",
    gameplay:"В игре", playFilm:"Воспроизвести", stopFilm:"Пауза", expand:"На весь экран",
    frames:["Королевство газов","Майор Засор","Надутый король","Битва с Луной","По Луне","Старшина Отжим","Мир снов","Кухня Хатиры"],
    storyTitle:"Зашёл в туалет на минутку",
    story:"На базе Хатира Феликс хотел спокойно досмотреть ещё один ролик. Три часа спустя ручка слива сломалась, а самого Феликса смыло. Теперь надо найти три части ручки и успеть вернуться, пока в дверь не постучали.",
    play:"Прыгай по трубам, прогуляйся по Луне и покажи боссам, на что способна отрыжка Феликса. Между шестью мирами возвращайся в холл, чтобы потратить собранные банки.",
    winHelp:"Скачай и открой файл EXE на компьютере с 64-битной Windows. Выбери папку, заверши установку и запусти Felix: The Big Flush.",
    macHelp:"Открой DMG и перетащи игру в Applications. Запускай её из этой папки. В комплекте есть инструкция для первого запуска. Игра работает на Mac с Intel и Apple silicon."
  }
};
const labels = all("[data-t]");
for (const node of labels) strings.he[node.dataset.t] ??= node.textContent;
let language = "he";
let frame = 0;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const film = $("video");
const dialog = $("dialog");
const thumbs = strings.he.frames.map((_,i) => {
  const button = document.createElement("button");
  const image = new Image();
  image.loading = "lazy";
  image.src = "assets/thumb-" + (i+1) + ".webp";
  image.alt = "";
  button.append(image);
  button.onclick = () => showFrame(i);
  $(".thumbs").append(button);
  return button;
});
function showFrame(n) {
  frame = (n + thumbs.length) % thumbs.length;
  const captions = strings[language].frames;
  $(".glow").style.backgroundImage = "url("+thumbs[frame].firstChild.src+")";
  for (const image of all("#frame,dialog img")) {
    if (!dialog.open && image.id !== "frame") continue;
    const source = "assets/"+(frame+1)+".webp";
    if (image.getAttribute("src") !== source) {
      image.src = source;
      if (!motion.matches) image.animate([{opacity:.25,transform:"scale(1.025)"},{opacity:1,transform:"scale(1)"}],{duration:440,easing:"ease-out"});
    }
    image.alt = captions[frame];
  }
  for (const el of all(".caption")) el.textContent = captions[frame];
  thumbs.forEach((button,i) => {
    button.classList.toggle("selected", i === frame);
    button.setAttribute("aria-pressed", i === frame);
    button.setAttribute("aria-label",captions[i]);
  });
}
function setLanguage(lang) {
  language = lang === "ru" ? "ru" : "he";
  const t = strings[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "he" ? "rtl" : "ltr";
  document.title = "Felix: The Big Flush — " + t.title;
  $("#language").value = language;
  $("#current").textContent = $("#language").selectedOptions[0].text;
  labels.forEach(el => el.textContent = t[el.dataset.t]);
  for (const key of ["next","prev","down","music","shot","close"]) {
    all("."+key).forEach(el=>el.setAttribute("aria-label",t[key]));
  }
  $(".hamburger").setAttribute("aria-label",t.menu);
  $(".expand").setAttribute("aria-label",t.expand);
  syncFilm();
  showFrame(frame);
}
function chooseLanguage(lang){
  setLanguage(lang);
  try {localStorage.setItem("felix-lang",language)} catch {}
}
$("#language").onchange = e => chooseLanguage(e.target.value);
let saved;
try {saved=localStorage.getItem("felix-lang")} catch {}
setLanguage(saved);
function encounter(){
  const box=$("#encounter");
  if(location.hash || !box.showModal) return;
  const chooser=$("#choose"), speech=box.querySelector(".speech");
  const words=speech.querySelector("span");
  let timer;
  function later(ms,fn){timer=setTimeout(fn,ms)}
  box.addEventListener("close",()=>clearTimeout(timer),{once:true});
  chooser.querySelector('[data-lang="'+language+'"]').autofocus=true;
  box.showModal();
  chooser.onclick=e=>{
    const lang=e.target.closest("[data-lang]")?.dataset.lang;
    if(!lang)return;
    chooseLanguage(lang);
    const ru=lang==="ru";
    const lines=ru ? ["Феликс... помнишь, как ты ел курицу?", "Увидимся очень скоро."] :
      ["פליקס... אכלת עוף, אתה זוכר?", "ניפגש בקרוב מאוד."];
    chooser.hidden=true;
    box.setAttribute("aria-labelledby","taunt");
    speech.hidden=false;
    speech.setAttribute("aria-label",ru?"Пропустить":"דילוג");
    speech.focus({preventScroll:true});
    box.addEventListener("click",()=>box.close(),{once:true});
    e.stopPropagation();
    function line(n){
      const text=lines[n];
      $("#taunt").textContent=text;
      words.classList.toggle("angry",n===1);
      let i=0;
      function type(){
        i=motion.matches?text.length:i+1;
        words.textContent=text.slice(0,i);
        if(i===text.length){
          if(!n)later(motion.matches?3000:1450,()=>line(1));
          else later(2100,()=>{
            box.classList.add("leaving");
            later(330,()=>box.close());
          });
          return;
        }
        const delay=text[i-1]==="." ? (text[i]==="."?215:760) :
          text[i-1]===","?375 : text[i-1]===" "?(n?265:115) : (n?94:76);
        later(delay,type);
      }
      type();
    }
    line(0);
  };
}
encounter();
all(".prev").forEach(el => el.onclick = () => showFrame(frame-1));
all(".next").forEach(el => el.onclick = () => showFrame(frame+1));
$(".shot").onclick = () => {dialog.showModal();showFrame(frame)};
$(".close").onclick = () => dialog.close();
dialog.onclick = e => { if(e.target === dialog) dialog.close() };
const menu = $(".hamburger");
function toggleMenu(open) {
  $("header").classList.toggle("open",open);
  menu.setAttribute("aria-expanded",open);
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click",e => {if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener("keydown",e => {
  if(e.key === "Escape") toggleMenu(false);
  if(dialog.open || $("#gallery").contains(document.activeElement)) {
    if(e.key === "ArrowLeft")showFrame(frame+1);
    if(e.key === "ArrowRight")showFrame(frame-1);
  }
});
const nav = all("nav a");
const anchors = nav.map(a => $(a.hash));
function updateNav() {
  $("header").classList.toggle("solid",window.scrollY > 45);
  let active = anchors.findLastIndex(el=> el.getBoundingClientRect().top <= innerHeight*.32);
  if(innerHeight+scrollY >= document.documentElement.scrollHeight-2) active = nav.length-1;
  nav.forEach((a,i)=>a.classList.toggle("active",i===active));
}
window.addEventListener("scroll",updateNav,{passive:true});
window.addEventListener("hashchange",updateNav);
window.addEventListener("resize",updateNav);
updateNav();
for (const image of all(".shot,dialog img")) {
  let start;
  image.addEventListener("touchstart",e => {start=e.touches.length===1 ? e.touches[0] : null},{passive:true});
  image.addEventListener("touchend",e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) {
      e.preventDefault();
      showFrame(frame+(dx>0?1:-1));
    }
    start=null;
  });
}

let manualPause=false;
let visibleFilm=false;
function syncFilm(){
  $(".reel").classList.toggle("playing",!film.paused);
  $(".play").setAttribute("aria-label",strings[language][film.paused?"playFilm":"stopFilm"]);
}
function manageFilm(){
  if(!visibleFilm || document.hidden || dialog.open || manualPause || motion.matches) film.pause();
  else film.play().catch(syncFilm);
}
const observer=new IntersectionObserver(entries=>{
  visibleFilm=entries[0].intersectionRatio>.23;
  manageFilm();
},{threshold:[0,.24]});
observer.observe(film);
film.onplay=film.onpause=syncFilm;
film.ontimeupdate=()=>{
  if(film.duration) $("progress").value=16*film.currentTime/film.duration;
};
film.onclick=$(".play").onclick=()=>{
  manualPause=!film.paused;
  if(manualPause) film.pause();
  else film.play().catch(syncFilm);
};
$(".expand").onclick=async()=>{
  if(document.fullscreenElement) await document.exitFullscreen();
  else if($(".reel").requestFullscreen) await $(".reel").requestFullscreen();
  else if(film.webkitEnterFullscreen) film.webkitEnterFullscreen();
  else film.controls=true;
};
document.addEventListener("visibilitychange",manageFilm);
motion.addEventListener("change",manageFilm);
dialog.addEventListener("close",manageFilm);
$(".shot").addEventListener("click",()=>film.pause());
const audio = $("audio");
audio.volume = .33;
const musicButton=$(".music");
const intro=$("#encounter");
if(intro.open){
  intro.append(musicButton);
  intro.addEventListener("close",()=>$(".now").before(musicButton),{once:true});
}
function syncMusic(){
  musicButton.setAttribute("aria-pressed",String(!audio.paused));
  $(".now").classList.toggle("show",!audio.paused);
}
function playMusic(){
  audio.play().catch(syncMusic);
}
for(const event of ["play","pause","error"]) audio.addEventListener(event,syncMusic);
musicButton.onclick=e=>{
  e.stopPropagation();
  if(audio.paused) playMusic();
  else audio.pause();
};
// A language choice also unlocks audio on browsers requiring a gesture.
document.addEventListener("click",e=>{
  if(!musicButton.contains(e.target) && audio.paused) playMusic();
},{capture:true,once:true});
playMusic();
if(!motion.matches){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.remove("waiting");
      reveal.unobserve(entry.target);
    }
  },{rootMargin:"0px 0px -4% 0px"});
  for(const part of all(".copy,.reel,.showcase,.install")){
    part.classList.add("reveal","waiting");
    reveal.observe(part);
  }
  for(let i=0;i<32;i++){
    const mote=document.createElement("b");
    const size=1+Math.random()*2.5;
    Object.assign(mote.style,{width:size+"px",height:size+"px",left:Math.random()*100+"%",top:Math.random()*100+8+"%",animationDelay:-Math.random()*12+"s",animationDuration:7+Math.random()*6+"s"});
    $(".embers").append(mote);
  }
}
// On a project Pages domain the installers live on the same repository's v1.5.5 release.
if(location.hostname.endsWith(".github.io")){
  const owner=location.hostname.split(".")[0];
  const project=location.pathname.split("/")[1];
  if(/^[\w.-]+$/.test(project) && project!=="index.html"){
    for(const a of all("a[download]")){
      const file=a.getAttribute("href").split("/").pop();
      a.href="https://github.com/"+owner+"/"+project+"/releases/download/v1.5.5/"+file;
    }
  }
}
function animateWater(){
  const hero=$(".hero");
  const spray=$("#spray");
  const ctx=spray.getContext("2d");
  let width,height,active=false,request,previous=0,x=0,y=0;
  const drops=[];
  function size(){
    width=hero.clientWidth;
    height=hero.clientHeight;
    const scale=Math.min(devicePixelRatio,1.5);
    spray.width=width*scale;
    spray.height=height*scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    drops.length=0;
  }
  function emit(){
    const mobile=width<=900 || height>=width;
    const speed=height*(.14+Math.random()*.23);
    const left=Math.random()<.72;
    const origin=mobile?(left ? .025:.98):(left ? .39:.96);
    return {x:width*(origin+(Math.random()-.5)*.17),y:height*(mobile ? .64:.97),
      vx:(Math.random()-.5)*height*.23,vy:-speed,age:0,life:2*speed/(height*.51),
      r:.45+Math.random()*1.5};
  }
  function paint(now){
    request=requestAnimationFrame(paint);
    if(now-previous<30)return;
    const dt=Math.min(.05,(now-previous)/1000);
    previous=now;
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle="#bbffff";
    const count=width>900?78:26;
    while(drops.length<count)drops.push(emit());
    for(let i=0;i<drops.length;i++){
      const d=drops[i];
      d.age+=dt;
      if(d.age>d.life){drops[i]=emit();continue}
      d.vy+=height*.51*dt;
      d.x+=d.vx*dt;
      d.y+=d.vy*dt;
      ctx.globalAlpha=.58*Math.sin(Math.PI*d.age/d.life);
      ctx.beginPath();
      ctx.ellipse(d.x,d.y,d.r*.72,d.r*(1+Math.abs(d.vy)/190),-.2,0,Math.PI*2);
      ctx.fill();
    }
    if(width>900){
      hero.style.setProperty("--hx",x+"px");
      hero.style.setProperty("--hy",Math.min(7,y+scrollY*.025)+"px");
    }
  }
  function run(){
    cancelAnimationFrame(request);
    if(active && !document.hidden && !motion.matches)request=requestAnimationFrame(paint);
  }
  if(matchMedia("(pointer:fine)").matches) hero.addEventListener("pointermove",e=>{
    x=(.5-e.clientX/width)*14;
    y=(.5-e.clientY/height)*9;
  });
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting;
    run();
  }).observe(hero);
  document.addEventListener("visibilitychange",run);
  motion.addEventListener("change",run);
  size();
}
animateWater();
