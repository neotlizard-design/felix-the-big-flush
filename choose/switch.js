// גלילה לפרק באותו עמוד בלי להוסיף צעד להיסטוריה,
// כדי שכפתור החזרה של הדפדפן יחזיר לבחירת המשחק בלחיצה אחת.
document.addEventListener("click",e=>{
  const link=e.target.closest?.('a[href^="#"]');
  if(!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const part=document.getElementById(link.hash.slice(1));
  if(!part) return;
  e.preventDefault();
  part.scrollIntoView();
  history.replaceState(history.state,"",link.hash);
});
