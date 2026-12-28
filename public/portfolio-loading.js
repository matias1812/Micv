(() => {
 const root=document.documentElement;
 let timer=0,safety=0;
 function hide(){clearTimeout(timer);clearTimeout(safety);delete root.dataset.portfolioLoading;}
 function show(){root.dataset.portfolioLoading='true';clearTimeout(safety);safety=setTimeout(hide,2500);}
 if(document.readyState==='complete')hide();else window.addEventListener('load',hide,{once:true});
 // Let the real navigation happen normally. Never interrupt downloads, external links or hash navigation.
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target instanceof Element?e.target.closest('a[href]'):null;
  if(!a||a.hasAttribute('download')||a.target&&a.target!=='_self')return;
  const next=new URL(a.href,location.href);
  if(next.origin!==location.origin||next.pathname===location.pathname&&next.search===location.search)return;
  timer=setTimeout(show,150);
 });
 // Restore a usable document on back/forward cache or navigation cancellation.
 window.addEventListener('pageshow',hide);
 window.addEventListener('pagehide',hide);
 window.addEventListener('focus',()=>{if(document.readyState==='complete'&&document.visibilityState==='visible'&&!timer)hide()});
})();
