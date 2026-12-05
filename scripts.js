


// ===== Sticky nav state =====
const nav = document.getElementById('nav');
window.addEventListener('scroll',()=>{ nav.classList.toggle('scrolled', window.scrollY > 40); });

// ===== Mobile menu =====
const navToggle = document.getElementById('navToggle');
const mobilePanel = document.getElementById('mobilePanel');
navToggle.addEventListener('click',()=>{ const o=mobilePanel.classList.toggle('open'); navToggle.setAttribute('aria-expanded', o); });
mobilePanel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ mobilePanel.classList.remove('open'); navToggle.setAttribute('aria-expanded','false'); }));

// ===== Scroll reveal =====
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// ===== Booking flow =====
const panels = document.querySelectorAll('.form-panel');
const steps = document.querySelectorAll('.step-track .step');
let current = 1;
function goStep(n){
  panels.forEach(p=>p.classList.toggle('active', +p.dataset.panel===n));
  steps.forEach(s=>{
    const sn=+s.dataset.step;
    s.classList.toggle('active', sn===n);
    s.classList.toggle('done', sn<n);
  });
  current = n;
}
document.querySelectorAll('.next-step').forEach(b=>b.addEventListener('click',()=>{ if(current<4) goStep(current+1); updateSummary(); }));
document.querySelectorAll('.prev-step').forEach(b=>b.addEventListener('click',()=>{ if(current>1) goStep(current-1); }));

// Choice selection (per-panel single-select)
panels.forEach(panel=>{
  panel.querySelectorAll('.choice').forEach(c=>{
    c.addEventListener('click',()=>{
      panel.querySelectorAll('.choice').forEach(o=>o.classList.remove('sel'));
      c.classList.add('sel');
    });
  });
});
document.querySelectorAll('.time-slot').forEach(t=>{
  t.addEventListener('click',()=>{
    document.querySelectorAll('.time-slot').forEach(o=>o.classList.remove('sel'));
    t.classList.add('sel');
  });
});

// Some services are offered by one barber only (data-only-barber)
function limitBarbers(){
  const only = document.querySelector('[data-panel="1"] .choice.sel')?.dataset.onlyBarber;
  document.querySelectorAll('[data-panel="2"] .choice').forEach(c=>{
    const name = c.querySelector('b').textContent;
    c.classList.toggle('off', !!only && name !== only);
    if(only && name === only) c.click();
  });
}
document.querySelectorAll('[data-panel="1"] .choice').forEach(c=>c.addEventListener('click', limitBarbers));

function updateSummary(){
  const service = document.querySelector('[data-panel="1"] .choice.sel');
  const barber = document.querySelector('[data-panel="2"] .choice.sel');
  const time = document.querySelector('.time-slot.sel');
  if(service) document.getElementById('sumService').textContent = service.querySelector('b').textContent + ' — ' + service.querySelector('span').textContent;
  if(barber) document.getElementById('sumBarber').textContent = barber.querySelector('b').textContent;
  const date = document.getElementById('bookingDate').value;
  if(time) document.getElementById('sumTime').textContent = (date ? date.split('-').reverse().join('. ') + ' · ' : '') + time.textContent;
}

const bookingDate = document.getElementById('bookingDate');
bookingDate.min = new Date().toISOString().split('T')[0];
bookingDate.addEventListener('change', updateSummary);

document.getElementById('confirmBtn').addEventListener('click', ()=>{
  const btn = document.getElementById('confirmBtn');
  btn.textContent = translations[currentLang]['btn.confirmed'];
  btn.style.background = '#e8cd8a';
});

