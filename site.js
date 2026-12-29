"use strict";
const statuses=window.GAME_RELEASES||{};
let lang=localStorage.getItem("pp-language")==="zh"?"zh":"en";
function update(){
 localStorage.setItem("pp-language",lang);
 document.documentElement.lang=lang==="zh"?"zh-CN":"en";
 document.querySelectorAll("[data-en][data-zh]").forEach(e=>{e.textContent=e.dataset[lang]});
 document.querySelectorAll("[data-game]").forEach(a=>{
 const g=statuses[a.dataset.game],ready=!!(g&&g.ready&&g.tested&&g.rightsCleared);
 a.dataset.ready=String(ready);
 a.querySelector(".play-label").textContent=ready?(lang==="zh"?"在线游玩":"Play online"):(lang==="zh"?"查看作品 · 网页版待构建":"View project · Web build pending");
 });
 const btn=document.getElementById("language");if(btn)btn.textContent=lang==="en"?"中文":"English";
}
document.getElementById("language")?.addEventListener("click",()=>{lang=lang==="en"?"zh":"en";update()});update();
