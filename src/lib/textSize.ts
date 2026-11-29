/** Runs before paint so a saved text size never flashes at the default size. */
export const SIZE_SCRIPT = `try{var s=localStorage.getItem('kcany-text');var d=document.documentElement;if(s==='lg'||s==='xl'){d.dataset.text=s;d.style.fontSize=s==='lg'?'112.5%':'125%'}}catch(e){}`
