// Navbar scroll
const nb = document.getElementById('navbar');
function onScroll(){nb.classList.toggle('scrolled', window.scrollY > 10);}
onScroll(); window.addEventListener('scroll', onScroll);

// Hamburger
const hb = document.getElementById('hamburger');
const mm = document.getElementById('mobile-menu');
if(hb && mm){
  hb.addEventListener('click', () => mm.classList.toggle('open'));
  mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mm.classList.remove('open')));
}

// Reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('is-visible'); io.unobserve(e.target);} });
}, {threshold: 0.1});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Active nav
const cp = window.location.pathname.replace(/\/$/,'') || '/';
const fn = cp.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
  const h = a.getAttribute('href');
  if(h === fn || (fn === 'index.html' && h === 'index.html')) a.classList.add('active');
});

// Randevu form
const form = document.getElementById('randevu-form');
if(form){
  document.getElementById('r-date').min = new Date().toISOString().split('T')[0];
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('r-name').value.trim();
    const svc  = document.getElementById('r-service').value.trim();
    const date = document.getElementById('r-date').value;
    const time = document.getElementById('r-time').value;
    const err  = document.getElementById('r-error');
    if(name.length < 2){err.textContent='Adınızı girin'; err.style.display='block'; return;}
    if(svc.length < 2){err.textContent='İşlemi yazın'; err.style.display='block'; return;}
    if(!date){err.textContent='Tarih seçin'; err.style.display='block'; return;}
    if(!time){err.textContent='Saat seçin'; err.style.display='block'; return;}
    err.style.display='none';
    const fd = new Date(date).toLocaleDateString('tr-TR',{day:'2-digit',month:'long',year:'numeric'});
    const msg = `Merhaba, ben ${name}. ${svc} yaptırmak istiyorum. ${fd} tarihinde saat ${time} için randevu almak istiyorum.`;
    window.open('https://wa.me/905301541670?text='+encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  });
}
