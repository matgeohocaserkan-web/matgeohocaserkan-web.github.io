/* Dinç Adımlar Ajandası (ürün sürümü): marka bilgileri kullanıcının kendi profilinden gelir. */
(function(){
  var P={};try{P=JSON.parse(localStorage.getItem('dap-v1-profil')||'{}')||{}}catch(e){}
  window.MARKA={
    ad:P.ad||'',
    logo:P.logo||'',
    logoKoyu:'',
    raporaEkle:true,
    giris:{goster:true,logo:'marka/logo.png',baslik:'Dinç Adımlar Ajandası',slogan:'Özel ders ve danışmanlık ajandası',dugme:'Giriş',sifre:true,canliLogo:true,
      renk:'#1673d6',vurgu:'#f2b705',not:'',oturumdaBirKez:true,otomatikGecSaniye:0},
    reklam:{goster:false,raporMetni:P.slogan||''}
  };
})();
