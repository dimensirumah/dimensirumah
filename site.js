// Tombol WhatsApp melayang + pelacakan klik (aktif setelah GA4 dipasang)
document.body.insertAdjacentHTML('beforeend','<a class="wa-float" href="https://wa.me/6287737447313" target="_blank" rel="noopener">WhatsApp</a>');
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||!window.gtag)return;
const n=a.href.includes('wa.me')?'klik_whatsapp':a.href.includes('detail.html')?'klik_detail_properti':a.href.startsWith('tel:')?'klik_telepon':null;
if(n)gtag('event',n,{link_url:a.href,halaman:location.pathname})});
