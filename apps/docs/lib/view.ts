export type View = "base" | "global";

export const viewKey = "view";

export const viewScript = `try{var d=document.documentElement,s=function(v){if(v==="global")d.dataset.view=v;else delete d.dataset.view};s(localStorage.getItem("${viewKey}"));addEventListener("storage",function(e){if(e.key==="${viewKey}")s(e.newValue)})}catch(e){}`;
