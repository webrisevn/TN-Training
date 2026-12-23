/* Báo lỗi kết nối bằng lời dễ hiểu, dùng chung cho 5 trang.
   Nạp TRƯỚC supabase.createClient và truyền window.fetchCoBao vào global.fetch. */
(function(){
  var URL_KIEM='', KEY_KIEM='';
  function tiengAnh(){try{return typeof lang!=='undefined'&&lang==='en';}catch(e){return false;}}
  function loiNhan(){
    var en=tiengAnh();
    if(navigator.onLine===false)return en?'Your device is offline. Please check your network and try again.'
      :'Thiết bị đang mất mạng. Vui lòng kiểm tra kết nối Internet rồi thử lại.';
    return en?'Cannot reach the data server, it may be paused. This is not a password or answer error. Please try again in a few minutes.'
      :'Không kết nối được máy chủ dữ liệu, có thể hệ thống đang tạm dừng. Đây không phải lỗi mật khẩu hay bài làm. Vui lòng thử lại sau vài phút.';
  }
  function hien(chu,tot){
    var b=document.getElementById('bangKetNoi');
    if(!b){
      b=document.createElement('div');b.id='bangKetNoi';b.setAttribute('role','alert');
      b.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:99999;max-width:640px;margin:0 auto;padding:14px 16px;border-radius:12px;font:500 15px/1.5 system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.22);display:flex;gap:12px;align-items:center';
      var t=document.createElement('span');t.style.flex='1';
      var n=document.createElement('button');n.type='button';
      n.style.cssText='flex:none;min-height:44px;padding:0 16px;border:0;border-radius:8px;background:#0b2a63;color:#fff;font:600 15px system-ui,sans-serif;cursor:pointer';
      n.onclick=thuLai;b.appendChild(t);b.appendChild(n);document.body.appendChild(b);
    }
    b.style.background=tot?'#e7f6ec':'#fdecec';b.style.color=tot?'#0b5a30':'#8f1d1d';
    b.firstChild.textContent=chu;
    b.lastChild.style.display=tot?'none':'';b.lastChild.disabled=false;
    b.lastChild.textContent=tiengAnh()?'Try again':'Thử lại';
  }
  function an(){var b=document.getElementById('bangKetNoi');if(b)b.remove();}
  function kiem(){return fetch(URL_KIEM+'/auth/v1/health',{headers:{apikey:KEY_KIEM},cache:'no-store'});}
  function thuLai(){
    var b=document.getElementById('bangKetNoi');b.lastChild.disabled=true;
    kiem().then(function(){
      window.matKetNoi=false;
      /* Chỉ tải lại khi trang chưa mở xong, để không mất bài đang làm. */
      if(window.taiLaiKhiCoMang){location.reload();return;}
      hien(tiengAnh()?'Connected again. Please repeat your last action.':'Đã kết nối lại. Vui lòng bấm lại thao tác vừa rồi.',true);
      setTimeout(an,5000);
    }).catch(function(){hien(loiNhan());});
  }
  window.matKetNoi=false;
  window.loiKetNoi=loiNhan;
  window.fetchCoBao=function(dich,tuyChon){
    return fetch(dich,tuyChon).then(function(r){
      if(window.matKetNoi){window.matKetNoi=false;an();}
      return r;
    },function(e){
      if(e&&e.name==='AbortError')throw e;
      window.matKetNoi=true;var chu=loiNhan();hien(chu);
      var moi=new TypeError(chu);moi.name='Lỗi kết nối';throw moi;
    });
  };
  /* Kiểm ngay khi mở trang, để biết trước khi gõ mật khẩu. */
  window.kiemKetNoi=function(url,key){
    URL_KIEM=url;KEY_KIEM=key;
    kiem().catch(function(){window.matKetNoi=true;hien(loiNhan());});
  };
})();
