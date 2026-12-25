/** Room left around a frame. The zoom control floats over the bottom. */
export const INSET = { top: 32, right: 40, bottom: 88, left: 40 };

/** How far out the canvas may go to show everything, when no frame is open. */
export const OVERVIEW = 0.7;

// Two halves of a demo side by side, which every style's frames have room for. A first visit starts from this.
const NARROWEST = 938;

/** Where `lib/canvas.ts` keeps how wide a style's frames came out, for the next page's first frame. */
export const widthKey = (style: string) => `frame:${style}`;

// Puts the open frame, or the first one of the overview, in place while the page is still being read, as `place` in lib/canvas.ts does once every frame has
// been drawn. Without it the component is in the page and stays hidden until the scripts have loaded and run.
// globals.css reads what this sets, and the canvas clears it when it takes over.
export const firstFrameScript = `try{(function(){
var s=document.currentScript.parentElement,f=s.querySelector(".canvas-frame[data-current]"),r=document.documentElement,o=!f&&location.pathname==="/";
if(o)f=s.querySelector(".canvas-frame");
if(!f||!matchMedia("(min-width: 64rem)").matches)return;
var k=0,p=!location.pathname.startsWith("/all/")&&s.querySelector("[data-style]");
if(p){k=${NARROWEST};try{k=Math.max(k,localStorage.getItem("${widthKey("")}"+p.dataset.style))}catch(e){}}
if(o)s.querySelectorAll(".canvas-grid > .canvas-frame").forEach(function(e){k=Math.max(k,e.offsetWidth)});
r.style.cssText+=";--first-width:"+Math.max(k,f.offsetWidth)+"px";
r.dataset.first=o?"overview":"open";
var w=s.clientWidth-${INSET.left + INSET.right},h=s.clientHeight-${INSET.top + INSET.bottom},b=f.offsetWidth,c=f.offsetHeight;
var z=o?${OVERVIEW}:Math.max(Math.min(w/b,h/c,1),Math.min(w/b,.6));
var at=function(i,t,a,n){return o||n*z>a?i-t*z:i+a/2-(t+n/2)*z};
r.style.cssText+=";--first-place:translate("+at(${INSET.left},f.offsetLeft,w,b)+"px,"+at(${INSET.top},f.offsetTop,h,c)+"px) scale("+z+");--first-label:"+Math.min(Math.max(.75/z,1),3).toFixed(2)+";--first-zoomed:"+(1/z).toFixed(3);
})()}catch(e){}`;

/** The canvas has drawn everything and is in place. */
export function dropFirstFrame() {
  const root = document.documentElement;
  delete root.dataset.first;
  for (const name of ["width", "place", "label", "zoomed"]) root.style.removeProperty(`--first-${name}`);
}
