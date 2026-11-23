import type { Theme } from "./styles";

export type ThemeChoice = Theme | "system";

export const themeScript = `try{var d=document.documentElement,m=document.cookie.match(/(?:^|; )theme=(light|dark)/),q=matchMedia("(prefers-color-scheme: dark)"),a=function(){d.dataset.theme=d.dataset.themeChoice||(q.matches?"dark":"light")};if(m)d.dataset.themeChoice=m[1];a();q.addEventListener("change",a)}catch(e){}`;
