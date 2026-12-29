(function(){
  'use strict';
  const raw=window.BROBSON_WEB_APP_URL||'';
  const url=/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(raw)?raw:'';
  let promise;
  function get(){
    if(!url)return Promise.reject(new Error('Website connection not configured.'));
    if(promise)return promise;
    promise=new Promise((resolve,reject)=>{
      const cb='brobsonPublic_'+Math.random().toString(36).slice(2);
      const script=document.createElement('script');
      let done=false;const finish=(fn,result)=>{if(done)return;done=true;clearTimeout(timer);script.remove();delete window[cb];fn(result);};
      const timer=setTimeout(()=>finish(reject,new Error('Website connection timed out.')),15000);
      window[cb]=payload=>payload&&payload.ok===true?finish(resolve,payload):finish(reject,new Error('Published website data unavailable.'));
      script.onerror=()=>finish(reject,new Error('Website connection unavailable.'));
      script.src=url+'?action=public&callback='+encodeURIComponent(cb)+'&_='+Date.now();
      document.head.append(script);
    }).catch(err=>{promise=null;throw err});
    return promise;
  }
  function track(metric){
    if(!url||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
    fetch(url,{method:'POST',mode:'no-cors',body:new URLSearchParams({action:'analytics',metric}),keepalive:true}).catch(()=>{});
  }
  window.SiteAPI={get,track,submitUrl:()=>url};
}());
