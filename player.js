"use strict";
const id=new URLSearchParams(location.search).get("game"), all=window.GAME_RELEASES||{}, stage=document.getElementById("stage"), title=document.getElementById("game-title");
const g=Object.prototype.hasOwnProperty.call(all,id)?all[id]:null;
if(!g){title.textContent="Project not found";stage.textContent="Select a project from the collection."}
else{
 title.textContent=g.title;
 if(g.ready&&g.tested&&g.rightsCleared){
  const zh=localStorage.getItem("pp-language")==="zh";
  const instructions={
   "assignment-01":["Watch the simulation. Reload to start again.","观察小球运动，刷新可重新开始。"],
   "limen":["WASD or arrows to move. Pass all four checkpoints.","WASD 或方向键移动，依次经过四个检查点。"],
   "lights-out":["Use a nickname. Select Easy or Hard and press Start.","输入昵称，选择难度后点击 Start。"],
   "relay-run":["WASD or arrows to move · R to restart · Finish with 60+ energy.","WASD 或方向键移动，R 重开，终点需至少 60 点能量。"],
   "project-banana":["WASD · Space to jump · Shift to sprint · E to interact · Mouse or I J K L to look.","WASD 移动，空格跳跃，Shift 加速，E 互动，鼠标或 I J K L 转向。"],
   "second-look":["WASD · E to inspect · Space to advance · Tab for notes · Mouse or I J K L to look.","WASD 移动，E 调查，空格推进，Tab 手记，鼠标或 I J K L 转向。"]
  };
  const url="games/"+id+"/index.html";
  const info=document.createElement("p");info.textContent=instructions[id][+zh];
  const link=document.createElement("a");link.href=url;link.textContent=zh?"单独打开游戏 ↗":"Open game directly ↗";
  const iframe=document.createElement("iframe");iframe.title=g.title;iframe.src=url;iframe.allow="fullscreen; autoplay";iframe.allowFullscreen=true;
  stage.append(info,iframe,link);
  if(zh){document.documentElement.lang="zh-CN";document.querySelector(".back").textContent="← 返回作品集";document.querySelector("nav a").textContent="作品集"}
  document.title=g.title+" · Play / Perceive";
 }else{
  const img=document.createElement("img");img.src="images/"+g.image;img.alt=g.title+" gameplay screenshot";stage.append(img);
  const h=document.createElement("h2");h.textContent="Web build not available yet";stage.append(h);
  const p=document.createElement("p");p.textContent="The editable Unity source is preserved. A real Web build, browser playtest and rights clearance are required before online play is enabled.";stage.append(p);
 }
}
