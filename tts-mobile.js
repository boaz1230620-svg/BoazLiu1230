/* 手機語音朗讀修正（所有用 speechSynthesis 朗讀的頁面共用）
   1. Android Chrome：cancel() 之後馬上 speak() 常常沒有聲音 → 稍等一下再念
   2. 朗讀物件被回收、引擎卡在暫停狀態、第一次沒有開始念 → 保留參照、resume()、自動重試一次
   3. iPhone：靜音模式下仍然播放（支援 navigator.audioSession 的 Safari）
   4. LINE 內建瀏覽器不能朗讀 → 自動改用手機預設瀏覽器開啟；其他 App 內建瀏覽器顯示提示
   5. 念不出來時告訴使用者怎麼安裝語音 */
(function(){
  var ua=navigator.userAgent||'';

  // LINE 內建瀏覽器：加上 openExternalBrowser=1，LINE 會改用外部瀏覽器開啟
  if(/\bLine\//i.test(ua)&&!/[?&]openExternalBrowser=1/.test(location.search)){
    try{var url=new URL(location.href);url.searchParams.set('openExternalBrowser','1');location.replace(url.toString());return;}catch(e){}
  }

  try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}

  function notice(msg,ms){
    var t=document.getElementById('toast');
    if(t){t.textContent=msg;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(function(){t.style.display='none';},ms||6000);return;}
    var b=document.createElement('div');b.textContent=msg;
    b.style.cssText='position:fixed;left:12px;right:12px;bottom:16px;z-index:9999;background:#333;color:#fff;padding:12px 14px;border-radius:10px;font-size:15px;line-height:1.5;text-align:center';
    document.body.appendChild(b);setTimeout(function(){b.remove();},ms||6000);
  }

  var inApp=/FBAN|FBAV|FB_IAB|Instagram|MicroMessenger|\bLine\/|; wv\)/i.test(ua);
  if(inApp||!('speechSynthesis' in window)){
    var hint=function(){notice(inApp?'你正在 App 內建瀏覽器中，可能聽不到發音。請點右上角選單，選「用瀏覽器開啟」（Chrome 或 Safari）。':'這個瀏覽器不支援語音朗讀，請改用 Chrome 或 Safari 開啟。',9000);};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hint);else hint();
  }
  if(!('speechSynthesis' in window))return;

  var ss=window.speechSynthesis;
  var rawSpeak=ss.speak.bind(ss),rawCancel=ss.cancel.bind(ss);
  var DELAY=180;          // cancel 之後等多久再念
  var live=[];            // 保留還沒念完的朗讀物件，避免被回收
  var queue=[],timer=null,lastBusyCancel=0,watch=null,retried=false,errShown=false;

  function forget(u){var i=live.indexOf(u);if(i>=0)live.splice(i,1);}

  function fixVoice(u){
    if(!u.voice)return;
    var vs=ss.getVoices();if(!vs.length)return;
    if(vs.indexOf(u.voice)>=0)return;
    var m=null;for(var i=0;i<vs.length;i++)if(vs[i].voiceURI===u.voice.voiceURI&&vs[i].name===u.voice.name){m=vs[i];break;}
    try{u.voice=m;}catch(e){}
  }

  function send(u){
    if(ss.paused)ss.resume();
    var idle=!ss.speaking&&!ss.pending;
    rawSpeak(u);
    // 引擎沒有開始念：重來一次
    if(idle&&!retried){
      clearTimeout(watch);
      watch=setTimeout(function(){
        if(u._started||live.indexOf(u)<0||ss.speaking)return;
        retried=true;
        var again=live.slice();rawCancel();
        setTimeout(function(){again.forEach(function(x){if(!x._started)rawSpeak(x);});},DELAY);
      },1500);
    }
  }

  function flush(){timer=null;var q=queue;queue=[];q.forEach(send);}

  ss.cancel=function(){
    if(ss.speaking||ss.pending)lastBusyCancel=Date.now();
    queue=[];if(timer){clearTimeout(timer);timer=null;}
    clearTimeout(watch);live=[];retried=false;
    rawCancel();
  };

  ss.speak=function(u){
    live.push(u);
    u.addEventListener('start',function(){u._started=true;clearTimeout(watch);});
    u.addEventListener('end',function(){forget(u);});
    u.addEventListener('error',function(e){
      forget(u);
      var err=e&&e.error;
      if(err==='interrupted'||err==='canceled'||errShown)return;
      errShown=true;setTimeout(function(){errShown=false;},8000);
      notice(/iPhone|iPad|iPod|Macintosh/.test(ua)
        ?'無法播放這個語言的發音。請到「設定 → 輔助使用 → 朗讀內容 → 聲音」下載這個語言的語音後再試。'
        :'無法播放這個語言的發音。請到手機「設定 → 文字轉語音輸出」安裝這個語言的語音資料（Google 語音服務），或改用 Chrome 開啟。',9000);
    });
    fixVoice(u);
    var wait=DELAY-(Date.now()-lastBusyCancel);
    if(queue.length||timer||wait>0){
      queue.push(u);
      if(!timer)timer=setTimeout(flush,Math.max(wait,0));
      return;
    }
    send(u);
  };

  // 從背景回來時，Android 有時會卡在暫停
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&ss.paused)ss.resume();});
})();
