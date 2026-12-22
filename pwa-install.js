'use strict';
let pendingInstall;
const installControls=[...document.querySelectorAll('[data-install-app]')];
const standalone=matchMedia('(display-mode: standalone)');
const refreshInstallControls=()=>{
 const installed=standalone.matches||navigator.standalone===true;
 document.body.classList.toggle('standalone-board',installed);
 const nested=new URLSearchParams(location.hash.slice(1)).has('chat');
 for(const control of installControls)control.hidden=installed||nested||!window.isSecureContext;
};
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();pendingInstall=event;refreshInstallControls();
});
window.addEventListener('appinstalled',()=>{pendingInstall=null;for(const control of installControls)control.hidden=true;});
standalone.addEventListener('change',refreshInstallControls);
for(const control of installControls)control.addEventListener('click',async()=>{
 if(pendingInstall){
  const prompt=pendingInstall;pendingInstall=null;
  try{await prompt.prompt();return;}catch{}
 }
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 document.getElementById('pwaInstallInstructions').textContent=apple
  ?'Safari에서 공유 버튼을 누른 뒤 ‘홈 화면에 추가’를 선택하세요.'
  :'브라우저 메뉴에서 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요.';
 document.getElementById('pwaInstallHelp').showModal();
});
refreshInstallControls();
if(window.isSecureContext&&'serviceWorker' in navigator){
 navigator.serviceWorker.register('./service-worker.js').catch(error=>console.warn('앱 설치 초기화 실패',error));
}