// ===== CZ / EN language switcher =====
const translations = {
  cs: {
    'doc.title':'Golden Lion Barbershop — Klasické střihy, pravý styl',
    'nav.services':'Služby','nav.pricelist':'Ceník','nav.barbers':'Holiči','nav.gallery':'Galerie','nav.about':'O nás','nav.contact':'Kontakt','nav.cta':'Rezervovat',
    'nav.toggle.aria':'Otevřít menu',
    'hero.eyebrow':'Založeno v Praze — Klasické střihy, pravý styl',
    'hero.title2':'Precizní střihy.<br><em>Královský</em> styl.',
    'hero.sub':'Atmosféra soukromého klubu pro moderního gentlemana — holení horkým ručníkem, ostré přechody a řemeslná práce, na kterou si dáváme čas.',
    'hero.book':'Rezervovat termín','hero.viewservices':'Zobrazit služby','hero.scroll':'Posunout',
    'strip.name':'<b>Golden Lion</b> Holičství','strip.cuts':'Klasické střihy','strip.style':'Pravý styl','strip.city':'Praha',
    'services.heading':'CENÍK',
    'svc.haircut':'Pánský střih','svc.haircut_beard':'Střih + vousy','svc.beard_trim':'Úprava vousů','svc.machine_cut':'Střih strojkem','svc.kids':'Dětský střih','svc.grey':'Střih + kamufláž šedin','svc.scissor':'Střih nůžkami','svc.perm':'Bio trvalá','svc.experience':'👑 Golden Lion Experience','price.from2000':'od 2 000 Kč','price.1500':'1 500 Kč',
    'price.from550':'od 550 Kč','price.from750':'od 750 Kč','price.from350':'od 350 Kč','price.from400':'od 400 Kč','price.from450':'od 450 Kč','price.from950':'od 950 Kč','price.from650':'od 650 Kč',
    'booking.pricenote':'Konečná cena závisí na zvoleném holiči (Junior/Senior Barber) — viz ceník výše.',
    'experience.item1':'Pánský střih','experience.item2':'Úprava vousů','experience.item3':'Horký ručník','experience.item4':'Pleťová maska','experience.item5':'Depilace nosu a uší voskem','experience.item6':'Péče o vousy','experience.item7':'Prémiový styling vlasů','experience.item8':'Závěrečná aplikace kolínské',
    'experience.desc':'Kompletní prémiový grooming zážitek Golden Lion.',
    'additional.heading':'Doplňková služba',
    'barbers.eyebrow':'Naši mistři','barbers.heading':'Mistři holiči','barbers.desc':'Každý holič prošel roky tréninku podle staré školy, než poprvé usedl k platícímu klientovi.',
    'barber1.spec':'Mistr holička · Přechody a střihy','barber1.spec.short':'Přechody a střihy',
    'barber1.desc':'Precizní, trpělivá a proslulá přechody, které drží tvar celé týdny. Jistá ruka u každé židle.','barber1.link':'Rezervovat u Olgy',
    'barber2.spec':'Mistr holička · Vousy a styling','barber2.spec.short':'Vousy a styling',
    'barber2.desc':'Vyškolená v tradičním holení horkým ručníkem a tvarování vousů. Ke každému sezení přistupuje klidně a s důrazem na detail.','barber2.link':'Rezervovat u Mariany',
    'gallery.eyebrow':'Uvnitř salonu','gallery.heading':'Galerie','gallery.desc':'Pohled na detaily naší práce.',
    'gallery.tag1':'Golden Lion','gallery.tag2':'Stylingové produkty','gallery.tag3':'Atmosféra',
    'about.eyebrow':'Náš příběh',
    'about.lead':'„Nechtěli jsme otevřít salon. Chtěli jsme otevřít místnost, ve které muži skutečně chtějí sedět."',
    'about.p1':'Golden Lion začal s jednou židlí a nevrlou břitvou ve sklepě na Vinohradech. Žádná rezervační appka, žádný playlist popových hitů — jen řemeslo, opakované den co den, dokud se z něj nestal standard.',
    'about.p2':'Dnes má salon dvě židle a jedno pravidlo, které se nezměnilo: od židle neodejde nic, co by si holička sama nechtěla nechat. To je celá filozofie. Všechno ostatní je jen detail — dobrá káva, kožená křesla a dost ticha na to, abyste si opravdu odpočinuli.',
    'about.stat1':'Let praxe','about.stat2':'Mistrů holičů','about.stat3':'Průměrné hodnocení',
    'booking.eyebrow':'Zarezervujte si židli','booking.heading':'Rezervace termínu','booking.desc':'Vyberte si službu, holičku a čas, který vám vyhovuje. Židli vám podržíme.',
    'booking.info1.title':'Termíny týž den','booking.info1.sub':'Často dostupné Út–So',
    'booking.info2.sub':'Zavolejte pro potvrzení téhož dne',
    'booking.info3.sub':'Praha 5 – Smíchov',
    'step.service':'Služba','step.barber':'Holič','step.datetime':'Datum a čas','step.confirm':'Potvrzení',
    'btn.continue':'Pokračovat','btn.back':'Zpět','btn.confirm':'Potvrdit rezervaci','btn.confirmed':'Rezervováno ✓',
    'form.fullname':'Celé jméno','form.phone':'Telefonní číslo',
    'confirm.service':'Služba','confirm.barber':'Holič','confirm.time':'Čas',
    'contact.eyebrow':'Najdete nás','contact.heading':'Navštivte nás','contact.book':'Rezervovat ↗',
    'days.mon':'Pondělí','days.tuefri':'Úterý – Pátek','days.sat':'Sobota','days.sun':'Neděle','hours.closed':'Zavřeno',
    'hours.tuefri':'Út–Pá 10–20','hours.sat':'So 9–18','hours.sun':'Ne 11–16','hours.mon':'Po zavřeno',
    'footer.desc':'Klasické střihy, pravý styl — holičství s atmosférou soukromého klubu v srdci Prahy.',
    'footer.explore':'Prozkoumat','footer.hours':'Otevírací doba','footer.contact':'Kontakt',
    'footer.rights':'© 2026 Golden Lion Barbershop. Všechna práva vyhrazena.'
  },
  en: {
    'doc.title':'Golden Lion Barbershop — Classic Cuts, Real Style',
    'nav.services':'Services','nav.pricelist':'Prices','nav.barbers':'Barbers','nav.gallery':'Gallery','nav.about':'About','nav.contact':'Contact','nav.cta':'Book Now',
    'nav.toggle.aria':'Open menu',
    'hero.eyebrow':'Founded in Prague — Classic Cuts, Real Style',
    'hero.title2':'Precise cuts.<br><em>Royal</em> style.',
    'hero.sub':'A private-club atmosphere for the modern gentleman — hot towel shaves, sharp fades, and craftsmanship we take our time with.',
    'hero.book':'Book an Appointment','hero.viewservices':'View Services','hero.scroll':'Scroll',
    'strip.name':'<b>Golden Lion</b> Barbershop','strip.cuts':'Classic Cuts','strip.style':'Real Style','strip.city':'Prague',
    'services.heading':'PRICE LIST',
    'svc.haircut':'Men’s Haircut','svc.haircut_beard':'Haircut + Beard','svc.beard_trim':'Beard Trim & Shape','svc.machine_cut':'Machine Cut','svc.kids':'Kids Haircut','svc.grey':'Haircut + Grey Camouflage','svc.scissor':'Scissor Haircut','svc.perm':'Bio Perm','svc.experience':'👑 Golden Lion Experience','price.from2000':'from 2 000 Kč','price.1500':'1 500 Kč',
    'price.from550':'from 550 Kč','price.from750':'from 750 Kč','price.from350':'from 350 Kč','price.from400':'from 400 Kč','price.from450':'from 450 Kč','price.from950':'from 950 Kč','price.from650':'from 650 Kč',
    'booking.pricenote':'Final price depends on the barber tier selected (Junior/Senior Barber) — see the price list above.',
    'experience.item1':'Men’s Haircut','experience.item2':'Beard Trim & Shape','experience.item3':'Hot Towel','experience.item4':'Face Mask','experience.item5':'Nose & Ear Wax','experience.item6':'Beard Care','experience.item7':'Premium Hair Styling','experience.item8':'Cologne Finish',
    'experience.desc':'The complete Golden Lion grooming experience.',
    'additional.heading':'Additional Service',
    'barbers.eyebrow':'Our Masters','barbers.heading':'Master Barbers','barbers.desc':'Every barber trained for years under the old-school method before ever sitting a paying client in the chair.',
    'barber1.spec':'Master Barber · Fades & Haircuts','barber1.spec.short':'Fades & Haircuts',
    'barber1.desc':'Precise, patient, and known for fades that hold their shape for weeks. A steady hand in every chair.','barber1.link':'Book with Olga',
    'barber2.spec':'Master Barber · Beards & Styling','barber2.spec.short':'Beards & Styling',
    'barber2.desc':'Trained in traditional hot-towel shaves and beard shaping. She brings a calm, detail-focused approach to every session.','barber2.link':'Book with Mariana',
    'gallery.eyebrow':'Inside the Shop','gallery.heading':'Gallery','gallery.desc':'A look at the details of our work.',
    'gallery.tag1':'Golden Lion','gallery.tag2':'Styling products','gallery.tag3':'Atmosphere',
    'about.eyebrow':'Our Story',
    'about.lead':'“We didn’t want to open a barbershop. We wanted to open a room men actually want to sit in.”',
    'about.p1':'Golden Lion started with one chair and a stubborn razor in a basement in Vinohrady. No booking app, no pop-hits playlist — just craft, repeated day after day until it became the standard.',
    'about.p2':'Today the shop has two chairs and one rule that hasn’t changed: nothing leaves the chair that the barber herself wouldn’t be happy to wear. That’s the whole philosophy. Everything else is just detail — good coffee, leather chairs, and enough quiet to actually let you relax.',
    'about.stat1':'Years of experience','about.stat2':'Master barbers','about.stat3':'Average rating',
    'booking.eyebrow':'Reserve Your Chair','booking.heading':'Book an Appointment','booking.desc':'Choose your service, barber, and a time that works for you. We’ll hold your chair.',
    'booking.info1.title':'Same-Day Appointments','booking.info1.sub':'Often available Tue–Sat',
    'booking.info2.sub':'Call for same-day confirmation',
    'booking.info3.sub':'Prague 5 – Smíchov',
    'step.service':'Service','step.barber':'Barber','step.datetime':'Date & Time','step.confirm':'Confirmation',
    'btn.continue':'Continue','btn.back':'Back','btn.confirm':'Confirm Booking','btn.confirmed':'Booked ✓',
    'form.fullname':'Full Name','form.phone':'Phone Number',
    'confirm.service':'Service','confirm.barber':'Barber','confirm.time':'Time',
    'contact.eyebrow':'Find Us','contact.heading':'Visit Us','contact.book':'Book Now ↗',
    'days.mon':'Monday','days.tuefri':'Tuesday – Friday','days.sat':'Saturday','days.sun':'Sunday','hours.closed':'Closed',
    'hours.tuefri':'Tue–Fri 10–20','hours.sat':'Sat 9–18','hours.sun':'Sun 11–16','hours.mon':'Mon Closed',
    'footer.desc':'Classic cuts, real style — a barbershop with a private-club atmosphere in the heart of Prague.',
    'footer.explore':'Explore','footer.hours':'Opening Hours','footer.contact':'Contact',
    'footer.rights':'© 2026 Golden Lion Barbershop. All rights reserved.'
  }
};

let currentLang = 'cs';

function applyLanguage(lang){
  if(!translations[lang]) return;
  const dict = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{
    const key = el.getAttribute('data-i18n-html');
    if(dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if(dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
    const key = el.getAttribute('data-i18n-aria');
    if(dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });

  document.title = dict['doc.title'];
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('.lang-btn').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  currentLang = lang;
  updateSummary();
  try{ localStorage.setItem('gl_lang', lang); }catch(e){}
}

document.querySelectorAll('.lang-btn').forEach(btn=>{
  btn.addEventListener('click', ()=> applyLanguage(btn.dataset.lang));
});

// Restore saved language preference (defaults to Czech)
let savedLang = 'cs';
try{ savedLang = localStorage.getItem('gl_lang') || 'cs'; }catch(e){}
applyLanguage(savedLang);
