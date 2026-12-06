import { INTRO_STORAGE_KEY } from './intro.ts';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

export function resolveTheme(stored: string | null): Theme {
  return stored === 'dark' ? 'dark' : 'light';
}

// Skrip inline ES5 yang jalan sebelum paint. Menandai html (tema, js, motion).
// Fallback: bila bundle gagal (dataset.hydrated tak pernah diset), tanda js/motion dicabut.
export const themeInitScript = `(function(){
var root=document.documentElement,t=null;
try{t=localStorage.getItem('${THEME_STORAGE_KEY}');}catch(e){}
root.dataset.theme=t==='dark'?'dark':'light';
root.dataset.js='';
var reduce=false;
try{reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
if(!reduce){root.dataset.motion='';}
try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')!==null){root.dataset.introDone='';}}catch(e){}
addEventListener('load',function(){
setTimeout(function(){
if(!('hydrated' in root.dataset)){delete root.dataset.js;delete root.dataset.motion;}
},1500);
});
})();`;
