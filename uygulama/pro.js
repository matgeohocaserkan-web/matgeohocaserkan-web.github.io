/* Dinç Adımlar Ajandası: profil (kişiselleştirme) ve Pro sürüm (Google Play Faturalandırma). */
(function(){
'use strict';
var LK='dap-v1',PK=LK+'-profil',CK=LK+'-pro';
var PLAY='https://play.google.com/billing';
var PAKET='com.dincadimlar.ajanda';
var URUNLER=[{id:'pro_yillik',ad:'Yıllık Pro',alt:'Her yıl yenilenir, istediğin zaman iptal edebilirsin.'},{id:'pro_omur_boyu',ad:'Ömür boyu Pro',alt:'Tek ödeme, süresiz kullanım.'}];
var PRO_SEKME={dns:'Danışmanlık',snc:'Sonuç belgeleri',gel:'Gelişim raporu'};
var UCRETSIZ_OGR=3,GECERLILIK=35*864e5;
var $=function(i){return document.getElementById(i)};
var oku=function(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
var yaz=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var durum=oku(CK,{pro:false,t:0,urun:''}),servis=null,fiyat={},bekle=null;
function aktif(){return !!durum.pro&&Date.now()-(durum.t||0)<GECERLILIK}
function kaydet(pro,urun){durum={pro:!!pro,t:Date.now(),urun:urun||''};yaz(CK,durum);isaretle()}

/* ---------- Google Play (yalnızca Play'den kurulan uygulamada çalışır) ---------- */
function servisAl(){if(bekle)return bekle;bekle=(async function(){
  if(!('getDigitalGoodsService' in window))return null;
  try{servis=await window.getDigitalGoodsService(PLAY)}catch(e){servis=null}
  if(!servis)return null;
  try{var d=await servis.getDetails(URUNLER.map(function(u){return u.id}));d.forEach(function(x){try{fiyat[x.itemId]=new Intl.NumberFormat('tr-TR',{style:'currency',currency:x.price.currency}).format(+x.price.value)}catch(e){fiyat[x.itemId]=x.price.value+' '+x.price.currency}})}catch(e){}
  await alimlariYukle();return servis})();return bekle}
async function alimlariYukle(){if(!servis)return false;
  try{var ls=await servis.listPurchases();var b=ls.find(function(p){return URUNLER.some(function(u){return u.id===p.itemId})});kaydet(!!b,b?b.itemId:'');return !!b}catch(e){return aktif()}}
async function satinAl(id){var m=$('proMsg');m.textContent='';
  var s=await servisAl();if(!s){m.textContent='Satın alma yalnızca Google Play\'den kurulan uygulamada yapılabilir.';return}
  try{var r=new PaymentRequest([{supportedMethods:PLAY,data:{sku:id}}],{total:{label:'Toplam',amount:{currency:'TRY',value:'0'}}});
    var c=await r.show();await c.complete('success');m.textContent='Satın alma doğrulanıyor…';
    var ok=await alimlariYukle();
    if(ok){$('dPro').close();bildir('Dinç Adımlar Pro etkinleştirildi. Teşekkürler!')}else m.textContent='Satın alma tamamlanmadı. Bir sorun varsa "Satın alımlarımı geri yükle" düğmesini deneyin.'}
  catch(e){if(e&&e.name==='AbortError')m.textContent='';else m.textContent='Satın alma başlatılamadı. İnternet bağlantınızı kontrol edip yeniden deneyin.'}}

/* ---------- arayüz ---------- */
function bildir(t){if(typeof window.toast==='function')window.toast(t);else alert(t)}
var css=document.createElement('style');css.textContent=
'.prob{background:linear-gradient(180deg,#ffd451,#f2b705)!important;color:#1d1a14!important;border-color:#c99512!important;font-weight:600}'+
'.prob.on{background:transparent!important;color:var(--ink)!important;border-color:var(--line)!important;font-weight:500}'+
'.mk .prk{font-size:11px;font-weight:700;letter-spacing:.02em;background:#f2b705;color:#1d1a14;border-radius:99px;padding:1px 8px;margin-top:2px}'+
'#dPro{width:min(560px,calc(100vw - 24px))}#dPro h2{margin:0;font-size:24px}#dPro .why{margin:0;color:var(--acc);font-weight:600}'+
'#dPro ul{margin:0;padding-left:20px;display:grid;gap:4px}#dPro .pl{display:grid;gap:10px}'+
'#dPro .pl button{display:grid;gap:2px;text-align:left;padding:12px 14px;min-height:60px;border:1.5px solid var(--ink);border-radius:8px;background:var(--pan)}'+
'#dPro .pl button b{font-size:17px}#dPro .pl button span{font-size:14px;color:var(--mut)}#dPro .pl button.on{border-color:#c99512;background:light-dark(#fff8df,#2c2513)}'+
'#dPro .nt{font-size:13px;color:var(--mut);margin:0}#proMsg{font-size:14px;margin:0;color:var(--acc)}'+
'#dProfil{width:min(520px,calc(100vw - 24px))}#dProfil h2{margin:0}#dProfil .lg{display:flex;gap:12px;align-items:center}'+
'#dProfil .lg img{width:64px;height:64px;object-fit:contain;border:1px solid var(--line);border-radius:8px;background:#fff}';
document.head.append(css);

var dPro=document.createElement('dialog');dPro.id='dPro';dPro.setAttribute('aria-labelledby','proH');
dPro.innerHTML='<form method="dialog"><h2 id="proH">Dinç Adımlar Pro</h2><p class="why" id="proWhy"></p>'+
'<p style="margin:0">Pro sürümle ajandanın tamamını kullanırsın:</p><ul><li>Sınırsız öğrenci (ücretsiz sürümde 3)</li><li>Danışmanlık: hedefler, görüşme notları, deneme eğilimi</li><li>Sonuç belgeleri: deneme ve karne PDF\'leri, uygulama içi görüntüleyici</li><li>Grafikli gelişim raporu ve PDF olarak indirme</li></ul>'+
'<div class="pl" id="proPl"></div><p id="proMsg" role="status"></p>'+
'<p class="nt">Ödeme Google Play üzerinden alınır. Abonelik, Google Play → Ödemeler ve abonelikler bölümünden istediğin zaman iptal edilebilir. Verilerin yalnızca kendi cihazında saklanır.</p>'+
'<div class="acts"><button type="button" class="g" id="proGeri">Satın alımlarımı geri yükle</button><button type="button" id="proX">Kapat</button></div></form>';
document.body.append(dPro);
$('proX').onclick=function(){dPro.close()};
$('proGeri').onclick=async function(){$('proMsg').textContent='Kontrol ediliyor…';var s=await servisAl();if(!s){$('proMsg').textContent='Satın alımlar yalnızca Google Play\'den kurulan uygulamada geri yüklenebilir.';return}
  var ok=await alimlariYukle();$('proMsg').textContent=ok?'Pro sürüm geri yüklendi.':'Bu Google hesabında Pro satın alımı bulunamadı.';if(ok)setTimeout(function(){dPro.close()},1200)};
async function satis(neden){$('proWhy').textContent=neden||'';$('proMsg').textContent='';var pl=$('proPl');
  if(aktif()){pl.innerHTML='<p style="margin:0">Pro sürüm etkin'+(durum.urun==='pro_yillik'?' (yıllık abonelik)':durum.urun?' (ömür boyu)':'')+'. Teşekkürler!</p>'}
  else{pl.innerHTML='<p style="margin:0;color:var(--mut)">Fiyatlar yükleniyor…</p>'}
  if(!dPro.open)dPro.showModal();
  if(aktif())return;
  var s=await servisAl();
  if(!s){pl.innerHTML='<p style="margin:0">Pro sürüm, Google Play\'deki <b>Dinç Adımlar Ajandası</b> uygulamasından alınır.</p><a class="btn p" href="https://play.google.com/store/apps/details?id='+PAKET+'" target="_blank" rel="noopener">Google Play\'de aç</a>';return}
  pl.innerHTML='';URUNLER.forEach(function(u){var b=document.createElement('button');b.type='button';b.className=u.id==='pro_yillik'?'on':'';
    var x=document.createElement('b');x.textContent=u.ad+(fiyat[u.id]?' · '+fiyat[u.id]:'');var y=document.createElement('span');y.textContent=u.alt;b.append(x,y);b.onclick=function(){satinAl(u.id)};pl.append(b)})}

/* ---------- profil (ilk açılışta ve Profil düğmesiyle) ---------- */
var dPf=document.createElement('dialog');dPf.id='dProfil';dPf.setAttribute('aria-labelledby','pfH');
dPf.innerHTML='<form id="pfF"><h2 id="pfH">Ajandanı kişiselleştir</h2><p style="margin:0;color:var(--mut)">Bu bilgiler ajandanın başlığında, veli mesajlarında ve PDF raporlarda görünür. Yalnızca bu cihazda saklanır.</p>'+
'<label>Adın ya da kurumunun adı<input class="f" id="pfAd" required maxlength="60" autocomplete="name" placeholder="ör. Ayşe Yılmaz Matematik"></label>'+
'<label>Branşın<input class="f" id="pfBr" maxlength="40" placeholder="ör. Matematik"></label>'+
'<label>Rapor altı satırı (isteğe bağlı)<input class="f" id="pfSl" maxlength="80" placeholder="ör. Birlikte başaracağız"></label>'+
'<div class="lg"><img id="pfImg" alt="Logo önizleme" hidden><label style="flex:1">Logo (isteğe bağlı)<input class="f" type="file" id="pfLg" accept="image/png,image/jpeg,image/webp"></label><button type="button" class="g" id="pfLgX" hidden>Logoyu kaldır</button></div>'+
'<div class="acts"><span></span><div class="row"><button type="button" id="pfX">Sonra</button><button class="p">Kaydet</button></div></div></form>';
document.body.append(dPf);
var logoVeri=null;
function profilAc(){var P=oku(PK,{});$('pfAd').value=P.ad||'';$('pfBr').value=P.brans||'';$('pfSl').value=P.slogan||'';logoVeri=P.logo||null;$('pfLg').value='';
  $('pfImg').hidden=!logoVeri;if(logoVeri)$('pfImg').src=logoVeri;$('pfLgX').hidden=!logoVeri;if(!dPf.open)dPf.showModal();$('pfAd').focus()}
$('pfX').onclick=function(){dPf.close()};
$('pfLgX').onclick=function(){logoVeri=null;$('pfImg').hidden=true;$('pfLgX').hidden=true;$('pfLg').value=''};
$('pfLg').onchange=function(){var f=$('pfLg').files[0];if(!f)return;var im=new Image(),u=URL.createObjectURL(f);
  im.onload=function(){var k=Math.min(1,256/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    logoVeri=c.toDataURL('image/png');$('pfImg').src=logoVeri;$('pfImg').hidden=false;$('pfLgX').hidden=false;URL.revokeObjectURL(u)};im.onerror=function(){URL.revokeObjectURL(u);bildir('Bu görsel açılamadı.')};im.src=u};
$('pfF').onsubmit=function(e){e.preventDefault();var ad=$('pfAd').value.trim();if(!ad)return;
  yaz(PK,{ad:ad,brans:$('pfBr').value.trim(),slogan:$('pfSl').value.trim(),logo:logoVeri||''});
  try{var pr=JSON.parse(localStorage.getItem(LK+'-prof')||'{}');if(!pr.sig){pr.sig=ad;localStorage.setItem(LK+'-prof',JSON.stringify(pr))}}catch(e){}
  dPf.close();location.reload()};

/* ---------- başlık, menü ve düğmeler ---------- */
function isaretle(){var b=$('proB');if(b){b.textContent=aktif()?'Pro ✓':'Pro\'ya geç';b.classList.toggle('on',aktif())}
  document.querySelectorAll('#mn .mk[data-mgo]').forEach(function(t){var k=t.dataset.mgo,v=t.querySelector('.prk');if(PRO_SEKME[k]&&!aktif()){if(!v){v=document.createElement('span');v.className='prk';v.textContent='PRO';t.append(v)}}else if(v)v.remove()})}
function kur(){var P=oku(PK,{});var row=document.querySelector('header .row');
  if(row&&!$('proB')){var pb=document.createElement('button');pb.id='proB';pb.className='prob';pb.onclick=function(){satis('')};
    var pf=document.createElement('button');pf.id='pfB';pf.textContent='Profil';pf.onclick=profilAc;row.prepend(pb,pf)}
  if(P.ad&&$('mnB'))$('mnB').textContent=P.ad+(P.brans?' · '+P.brans:'');
  if(P.logo&&$('bLogo')){$('bLogo').src=P.logo;$('bLogo').hidden=false}
  var mn=$('mn');if(mn)new MutationObserver(isaretle).observe(mn,{childList:true});
  isaretle();servisAl().then(isaretle);
  if(!P.ad){var ac=function(){setTimeout(profilAc,300)};if(window.__girisSonra)window.__girisSonra(ac);else ac()}}

window.PRO={
  aktif:aktif,satis:satis,profil:profilAc,
  kilit:function(v){if(!PRO_SEKME[v]||aktif())return false;satis(PRO_SEKME[v]+' Pro sürümde.');return true},
  ogrIzin:function(n){if(aktif()||n<UCRETSIZ_OGR)return true;try{$('dS').close()}catch(e){}satis('Ücretsiz sürümde en fazla '+UCRETSIZ_OGR+' öğrenci eklenebilir.');return false},
  izin:function(k){if(aktif())return true;satis(k==='pdf'?'Gelişim raporunu PDF olarak indirmek Pro sürümde.':'Bu özellik Pro sürümde.');return false}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kur);else kur();
})();
