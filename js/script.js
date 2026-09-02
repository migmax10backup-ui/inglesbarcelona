// ===== DARK MODE - TOP PRIORITY (runs first) =====
(function(){
  function updateLabel(){
    var lbl=document.getElementById('toggleLabel');
    var isDark=document.body.classList.contains('dark-mode');
    if(lbl) lbl.textContent=isDark?'Light':'Dark';
  }
  function bindDark(){
    var dBtn=document.getElementById('darkModeBtn');
    if(!dBtn) return false;
    try{
      if(localStorage.getItem('barcelona-dark')==='true') document.body.classList.add('dark-mode');
    }catch(e){}
    updateLabel();
    dBtn.addEventListener('click',function(e){
      e.stopPropagation(); e.preventDefault();
      document.body.classList.toggle('dark-mode');
      try{ localStorage.setItem('barcelona-dark', document.body.classList.contains('dark-mode')); }catch(e){}
      updateLabel();
      dBtn.classList.remove('wiggle'); void dBtn.offsetWidth; dBtn.classList.add('wiggle');
      setTimeout(function(){dBtn.classList.remove('wiggle');},400);
    });
    window.toggleDarkMode=function(){
      document.body.classList.toggle('dark-mode');
      try{ localStorage.setItem('barcelona-dark', document.body.classList.contains('dark-mode')); }catch(e){}
      updateLabel();
    };
    return true;
  }
  if(!bindDark()){
    document.addEventListener('DOMContentLoaded', bindDark);
    window.addEventListener('load', bindDark);
  }
})();

// ===== GLOBAL ERROR HANDLER =====
window.addEventListener('error', function(e){
  console.error('Site error:', e.message, e.filename, e.lineno);
});

// ===== VIDEO =====
document.addEventListener('DOMContentLoaded', function(){
try{

['watchBtn','watchBtn2'].forEach(function(id){
  var b=document.getElementById(id);
  if(b) b.addEventListener('click',function(e){e.preventDefault();window.open('https://www.youtube.com/watch?v=FGRvP8eoPdw','_blank');});
});

// ===== DATES =====
var checkin=document.getElementById('checkin');
var checkout=document.getElementById('checkout');
var dateHint=document.getElementById('dateHint');
function initDates(){
  if(!checkin||!checkout) return;
  try{
    var today=new Date(); today.setDate(today.getDate()+1);
    var out=new Date(today); out.setDate(today.getDate()+4);
    var toISO=function(d){return d.toISOString().split('T')[0];};
    if(!checkin.value) checkin.value=toISO(today);
    if(!checkout.value) checkout.value=toISO(out);
    checkin.min=toISO(new Date());
    var ciMin=new Date(checkin.value);
    var coMin=new Date(ciMin); coMin.setDate(ciMin.getDate()+1);
    checkout.min=coMin.toISOString().split('T')[0];
    updateDateHint();
  }catch(e){ console.warn('initDates',e);}
}
function updateDateHint(){
  if(!dateHint||!checkin||!checkout) return;
  if(!checkin.value||!checkout.value) return;
  try{
    var ci=new Date(checkin.value), co=new Date(checkout.value);
    var nights=Math.round((co-ci)/86400000);
    if(isNaN(nights)||nights<1) nights=1;
    var lang=localStorage.getItem('barcelona-lang')||'en';
    var hints={en:nights+' night'+(nights!==1?'s':'')+' \u2022 Tap to change', pt:nights+' noite'+(nights!==1?'s':'')+' \u2022 Toque para alterar', es:nights+' noche'+(nights!==1?'s':'')+' \u2022 Toca para cambiar'};
    dateHint.textContent=hints[lang]||hints.en;
  }catch(e){}
}
initDates();
if(checkin) checkin.addEventListener('change',function(){
  try{
    var ci=new Date(checkin.value);
    var co=new Date(ci); co.setDate(ci.getDate()+4);
    if(!checkout.value || new Date(checkout.value) <= ci) checkout.value=co.toISOString().split('T')[0];
    var coMin=new Date(ci); coMin.setDate(ci.getDate()+1);
    checkout.min=coMin.toISOString().split('T')[0];
    updateDateHint();
  }catch(e){}
});
if(checkout) checkout.addEventListener('change',updateDateHint);

var searchWidget=document.getElementById('searchWidget');
if(searchWidget){
  searchWidget.addEventListener('submit',function(e){
    e.preventDefault();
    if(checkin&&checkout&& (!checkin.value||!checkout.value)){
      var lang=localStorage.getItem('barcelona-lang')||'en';
      var msgs={en:'Please select check-in and check-out dates',pt:'Selecione check-in e check-out',es:'Selecciona entrada y salida'};
      alert(msgs[lang]||msgs.en);
      return;
    }
    try{
      if(checkin&&checkout){
        localStorage.setItem('barcelona-checkin',checkin.value);
        localStorage.setItem('barcelona-checkout',checkout.value);
      }
    }catch(e){}
    openModal(e);
  });
}

// ===== DROPDOWNS =====
function setupDropdown(btnId, menuId){
  var btn=document.getElementById(btnId);
  var menu=document.getElementById(menuId);
  if(!btn||!menu) return;
  btn.addEventListener('click',function(e){
    e.stopPropagation();
    document.querySelectorAll('.dropdown-menu').forEach(function(m){if(m!==menu) m.classList.remove('active');});
    menu.classList.toggle('active');
  });
}
setupDropdown('langBtn','langMenu');
setupDropdown('currBtn','currMenu');
document.addEventListener('click',function(){document.querySelectorAll('.dropdown-menu').forEach(function(m){m.classList.remove('active');});});
// Hamburger
var hamburger=document.getElementById('hamburger');
var navLinks=document.getElementById('navLinks');
if(hamburger && navLinks){
  hamburger.addEventListener('click',function(e){
    e.stopPropagation();
    navLinks.classList.toggle('active');
    hamburger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
  });
  // Close when clicking a link
  navLinks.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){ navLinks.classList.remove('active'); hamburger.textContent='☰'; });
  });
  document.addEventListener('click',function(e){
    if(!navLinks.contains(e.target) && e.target!==hamburger) { navLinks.classList.remove('active'); hamburger.textContent='☰'; }
  });
}

// ===== TRANSLATIONS - FULL SITE =====
var translations={
  en:{
    navAbout:'About', navWhy:'Why Go', navExp:'Experience', navPkg:'Packages', navGallery:'Gallery',
    heroTitle:'Your Story<br>Starts in <em>Barcelona</em>',
    heroSub:"<strong>Catalonia's capital on the Mediterranean.</strong> 300 sunny days, 9 UNESCO sites, world-class food. The only city where Gaud\u00ed, beach & Gothic history are 10 minutes apart.",
    bookNow:'BOOK NOW \u2192', destLabel:'Destination', datesLabel:'Check-in \u2192 Check-out', travelersLabel:'Travelers', searchBtn:'Search Packages \u2192',
    heroTrust1:'\u2713 Free cancellation', heroTrust2:'\u2713 Best price guarantee', heroTrust3:'\u2713 Instant confirmation', heroTrust4:'\u2713 24/7 support',
    aboutEyebrow:'Spain \u2022 Catalonia \u2022 Barcelona', aboutTitle:'Not Just a City.<br><em>A Country Inside a Country.</em>', aboutSub:'Three identities in one destination. Understand Catalonia to love Barcelona.',
    whyEyebrow:'Why Barcelona?', whyTitle:'One City.<br><em>Six Reasons Zero Regrets.</em>', whySub:'Beach, culture, food and party \u2014 no choosing, no compromise.',
    expEyebrow:'Experience Deep', expTitle:'What Will You Do <em>First?</em>',
    cultureEyebrow:'Catalan Soul', cultureTitle:'Culture <em>Alive.</em>', cultureSub:"Language, towers, roses & football \u2014 Catalonia's heart beats loud.",
    foodEyebrow:'Eat Like a Catalan', foodTitle:'Menu You <em>Must Try.</em>', foodSub:'4 essentials \u2014 order these and locals will love you.',
    packagesEyebrow:'Spain Packages 2026', packagesTitle:'Choose Your <em>Spain.</em>', packagesSub:'Spain only: flight + hotel + local experiences. Free cancellation and instant confirmation.',
    galleryEyebrow:'Gallery', galleryTitle:'Barcelona in <em>Frames.</em>', gallerySub:'Tap any image \u2014 real traveler photos.',
    testimonialsEyebrow:'Verified Reviews', testimonialsTitle:'Travelers Love Us',
    practicalEyebrow:'Plan Your Trip', practicalTitle:'Good to Know <em>Before You Go.</em>',
    faqEyebrow:'FAQ', faqTitle:'Answers <em>Before You Ask.</em>',
    newsletterTitle:'Get <span>\u20AC100 off</span> your first trip', newsletterSub:'Join 45,000 travelers. Monthly hidden bars, new Gaud\u00ed openings & secret sales \u2014 no spam.', newsletterBtn:'Get Discount \u2192', newsletterPlace:'Your email',
    ctaTitle:'Your Barcelona Story<br>Starts Now.', ctaSub:'One flight away from Gaud\u00ed, beach & Catalan passion. Best price guaranteed.', ctaBtn:'Check Availability \u2192',
    offerText:'<span class="pulse"></span> <strong>Limited Spring Offer:</strong> Save <span data-price="150">\u20AC150</span> on Premium & Luxury \u2014 ends in <strong id="countdown">04:22:18:45</strong>',
    guarantee1:'Best Price Guarantee', guarantee1p:'Found cheaper? We refund 110%.', guarantee2:'Free Cancellation', guarantee2p:'Up to 48h before \u2014 no questions.', guarantee3:'24/7 Local Support', guarantee3p:'Real humans in Barcelona, EN/ES/CA.', guarantee4:'Instant Confirmation', guarantee4p:'Vouchers in 5 minutes by email & WhatsApp.',
    footerDesc:'Official Barcelona travel 2026.<br>Turisme de Barcelona partner.<br>ATOL \u2022 IATA \u2022 SSL Secure.',
    kpi1Desc:'Flamenco, tapas, Prado, Alhambra \u2014 and Barcelona as its creative capital.',
    kpi2Desc:'Own language (Catalan), parliament, Senyera flag since 9th century.',
    kpi3Desc:'Beach to Gothic Quarter in 15 min. Metro + 7km beachfront cycle lane.',
    kpi4Desc:'12\u00B0C winter, 29\u00B0C summer. Swimmable May\u2013Oct. Best: Apr-Jun & Sep-Oct.',
    countryP1:'Barcelona is capital of <strong>Catalonia (Catalunya)</strong> \u2014 not "just Spain". Catalan is spoken by 9M people, you\'ll hear <em>"Bon dia"</em> before "Buenos d\u00EDas".',
    countryP2:'The Senyera (yellow-red stripes) is Europe\'s oldest flag. That pride makes the city more creative, independent and welcoming.',
    card1Desc:'<strong>Sagrada Fam\u00EDlia, Park G\u00FCell, Casa Batll\u00F3</strong> \u2014 7 UNESCO sites. Surreal, colorful, unforgettable.',
    card2Desc:'<strong>4.5 km of city beaches.</strong> Museum in the morning, swim at Barceloneta at 4pm.',
    card3Desc:'Roman walls, Gothic Quarter, El Call Jewish quarter. Every alley is a time machine.',
    card4Desc:'24 stars, La Boqueria since 1217, tapas, paella. Capital of Catalan cuisine.',
    card5Desc:'<strong>Camp Nou 99,354 seats</strong> \u2014 Europe\'s biggest. Football as identity.',
    card6Desc:'La Merc\u00E8, Primavera, S\u00F3nar, flamenco, beach clubs. 365 nights a year.',
    cul1Desc:'<strong>Catalan \u2260 dialect.</strong> 10M speakers. "Benvinguts" first, "Bon dia, merci".',
    cul2Desc:'Human towers 10 levels, UNESCO. Trust + balance. See at La Merc\u00E8 Sept.',
    cul3Desc:'Apr 23: roses & books. Barcelona = world\'s largest bookstore for a day.',
    cul4Desc:'Circle dance in Pla\u00E7a Sant Jaume. Flamenco duende in El Raval after.',
    cul5Desc:'Bar\u00E7a motto is political history. Camp Nou = temple.',
    cul6Desc:'La Merc\u00E8 (correfoc fire), Primavera Sound, S\u00F3nar.',
    prac1Desc:'3rd busiest Spain. NYC 8h, London 2h, SP 11h. Aerob\u00FAs 35 min.',
    prac2Desc:'Metro \u20AC2.40, T-casual 10 trips \u20AC11.35 \u2014 best deal.',
    prac3Desc:'Both official. English fine in center.',
    prac4Desc:'Perfect weather, fewer crowds. Sea May\u2013Oct.',
    prac5Desc:'Most sights 15 min. 7km beach cycle lane.',
    prac6Desc:'Watch pickpockets in crowds only.'
  },
  pt:{
    navAbout:'Sobre', navWhy:'Por que ir', navExp:'Experi\u00Eancias', navPkg:'Pacotes', navGallery:'Galeria',
    heroTitle:'Sua Hist\u00F3ria<br>Come\u00E7a em <em>Barcelona</em>',
    heroSub:"<strong>Capital da Catalunha no Mediterr\u00E2neo.</strong> 300 dias de sol, 9 patrim\u00F4nios da UNESCO e gastronomia mundial. A \u00FAnica cidade onde Gaud\u00ED, praia e hist\u00F3ria g\u00F3tica ficam a 10 minutos.",
    bookNow:'RESERVAR \u2192', destLabel:'Destino', datesLabel:'Entrada \u2192 Sa\u00EDda', travelersLabel:'Viajantes', searchBtn:'Buscar Pacotes \u2192',
    heroTrust1:'\u2713 Cancelamento gr\u00E1tis', heroTrust2:'\u2713 Melhor pre\u00E7o garantido', heroTrust3:'\u2713 Confirma\u00E7\u00E3o instant\u00E2nea', heroTrust4:'\u2713 Suporte 24/7',
    aboutEyebrow:'Espanha \u2022 Catalunha \u2022 Barcelona', aboutTitle:'N\u00E3o \u00E9 S\u00F3 Cidade.<br><em>\u00C9 um Pa\u00EDs Dentro do Pa\u00EDs.</em>', aboutSub:'Tr\u00EAs identidades em um destino. Entenda a Catalunha para amar Barcelona.',
    whyEyebrow:'Por que Barcelona?', whyTitle:'Uma Cidade.<br><em>Seis Motivos Zero Arrependimento.</em>', whySub:'Praia, cultura, comida e festa \u2014 sem escolher, sem concess\u00E3o.',
    expEyebrow:'Experi\u00EAncia Profunda', expTitle:'O Que Voc\u00EA Vai Fazer <em>Primeiro?</em>',
    cultureEyebrow:'Alma Catal\u00E3', cultureTitle:'Cultura <em>Viva.</em>', cultureSub:'Idioma, torres humanas, rosas e futebol \u2014 o cora\u00E7\u00E3o da Catalunha bate forte.',
    foodEyebrow:'Coma como Catal\u00E3o', foodTitle:'Card\u00E1pio que <em>Voc\u00EA Precisa Provar.</em>', foodSub:'4 essenciais \u2014 pe\u00E7a isso e os locais v\u00E3o te amar.',
    packagesEyebrow:'Pacotes Espanha 2026', packagesTitle:'Escolha Sua <em>Espanha.</em>', packagesSub:'Somente Espanha: voo + hotel + experi\u00EAncias locais. Cancelamento gr\u00E1tis e confirma\u00E7\u00E3o instant\u00E2nea.',
    galleryEyebrow:'Galeria', galleryTitle:'Barcelona em <em>Quadros.</em>', gallerySub:'Toque em qualquer imagem \u2014 fotos reais de viajantes.',
    testimonialsEyebrow:'Avalia\u00E7\u00F5es Verificadas', testimonialsTitle:'Viajantes Amam a Gente',
    practicalEyebrow:'Planeje Sua Viagem', practicalTitle:'Bom Saber <em>Antes de Ir.</em>',
    faqEyebrow:'D\u00FAvidas', faqTitle:'Respostas <em>Antes de Perguntar.</em>',
    newsletterTitle:'Ganhe <span>R$600 off</span> na primeira viagem', newsletterSub:'Junte-se a 45.000 viajantes. Bares escondidos, novidades de Gaud\u00ED e promo\u00E7\u00F5es secretas \u2014 sem spam.', newsletterBtn:'Ganhar Desconto \u2192', newsletterPlace:'Seu e-mail',
    ctaTitle:'Sua Hist\u00F3ria em Barcelona<br>Come\u00E7a Agora.', ctaSub:'A um voo de Gaud\u00ED, praia e paix\u00E3o catal\u00E3. Melhor pre\u00E7o garantido.', ctaBtn:'Ver Disponibilidade \u2192',
    offerText:'<span class="pulse"></span> <strong>Oferta Primavera:</strong> Economize <span data-price="150">R$877</span> no Premium & Luxury \u2014 termina em <strong id="countdown">04:22:18:45</strong>',
    guarantee1:'Melhor Pre\u00E7o Garantido', guarantee1p:'Achou mais barato? Reembolsamos 110%.', guarantee2:'Cancelamento Gr\u00E1tis', guarantee2p:'At\u00E9 48h antes \u2014 sem perguntas.', guarantee3:'Suporte Local 24/7', guarantee3p:'Humanos reais em Barcelona, PT/EN/ES.', guarantee4:'Confirma\u00E7\u00E3o Instant\u00E2nea', guarantee4p:'Vouchers em 5 minutos por e-mail e WhatsApp.',
    footerDesc:'Viagem oficial Barcelona 2026.<br>Parceiro Turisme de Barcelona.<br>ATOL \u2022 IATA \u2022 SSL Seguro.',
    kpi1Desc:'Flamenco, tapas, Prado, Alhambra \u2014 e Barcelona como capital criativa.',
    kpi2Desc:'Idioma pr\u00F3prio (catal\u00E3o), parlamento, bandeira Senyera desde o s\u00E9culo 9.',
    kpi3Desc:'Da praia ao Bairro G\u00F3tico em 15 min. Metr\u00F4 + 7km de ciclovia \u00E0 beira-mar.',
    kpi4Desc:'12\u00B0C inverno, 29\u00B0C ver\u00E3o. Mar bom para banho Mai\u2013Out. Melhor: Abr-Jun & Set-Out.',
    countryP1:'Barcelona \u00E9 capital da <strong>Catalunha (Catalunya)</strong> \u2014 n\u00E3o "s\u00F3 Espanha". Catal\u00E3o falado por 9M, voc\u00EA ouve <em>"Bon dia"</em> antes de "Buenos d\u00EDas".',
    countryP2:'A Senyera (faixas amarelo-vermelho) \u00E9 a bandeira mais antiga da Europa. Esse orgulho deixa a cidade mais criativa e acolhedora.',
    card1Desc:'<strong>Sagrada Fam\u00EDlia, Park G\u00FCell, Casa Batll\u00F3</strong> \u2014 7 patrim\u00F4nios UNESCO. Surreal, colorido, inesquec\u00EDvel.',
    card2Desc:'<strong>4,5 km de praias urbanas.</strong> Museu de manh\u00E3, mergulho na Barceloneta \u00E0 tarde.',
    card3Desc:'Muralhas romanas, Bairro G\u00F3tico, bairro judeu El Call. Cada beco \u00E9 m\u00E1quina do tempo.',
    card4Desc:'24 estrelas Michelin, La Boqueria desde 1217, tapas, paella. Capital da culin\u00E1ria catal\u00E3.',
    card5Desc:'<strong>Camp Nou 99.354 lugares</strong> \u2014 maior da Europa. Futebol como identidade.',
    card6Desc:'La Merc\u00E8, Primavera, S\u00F3nar, flamenco, beach clubs. 365 noites por ano.',
    cul1Desc:'<strong>Catal\u00E3o \u2260 dialeto.</strong> 10M falantes. "Benvinguts" primeiro, "Bon dia, merci".',
    cul2Desc:'Torres humanas 10 andares, UNESCO. Confian\u00E7a + equil\u00EDbrio. Veja na La Merc\u00E8 Set.',
    cul3Desc:'23 abr: rosas e livros. Barcelona vira a maior livraria a c\u00E9u aberto.',
    cul4Desc:'Dan\u00E7a em c\u00EDrculo na Pla\u00E7a Sant Jaume. Flamenco depois no El Raval.',
    cul5Desc:'Lema do Bar\u00E7a \u00E9 hist\u00F3ria pol\u00EDtica. Camp Nou = templo.',
    cul6Desc:'La Merc\u00E8 (correfoc), Primavera Sound, S\u00F3nar.',
    prac1Desc:'3\u00BA mais movimentado da Espanha. NYC 8h, Londres 2h, SP 11h. Aerob\u00FAs 35 min.',
    prac2Desc:'Metr\u00F4 \u20AC2,40, T-casual 10 viagens \u20AC11,35 \u2014 melhor oferta.',
    prac3Desc:'Ambos oficiais. Ingl\u00EAs ok no centro.',
    prac4Desc:'Clima perfeito, menos multid\u00E3o. Mar Mai\u2013Out.',
    prac5Desc:'Maioria a 15 min a p\u00E9. 7km de ciclovia na praia.',
    prac6Desc:'Cuidado com batedores de carteira s\u00F3 em multid\u00E3o.'
  },
  es:{
    navAbout:'Sobre', navWhy:'Por qu\u00E9 ir', navExp:'Experiencias', navPkg:'Paquetes', navGallery:'Galer\u00EDa',
    heroTitle:'Tu Historia<br>Empieza en <em>Barcelona</em>',
    heroSub:"<strong>Capital de Catalu\u00F1a en el Mediterr\u00E1neo.</strong> 300 d\u00EDas de sol, 9 sitios UNESCO y gastronom\u00EDa mundial. La \u00FAnica ciudad donde Gaud\u00ED, playa e historia g\u00F3tica est\u00E1n a 10 minutos.",
    bookNow:'RESERVAR \u2192', destLabel:'Destino', datesLabel:'Entrada \u2192 Salida', travelersLabel:'Viajeros', searchBtn:'Buscar Paquetes \u2192',
    heroTrust1:'\u2713 Cancelaci\u00F3n gratis', heroTrust2:'\u2713 Mejor precio garantizado', heroTrust3:'\u2713 Confirmaci\u00F3n instant\u00E1nea', heroTrust4:'\u2713 Soporte 24/7',
    aboutEyebrow:'Espa\u00F1a \u2022 Catalu\u00F1a \u2022 Barcelona', aboutTitle:'No Solo Ciudad.<br><em>Un Pa\u00EDs Dentro del Pa\u00EDs.</em>', aboutSub:'Tres identidades en un destino. Entiende Catalu\u00F1a para amar Barcelona.',
    whyEyebrow:'\u00BFPor qu\u00E9 Barcelona?', whyTitle:'Una Ciudad.<br><em>Seis Razones Cero Arrepentimientos.</em>', whySub:'Playa, cultura, comida y fiesta \u2014 sin elegir, sin concesiones.',
    expEyebrow:'Experiencia Profunda', expTitle:'\u00BFQu\u00E9 Har\u00E1s <em>Primero?</em>',
    cultureEyebrow:'Alma Catalana', cultureTitle:'Cultura <em>Viva.</em>', cultureSub:'Idioma, torres humanas, rosas y f\u00FAtbol \u2014 el coraz\u00F3n de Catalu\u00F1a late fuerte.',
    foodEyebrow:'Come como Catal\u00E1n', foodTitle:'Men\u00FA que <em>Debes Probar.</em>', foodSub:'4 esenciales \u2014 pide esto y los locales te amar\u00E1n.',
    packagesEyebrow:'Paquetes Espa\u00F1a 2026', packagesTitle:'Elige Tu <em>Espa\u00F1a.</em>', packagesSub:'Solo Espa\u00F1a: vuelo + hotel + experiencias locales. Cancelaci\u00F3n gratis y confirmaci\u00F3n instant\u00E1nea.',
    galleryEyebrow:'Galer\u00EDa', galleryTitle:'Barcelona en <em>Cuadros.</em>', gallerySub:'Toca cualquier imagen \u2014 fotos reales de viajeros.',
    testimonialsEyebrow:'Rese\u00F1as Verificadas', testimonialsTitle:'Los Viajeros Nos Aman',
    practicalEyebrow:'Planifica Tu Viaje', practicalTitle:'Bueno Saber <em>Antes de Ir.</em>',
    faqEyebrow:'Preguntas', faqTitle:'Respuestas <em>Antes de Preguntar.</em>',
    newsletterTitle:'Consigue <span>$108 off</span> en tu primer viaje', newsletterSub:'\u00DAnete a 45.000 viajeros. Bares escondidos, novedades de Gaud\u00ED y ventas secretas \u2014 sin spam.', newsletterBtn:'Obtener Descuento \u2192', newsletterPlace:'Tu email',
    ctaTitle:'Tu Historia en Barcelona<br>Empieza Ahora.', ctaSub:'A un vuelo de Gaud\u00ED, playa y pasi\u00F3n catalana. Mejor precio garantizado.', ctaBtn:'Ver Disponibilidad \u2192',
    offerText:'<span class="pulse"></span> <strong>Oferta Primavera:</strong> Ahorra <span data-price="150">$162</span> en Premium & Luxury \u2014 termina en <strong id="countdown">04:22:18:45</strong>',
    guarantee1:'Mejor Precio Garantizado', guarantee1p:'\u00BFEncontraste m\u00E1s barato? Reembolsamos 110%.', guarantee2:'Cancelaci\u00F3n Gratis', guarantee2p:'Hasta 48h antes \u2014 sin preguntas.', guarantee3:'Soporte Local 24/7', guarantee3p:'Humanos reales en Barcelona, ES/EN/CA.', guarantee4:'Confirmaci\u00F3n Instant\u00E1nea', guarantee4p:'Vouchers en 5 minutos por email y WhatsApp.',
    footerDesc:'Viaje oficial Barcelona 2026.<br>Socio Turisme de Barcelona.<br>ATOL \u2022 IATA \u2022 SSL Seguro.',
    kpi1Desc:'Flamenco, tapas, Prado, Alhambra \u2014 y Barcelona como capital creativa.',
    kpi2Desc:'Idioma propio (catal\u00E1n), parlamento, bandera Senyera desde siglo 9.',
    kpi3Desc:'De la playa al G\u00F3tico en 15 min. Metro + 7km carril bici frente al mar.',
    kpi4Desc:'12\u00B0C invierno, 29\u00B0C verano. Mar ba\u00F1able May\u2013Oct. Mejor: Abr-Jun & Sep-Oct.',
    countryP1:'Barcelona es capital de <strong>Catalu\u00F1a (Catalunya)</strong> \u2014 no "solo Espa\u00F1a". Catal\u00E1n hablado por 9M, oir\u00E1s <em>"Bon dia"</em> antes de "Buenos d\u00EDas".',
    countryP2:'La Senyera (franjas amarillo-rojo) es la bandera m\u00E1s antigua de Europa. Ese orgullo hace la ciudad m\u00E1s creativa y acogedora.',
    card1Desc:'<strong>Sagrada Fam\u00EDlia, Park G\u00FCell, Casa Batll\u00F3</strong> \u2014 7 sitios UNESCO. Surreal, colorido, inolvidable.',
    card2Desc:'<strong>4,5 km de playas urbanas.</strong> Museo por la ma\u00F1ana, ba\u00F1o en Barceloneta por la tarde.',
    card3Desc:'Murallas romanas, Barrio G\u00F3tico, El Call jud\u00EDo. Cada callej\u00F3n es m\u00E1quina del tiempo.',
    card4Desc:'24 estrellas Michelin, La Boqueria desde 1217, tapas, paella. Capital culinaria catalana.',
    card5Desc:'<strong>Camp Nou 99.354 asientos</strong> \u2014 m\u00E1s grande de Europa. F\u00FAtbol como identidad.',
    card6Desc:'La Merc\u00E8, Primavera, S\u00F3nar, flamenco, beach clubs. 365 noches al a\u00F1o.',
    cul1Desc:'<strong>Catal\u00E1n \u2260 dialecto.</strong> 10M hablantes. "Benvinguts" primero, "Bon dia, merci".',
    cul2Desc:'Torres humanas 10 niveles, UNESCO. Confianza + equilibrio. Ver en La Merc\u00E8 Sep.',
    cul3Desc:'23 abr: rosas y libros. Barcelona se vuelve la librer\u00EDa m\u00E1s grande.',
    cul4Desc:'Danza en c\u00EDrculo en Pla\u00E7a Sant Jaume. Flamenco despu\u00E9s en El Raval.',
    cul5Desc:'Lema del Bar\u00E7a es historia pol\u00EDtica. Camp Nou = templo.',
    cul6Desc:'La Merc\u00E8 (correfoc), Primavera Sound, S\u00F3nar.',
    prac1Desc:'3\u00BA m\u00E1s transitado de Espa\u00F1a. NYC 8h, Londres 2h, SP 11h. Aerob\u00FAs 35 min.',
    prac2Desc:'Metro \u20AC2,40, T-casual 10 viajes \u20AC11,35 \u2014 mejor oferta.',
    prac3Desc:'Ambos oficiales. Ingl\u00E9s bien en el centro.',
    prac4Desc:'Clima perfecto, menos gente. Mar May\u2013Oct.',
    prac5Desc:'Mayor\u00EDa a 15 min a pie. 7km carril bici en playa.',
    prac6Desc:'Cuidado carteristas solo en multitudes.'
  }
};

function applyLang(lang){
  try{
    var t=translations[lang]||translations.en;
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key=el.getAttribute('data-i18n');
      if(t[key]) el.innerHTML=t[key];
    });
    // hero trusts
    var trusts=document.querySelectorAll('.hero-trust span');
    if(trusts.length>=4){
      trusts[0].textContent=t.heroTrust1; trusts[1].textContent=t.heroTrust2; trusts[2].textContent=t.heroTrust3; trusts[3].textContent=t.heroTrust4;
    }
    // guarantees
    var gTitles=document.querySelectorAll('.g-item strong');
    var gDescs=document.querySelectorAll('.g-item p');
    if(gTitles.length>=4){
      gTitles[0].textContent=t.guarantee1; gDescs[0].textContent=t.guarantee1p;
      gTitles[1].textContent=t.guarantee2; gDescs[1].textContent=t.guarantee2p;
      gTitles[2].textContent=t.guarantee3; gDescs[2].textContent=t.guarantee3p;
      gTitles[3].textContent=t.guarantee4; gDescs[3].textContent=t.guarantee4p;
    }
    // offer bar
    var offerLeft=document.querySelector('.offer-left');
    if(offerLeft && t.offerText) offerLeft.innerHTML=t.offerText;
    // lang button
    var langBtn=document.getElementById('langBtn');
    if(langBtn){
      var labels={en:'\uD83C\uDDFA\uD83C\uDDF8 EN \u25BE',pt:'\uD83C\uDDE7\uD83C\uDDF7 PT \u25BE',es:'\uD83C\uDDEA\uD83C\uDDF8 ES \u25BE'};
      langBtn.textContent=labels[lang]||labels.en;
    }
    document.querySelectorAll('#langMenu button').forEach(function(b){b.classList.toggle('active', b.dataset.lang===lang);});
    try{ localStorage.setItem('barcelona-lang',lang); }catch(e){}
    updateDateHint();
    // re-apply currency to update offer price conversion
    applyCurrency(localStorage.getItem('barcelona-curr')||'EUR');

    // Translate every remaining plain-text node too (cards, FAQ, modal, footer, etc.)
    if (typeof window.translateSiteDom === 'function') {
      window.translateSiteDom(lang);
    }
  }catch(e){ console.error('applyLang',e); }
}
document.querySelectorAll('#langMenu button').forEach(function(b){
  b.addEventListener('click',function(){ applyLang(b.dataset.lang); document.getElementById('langMenu').classList.remove('active'); });
});
try{ applyLang(localStorage.getItem('barcelona-lang')||'en'); }catch(e){ applyLang('en'); }

// ===== CURRENCY - FULL SITE =====
var rates={EUR:{rate:1,symbol:'\u20AC',code:'EUR'},USD:{rate:1.08,symbol:'$',code:'USD'},GBP:{rate:0.85,symbol:'\u00A3',code:'GBP'},BRL:{rate:5.85,symbol:'R$',code:'BRL'}};
function tagPrices(){
  try{
    document.querySelectorAll('[data-price]').forEach(function(el){
      if(!el.dataset.eur) el.dataset.eur=el.getAttribute('data-price');
    });
    // also tag legacy strong prices without data-price
    document.querySelectorAll('.pc-price strong,.pkg-price strong,.price-box strong,.menu-card .price').forEach(function(el){
      if(!el.dataset.eur){
        var num=parseInt(el.textContent.replace(/[^0-9]/g,''));
        if(num) { el.dataset.eur=num; el.setAttribute('data-price', num); }
      }
    });
  }catch(e){}
}
tagPrices();
function applyCurrency(curr){
  try{
    var r=rates[curr]||rates.EUR;
    document.querySelectorAll('[data-price]').forEach(function(el){
      var eur=parseInt(el.dataset.eur||el.getAttribute('data-price'));
      if(!eur||isNaN(eur)) return;
      var conv=Math.round(eur * r.rate);
      var formatted=conv>=1000? conv.toLocaleString('en-US') : String(conv);
      // keep original structure: if element is price strong, replace only number part
      if(el.tagName==='STRONG' || el.classList.contains('price')){
        // for menu-card .price which is "€18 • Must-try" we need to replace € part
        var orig=el.textContent;
        // simple replace first price occurrence
        el.textContent=orig.replace(/[\u20AC$R\$\u00A3]\s?[\d\.,]+/, r.symbol+formatted);
        if(el.textContent.indexOf(r.symbol)===-1) el.textContent=r.symbol+formatted + (el.textContent.match(/ \u2022.*/)||[''])[0];
      } else {
        el.textContent=r.symbol+formatted;
      }
    });
    // special: ensure price-box and offer etc
    document.querySelectorAll('.pc-price strong,.pkg-price strong,.price-box strong').forEach(function(el){
      var eur=parseInt(el.dataset.eur);
      if(!eur) return;
      var conv=Math.round(eur * r.rate);
      el.textContent=(rates[curr].symbol)+(conv>=1000?conv.toLocaleString('en-US'):conv);
    });
    var currBtn=document.getElementById('currBtn');
    if(currBtn) currBtn.textContent=r.symbol+' '+r.code+' \u25BE';
    document.querySelectorAll('#currMenu button').forEach(function(b){b.classList.toggle('active', b.dataset.curr===curr);});
    try{ localStorage.setItem('barcelona-curr',curr); }catch(e){}
    if(window.__lastPkgName && document.getElementById('checkoutForm') && document.getElementById('checkoutForm').style.display==='block'){
      var sub=document.getElementById('checkoutSubtitle');
      if(sub){
        var lang=localStorage.getItem('barcelona-lang')||'en';
        var texts={en:"You're booking:",pt:"Voc\u00EA est\u00E1 reservando:",es:"Est\u00E1s reservando:"};
        sub.innerHTML=(texts[lang]||texts.en)+' <strong>'+window.__lastPkgName+'</strong> \u2014 <span style="color:var(--yellow-text);font-weight:800">'+window.__lastPkgPrice+'/person</span>';
      }
    }
  }catch(e){ console.error('applyCurrency',e); }
}
document.querySelectorAll('#currMenu button').forEach(function(b){
  b.addEventListener('click',function(){ applyCurrency(b.dataset.curr); document.getElementById('currMenu').classList.remove('active'); });
});
try{ applyCurrency(localStorage.getItem('barcelona-curr')||'EUR'); }catch(e){}

// ===== COUNTDOWN =====
function tick(){
  try{
    if(!window.__target) window.__target=Date.now()+ 4*24*3600*1000;
    var diff=Math.max(0, window.__target - Date.now());
    var d=Math.floor(diff/86400000), h=Math.floor(diff%86400000/3600000), m=Math.floor(diff%3600000/60000), s=Math.floor(diff%60000/1000);
    var el=document.getElementById('countdown');
    if(el) el.textContent=('0'+d).slice(-2)+':'+('0'+h).slice(-2)+':'+('0'+m).slice(-2)+':'+('0'+s).slice(-2);
  }catch(e){}
}
tick(); setInterval(tick,1000);

// ===== BOOKING MODAL =====
var modal=document.getElementById('bookingModal');
var closeModal=document.getElementById('closeModal');
var checkoutForm=document.getElementById('checkoutForm');
var checkoutSuccess=document.getElementById('checkoutSuccess');
var bookingForm=document.getElementById('bookingForm');
var backToPackages=document.getElementById('backToPackages');
var selectedPkgName='';
function openModal(e){
  if(e) e.preventDefault();
  if(!modal) return;
  modal.classList.add('active');
  document.body.style.overflow='hidden';
  if(checkoutForm) checkoutForm.style.display='none';
  if(checkoutSuccess) checkoutSuccess.style.display='none';
  var pkgs=document.querySelector('.modal .packages');
  if(pkgs) pkgs.style.display='grid';
  var mh=document.querySelector('.modal-header');
  if(mh) mh.style.display='block';
  try{
    var ci=localStorage.getItem('barcelona-checkin');
    if(ci && bookingForm){
      var inp=bookingForm.querySelector('input[type="date"]');
      if(inp) inp.value=ci;
    }
  }catch(e){}
}
function closeModalFn(){ if(modal) modal.classList.remove('active'); document.body.style.overflow='';}
['bookBtn','navBookBtn','offerBtn','footerBook'].forEach(function(id){
  var el=document.getElementById(id);
  if(el) el.addEventListener('click',openModal);
});
document.querySelectorAll('.btn-pkg').forEach(function(btn){ btn.addEventListener('click',openModal); });
if(closeModal) closeModal.addEventListener('click',closeModalFn);
if(modal) modal.addEventListener('click',function(e){if(e.target===modal) closeModalFn();});
document.addEventListener('keydown',function(e){if(e.key==='Escape' && modal && modal.classList.contains('active')) closeModalFn();});
document.querySelectorAll('.modal .btn-pkg').forEach(function(btn){
  btn.addEventListener('click',function(){
    var pkg=btn.closest('.pkg');
    if(!pkg) return;
    selectedPkgName=pkg.querySelector('h4').textContent.trim();
    var priceEl=pkg.querySelector('.pkg-price strong');
    var price=priceEl?priceEl.textContent:'';
    window.__lastPkgName=selectedPkgName; window.__lastPkgPrice=price;
    var pkgs=document.querySelector('.modal .packages');
    if(pkgs) pkgs.style.display='none';
    var mh=document.querySelector('.modal-header');
    if(mh) mh.style.display='none';
    if(checkoutForm) checkoutForm.style.display='block';
    if(checkoutSuccess) checkoutSuccess.style.display='none';
    var lang=localStorage.getItem('barcelona-lang')||'en';
    var texts={en:"You're booking:",pt:"Voc\u00EA est\u00E1 reservando:",es:"Est\u00E1s reservando:"};
    var titles={en:'Complete your booking \u2014 '+selectedPkgName,pt:'Finalize sua reserva \u2014 '+selectedPkgName,es:'Completa tu reserva \u2014 '+selectedPkgName};
    var sub=document.getElementById('checkoutSubtitle');
    if(sub) sub.innerHTML=(texts[lang]||texts.en)+' <strong>'+selectedPkgName+'</strong> \u2014 <span style="color:var(--yellow-text);font-weight:800">'+price+'/person</span>';
    var ttl=document.getElementById('checkoutTitle');
    if(ttl) ttl.textContent=titles[lang]||titles.en;
  });
});
if(backToPackages) backToPackages.addEventListener('click',function(){
  if(checkoutForm) checkoutForm.style.display='none';
  var pkgs=document.querySelector('.modal .packages');
  if(pkgs) pkgs.style.display='grid';
  var mh=document.querySelector('.modal-header');
  if(mh) mh.style.display='block';
});
if(bookingForm) bookingForm.addEventListener('submit',function(e){
  e.preventDefault();
  if(checkoutForm) checkoutForm.style.display='none';
  if(checkoutSuccess) checkoutSuccess.style.display='block';
  var sp=document.getElementById('successPkg');
  if(sp) sp.textContent=selectedPkgName||'Barcelona Package';
  bookingForm.reset();
  initDates();
});
var closeSuccess=document.getElementById('closeSuccess');
if(closeSuccess) closeSuccess.addEventListener('click',closeModalFn);

// ===== CAROUSEL =====
var track=document.querySelector('.c-track');
var dots=document.querySelectorAll('.c-dot');
var idx=0;
function go(n){
  idx=(n+3)%3;
  if(track) track.style.transform='translateX(-'+idx*100+'%)';
  dots.forEach(function(d,i){d.classList.toggle('active',i===idx);});
  document.querySelectorAll('.quote-card').forEach(function(c,i){c.classList.toggle('active',i===idx);});
}
dots.forEach(function(d,i){d.addEventListener('click',function(){go(i);});});
setInterval(function(){go(idx+1);},4500);

// ===== FAQ =====
document.querySelectorAll('.faq-q').forEach(function(btn){
  btn.addEventListener('click',function(){
    var item=btn.closest('.faq-item');
    var open=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');});
    if(!open) item.classList.add('open');
  });
});

// ===== GALLERY =====
var lb=document.getElementById('lightbox'), lbImg=document.getElementById('lbImg'), lbCap=document.getElementById('lbCap'), lbClose=document.getElementById('lbClose');
document.querySelectorAll('.m-item').forEach(function(el){
  el.addEventListener('click',function(){
    var bg=el.style.backgroundImage.slice(5,-2).replace(/"/g,'');
    if(lbImg) lbImg.src=bg;
    if(lbCap) lbCap.textContent='Barcelona \u2014 Catalonia, Spain \u2022 Tap to close';
    if(lb) lb.classList.add('active');
    document.body.style.overflow='hidden';
  });
});
function closeLb(){ if(lb) lb.classList.remove('active'); document.body.style.overflow='';}
if(lb) lb.addEventListener('click',function(e){if(e.target===lb) closeLb();});
if(lbClose) lbClose.addEventListener('click',closeLb);

// ===== NEWSLETTER =====
var nlForm=document.getElementById('nlForm');
if(nlForm) nlForm.addEventListener('submit',function(e){
  e.preventDefault();
  var email=nlForm.querySelector('input').value;
  var lang=localStorage.getItem('barcelona-lang')||'en';
  var msgs={en:'\uD83C\uDF89 Welcome! \u20AC100 coupon sent to '+email,pt:'\uD83C\uDF89 Bem-vindo! Cupom de R$600 enviado para '+email,es:'\uD83C\uDF89 \u00A1Bienvenido! Cup\u00F3n de $108 enviado a '+email};
  alert(msgs[lang]||msgs.en);
  nlForm.reset();
});

// ===== NAV SHADOW =====
window.addEventListener('scroll',function(){
  var nav=document.getElementById('mainNav');
  if(!nav) return;
  if(window.scrollY>10) nav.style.boxShadow='0 6px 30px rgba(0,0,0,0.12)';
  else nav.style.boxShadow='0 2px 20px rgba(0,0,0,0.07)';
});
var compareBtn=document.getElementById('compareBtn');
if(compareBtn) compareBtn.addEventListener('click',function(e){e.preventDefault();openModal();});
var obs=new IntersectionObserver(function(ents){
  ents.forEach(function(en){if(en.isIntersecting){en.target.style.opacity='1';en.target.style.transform='translateY(0)';}});
},{threshold:0.1});
document.querySelectorAll('.kpi,.card,.culture-card,.menu-card,.price-card,.m-item,.info-box').forEach(function(el){
  el.style.opacity='0';el.style.transform='translateY(14px)';el.style.transition='0.6s ease';obs.observe(el);
});

}catch(e){ console.error('DOMContentLoaded error',e); }
});


// ===== COMPLETE STATIC UI TRANSLATION OVERLAY =====
// The original site only translated elements marked data-i18n. This layer also translates
// ordinary text nodes, form options/placeholders and modal/footer text, while preserving
// proper names and price/currency logic.
var deepTranslations={
  pt:{
    '✦ Official Partner of Turisme de Barcelona':'✦ Parceiro oficial do Turisme de Barcelona',
    '🔒 ATOL Protected • ⭐ 4.8/5 (2,847 reviews)':'🔒 Protegido pela ATOL • ⭐ 4,8/5 (2.847 avaliações)',
    'FAQ':'Dúvidas','Dark':'Escuro','#1 CITY BREAK IN EUROPE 2026 — CONDÉ NAST TRAVELER':'#1 DESTINO URBANO DA EUROPA 2026 — CONDÉ NAST TRAVELER',
    'Spain • 1.6M people':'Espanha • 1,6 mi de habitantes','2 Adults':'2 adultos','1 Adult':'1 adulto','2 Adults, 1 Child':'2 adultos, 1 criança','2 Adults, 2 Children':'2 adultos, 2 crianças','4 Adults':'4 adultos',
    'Happy Travelers':'Viajantes felizes','2,847 Reviews':'2.847 avaliações','UNESCO Sites':'Locais UNESCO','Local Support':'Suporte local','As seen in':'Como visto em','🏆 Best Destination 2024, 2025, 2026':'🏆 Melhor destino 2024, 2025, 2026','Claim Discount →':'Resgatar desconto →',
    'Spain — 2nd Most Visited':'Espanha — 2º país mais visitado','Catalonia — Own Nation':'Catalunha — identidade própria','Barcelona — Compact':'Barcelona — compacta','Sunny Days':'Dias de sol','Why':'Por que','Makes It Magic':'torna tudo especial','Bilingual:':'Bilíngue:','Catalan & Spanish — both official':'Catalão e espanhol — ambos oficiais','Founded 15 BC':'Fundada em 15 a.C.','as Roman Barcino — 2,000 years layered':'como a romana Barcino — 2.000 anos de história','Modernisme:':'Modernisme:','Catalan Art Nouveau — Gaudí & 2,000+ protected buildings':'Art Nouveau catalão — Gaudí e mais de 2.000 edifícios protegidos','"Barcelona is Catalonia — and that\'s why it\'s different." — Local saying':'"Barcelona é Catalunha — e por isso é diferente." — ditado local',
    '🎨 Architecture':'🎨 Arquitetura','City of Gaudí':'Cidade de Gaudí','Explore Modernisme →':'Explorar Modernisme →','🏖 Beach':'🏖 Praia','Mediterranean Life':'Vida mediterrânea','See Barceloneta →':'Ver Barceloneta →','🏛 History':'🏛 História','2,000 Years':'2.000 anos','Walk El Gòtic →':'Caminhar por El Gòtic →','🥘 Food':'🥘 Gastronomia','Michelin Heaven':'Paraíso Michelin','Taste →':'Provar →','⚽ Passion':'⚽ Paixão','Feel Barça →':'Sentir o Barça →','💃 Nightlife':'💃 Vida noturna','All Night Long':'A noite inteira','Party →':'Curtir →',
    'Best Price Guarantee':'Melhor preço garantido','Found cheaper? We refund 110%.':'Achou mais barato? Reembolsamos 110%.','Free Cancellation':'Cancelamento grátis','Up to 48h before — no questions.':'Até 48h antes — sem perguntas.','24/7 Local Support':'Suporte local 24/7','Real humans in Barcelona, EN/ES/CA.':'Atendimento humano em Barcelona, PT/EN/ES.','Instant Confirmation':'Confirmação instantânea','Vouchers in 5 minutes by email & WhatsApp.':'Vouchers em 5 minutos por e-mail e WhatsApp.',
    'El Gòtic • 15 BC':'El Gòtic • 15 a.C.','1. Get Lost in':'1. Perca-se em','Best with no map in the morning — follow the smell of bravas.':'Melhor sem mapa pela manhã — siga o cheiro das bravas.','Cathedral & MUHBA Roman walls':'Catedral e muralhas romanas do MUHBA','El Born & Picasso Museum':'El Born e Museu Picasso','Tapas crawl locals love':'Rota de tapas que os locais adoram','Tip: Free walking tour daily 10:00 Plaça Catalunya.':'Dica: walking tour grátis todos os dias às 10:00 na Plaça Catalunya.','Gaudí • 1882 → Now':'Gaudí • 1882 → hoje','2. Step Into':'2. Entre no','Gaudí\'s Dream':'Sonho de Gaudí','Sagrada — book 2 weeks ahead':'Sagrada — reserve 2 semanas antes','Park Güell at sunrise — best light, no queue':'Park Güell ao nascer do sol — melhor luz, sem fila','Passeig de Gràcia: open-air museum':'Passeig de Gràcia: museu a céu aberto','La Boqueria • Since 1217':'La Boqueria • Desde 1217','3. Taste':'3. Prove','Heaven':'o paraíso','Paella with sea view — Barceloneta':'Paella com vista para o mar — Barceloneta','Vermouth + conservas 12:00 ritual':'Vermute + conservas: ritual das 12:00','Churros at Granja Viader (1870)':'Churros na Granja Viader (1870)',
    'Where in the World':'Onde fica','Heart of the':'Coração do','Mediterranean':'Mediterrâneo','📍 Location':'📍 Localização','NE Spain, Costa Brava, Pyrenees 1.5h':'Nordeste da Espanha, Costa Brava, Pireneus a 1h30','🚇 Getting Around':'🚇 Como circular','Walkable + metro + 7km beach bike lane':'Dá para fazer a pé + metrô + 7 km de ciclovia à beira-mar','🛡 Safety':'🛡 Segurança','Very safe — watch pickpockets in crowds':'Muito segura — atenção a batedores de carteira em multidões','Open in Google Maps →':'Abrir no Google Maps →',
    'Culture':'Cultura','Alive.':'Viva.','Language':'Idioma','More Than a Club':'Mais que um clube','Festivals':'Festivais',
    'More of Spain':'Mais da Espanha','Barcelona is the Start.':'Barcelona é o começo.','Spain Has Much More.':'A Espanha tem muito mais.','Combine the Mediterranean energy of Barcelona with Madrid, Andalusia and Valencia.':'Combine a energia mediterrânea de Barcelona com Madrid, Andaluzia e Valência.','Capital':'Capital','Madrid':'Madrid','Prado Museum, Retiro Park, royal history, tapas neighborhoods and late-night city life.':'Museu do Prado, Parque do Retiro, história real, bairros de tapas e vida noturna.','Southern Spain':'Sul da Espanha','Andalusia':'Andaluzia','Seville, Granada and Córdoba: flamenco, white villages, Moorish palaces and warm evenings.':'Sevilha, Granada e Córdoba: flamenco, vilas brancas, palácios mouros e noites agradáveis.','Mediterranean':'Mediterrâneo','Valencia':'Valência','City of Arts and Sciences, beaches, historic streets and the birthplace of paella.':'Cidade das Artes e das Ciências, praias, ruas históricas e berço da paella.',
    'Paella de Marisc':'Paella de frutos do mar','€18 • Must-try':'€18 • Imperdível','Saffron rice, Mediterranean seafood.':'Arroz com açafrão e frutos do mar mediterrâneos.','€6 • Tap':'€6 • Tapa','Spicy brava + aioli — judge a bar by its bravas.':'Molho brava picante + aioli — conheça um bar pelas suas bravas.','€7 • Dessert':'€7 • Sobremesa','14th century — older than crème brûlée.':'Século XIV — mais antiga que crème brûlée.','Vermouth & Conservas':'Vermute e conservas','€5 • Aperitivo':'€5 • Aperitivo','Reus vermouth + gourmet tin — 12:00 ritual.':'Vermute de Reus + conserva gourmet — ritual das 12:00.',
    'Barcelona Escape':'Escapada Barcelona','Madrid & Barcelona':'Madrid e Barcelona','Andalusia Route':'Rota pela Andaluzia','/person':'/pessoa','Barcelona essentials — Gaudí, Gothic Quarter and Mediterranean life':'Essenciais de Barcelona — Gaudí, Bairro Gótico e vida mediterrânea','✓ Flight + 3★ hotel in Barcelona':'✓ Voo + hotel 3★ em Barcelona','✓ Gothic Quarter & El Born walking tour':'✓ Tour a pé pelo Bairro Gótico e El Born','✓ Breakfast':'✓ Café da manhã','✓ Local support in Spain':'✓ Suporte local na Espanha','Select Barcelona →':'Selecionar Barcelona →','2 people, double room':'2 pessoas, quarto duplo','★ Most Popular — Save':'★ Mais popular — Economize','Two icons of Spain in one trip':'Dois ícones da Espanha em uma viagem','✓ Flight + 4★ hotels in Madrid and Barcelona':'✓ Voo + hotéis 4★ em Madrid e Barcelona','✓ High-speed train Madrid → Barcelona':'✓ Trem de alta velocidade Madrid → Barcelona','✓ Prado Museum + historic Madrid walk':'✓ Museu do Prado + tour histórico por Madrid','✓ Full Gaudí experience in Barcelona':'✓ Experiência completa de Gaudí em Barcelona','✓ Breakfast + 1 tapas dinner':'✓ Café da manhã + 1 jantar de tapas','Select Madrid & Barcelona →':'Selecionar Madrid e Barcelona →','Best for a first trip to Spain':'Ideal para a primeira viagem à Espanha','Seville + Granada + Córdoba — southern Spain':'Sevilha + Granada + Córdoba — sul da Espanha','✓ Flight + 4★ hotels in Spain':'✓ Voo + hotéis 4★ na Espanha','✓ Seville historic center + flamenco show':'✓ Centro histórico de Sevilha + show de flamenco','✓ Alhambra experience in Granada':'✓ Experiência na Alhambra em Granada','✓ Córdoba day trip':'✓ Bate-volta a Córdoba','✓ Breakfast + transfers between cities':'✓ Café da manhã + traslados entre cidades','Select Andalusia →':'Selecionar Andaluzia →','100% Spain • No destinations outside Spain':'100% Espanha • Nenhum destino fora da Espanha','Compare all Spain packages →':'Comparar todos os pacotes da Espanha →','Pay in 12× interest-free • Spain itineraries only':'Pague em 12× sem juros • Somente roteiros na Espanha',
    '📸 Share your trip #VisitBarcelona':'📸 Compartilhe sua viagem #VisitBarcelona','▶ Watch Official Video':'▶ Ver vídeo oficial','Travelers Love Us':'Viajantes nos adoram','Verified':'Verificado','Plan Your Trip':'Planeje sua viagem','15 km from center':'15 km do centro','Best months':'Melhores meses','Very walkable':'Muito fácil a pé','🛡 Very Safe':'🛡 Muito segura','LGBTQ+ welcoming':'Acolhedora para LGBTQ+',
    'Is Barcelona safe for tourists?':'Barcelona é segura para turistas?','Do I need Catalan language?':'Preciso falar catalão?','What\'s included in packages?':'O que está incluído nos pacotes?','How far is beach from center?':'A que distância a praia fica do centro?','When to book Sagrada Família?':'Quando reservar a Sagrada Família?','All packages stay in Spain. Choose Barcelona, Madrid + Barcelona, or Andalusia. Each includes flight, hotels and selected local experiences, with free cancellation up to 48h before.':'Todos os pacotes ficam na Espanha. Escolha Barcelona, Madrid + Barcelona ou Andaluzia. Cada um inclui voo, hotéis e experiências locais selecionadas, com cancelamento grátis até 48h antes.',
    'By joining you agree to privacy policy. Unsubscribe anytime. 🔒 No spam.':'Ao entrar, você concorda com a política de privacidade. Cancele quando quiser. 🔒 Sem spam.','From':'A partir de','• Flight + 4 Nights Hotel • Free cancellation':'• Voo + 4 noites de hotel • Cancelamento grátis','✦ Secure booking • 50,000+ travelers • 4.9★ rated • ¡Visca Barça i Visca Catalunya!':'✦ Reserva segura • 50.000+ viajantes • nota 4,9★ • ¡Visca Barça i Visca Catalunya!',
    '✈ SPAIN 2026 — 3 PACKAGES':'✈ ESPANHA 2026 — 3 PACOTES','Choose Your':'Escolha sua','Spain Experience':'experiência na Espanha','All itineraries are in Spain. Flight + hotel + tours included. 12× interest-free. Free cancellation.':'Todos os roteiros são na Espanha. Voo + hotel + passeios incluídos. 12× sem juros. Cancelamento grátis.','from':'a partir de','Complete your booking':'Finalize sua reserva','Full Name':'Nome completo','Travel Date':'Data da viagem','1 traveler':'1 viajante','2 travelers':'2 viajantes','3 travelers':'3 viajantes','4+ travelers':'4+ viajantes','← Back':'← Voltar','Confirm Booking →':'Confirmar reserva →','🔒 Secure • Free cancellation 48h • Instant confirmation':'🔒 Seguro • Cancelamento grátis em 48h • Confirmação instantânea','Booking Confirmed! 🎉':'Reserva confirmada! 🎉','request received. Team will contact you in 2h.':'solicitação recebida. A equipe entrará em contato em até 2h.','Check email. Help?':'Confira seu e-mail. Precisa de ajuda?','Continue Exploring →':'Continuar explorando →',
    'Official Barcelona travel 2026.':'Viagens Barcelona 2026.','Turisme de Barcelona partner.':'Parceiro do Turisme de Barcelona.','Explore':'Explorar','About Spain/Catalonia':'Sobre Espanha/Catalunha','Why Barcelona':'Por que Barcelona','Experiences':'Experiências','More of Spain':'Mais da Espanha','Packages':'Pacotes','Help':'Ajuda','Contact 24/7':'Contato 24/7','Terms':'Termos','Privacy':'Privacidade','© 2026 Visit Barcelona • Catalonia, Spain • Made with ❤️ in Barcelona':'© 2026 Visit Barcelona • Catalunha, Espanha • Feito com ❤️ em Barcelona'
  },
  es:{
    '✦ Official Partner of Turisme de Barcelona':'✦ Socio oficial de Turisme de Barcelona','🔒 ATOL Protected • ⭐ 4.8/5 (2,847 reviews)':'🔒 Protegido por ATOL • ⭐ 4,8/5 (2.847 reseñas)','FAQ':'Preguntas','Dark':'Oscuro','#1 CITY BREAK IN EUROPE 2026 — CONDÉ NAST TRAVELER':'#1 ESCAPADA URBANA DE EUROPA 2026 — CONDÉ NAST TRAVELER','Spain • 1.6M people':'España • 1,6 M de habitantes','2 Adults':'2 adultos','1 Adult':'1 adulto','2 Adults, 1 Child':'2 adultos, 1 niño','2 Adults, 2 Children':'2 adultos, 2 niños','4 Adults':'4 adultos','Happy Travelers':'Viajeros felices','2,847 Reviews':'2.847 reseñas','UNESCO Sites':'Sitios UNESCO','Local Support':'Soporte local','As seen in':'Visto en','🏆 Best Destination 2024, 2025, 2026':'🏆 Mejor destino 2024, 2025, 2026','Claim Discount →':'Obtener descuento →',
    'Spain — 2nd Most Visited':'España — 2º país más visitado','Catalonia — Own Nation':'Cataluña — identidad propia','Barcelona — Compact':'Barcelona — compacta','Sunny Days':'Días de sol','Why':'Por qué','Makes It Magic':'lo hace mágico','Bilingual:':'Bilingüe:','Catalan & Spanish — both official':'Catalán y español — ambos oficiales','Founded 15 BC':'Fundada en 15 a. C.','as Roman Barcino — 2,000 years layered':'como la romana Barcino — 2.000 años de historia','Catalan Art Nouveau — Gaudí & 2,000+ protected buildings':'Art Nouveau catalán — Gaudí y más de 2.000 edificios protegidos','"Barcelona is Catalonia — and that\'s why it\'s different." — Local saying':'"Barcelona es Cataluña — y por eso es diferente." — dicho local',
    '🎨 Architecture':'🎨 Arquitectura','City of Gaudí':'Ciudad de Gaudí','Explore Modernisme →':'Explorar Modernisme →','🏖 Beach':'🏖 Playa','Mediterranean Life':'Vida mediterránea','See Barceloneta →':'Ver Barceloneta →','🏛 History':'🏛 Historia','2,000 Years':'2.000 años','Walk El Gòtic →':'Caminar por El Gòtic →','🥘 Food':'🥘 Gastronomía','Michelin Heaven':'Paraíso Michelin','Taste →':'Probar →','⚽ Passion':'⚽ Pasión','Feel Barça →':'Sentir el Barça →','💃 Nightlife':'💃 Vida nocturna','All Night Long':'Toda la noche','Party →':'Salir →',
    'Best Price Guarantee':'Mejor precio garantizado','Found cheaper? We refund 110%.':'¿Lo encontraste más barato? Reembolsamos el 110%.','Free Cancellation':'Cancelación gratis','Up to 48h before — no questions.':'Hasta 48 h antes — sin preguntas.','24/7 Local Support':'Soporte local 24/7','Real humans in Barcelona, EN/ES/CA.':'Personas reales en Barcelona, ES/EN/CA.','Instant Confirmation':'Confirmación instantánea','Vouchers in 5 minutes by email & WhatsApp.':'Vales en 5 minutos por email y WhatsApp.',
    'El Gòtic • 15 BC':'El Gòtic • 15 a. C.','1. Get Lost in':'1. Piérdete en','Best with no map in the morning — follow the smell of bravas.':'Mejor sin mapa por la mañana — sigue el olor de las bravas.','Cathedral & MUHBA Roman walls':'Catedral y murallas romanas del MUHBA','El Born & Picasso Museum':'El Born y Museo Picasso','Tapas crawl locals love':'Ruta de tapas favorita de los locales','Tip: Free walking tour daily 10:00 Plaça Catalunya.':'Consejo: walking tour gratis todos los días a las 10:00 en Plaça Catalunya.','Gaudí • 1882 → Now':'Gaudí • 1882 → hoy','2. Step Into':'2. Entra en','Gaudí\'s Dream':'el sueño de Gaudí','Sagrada — book 2 weeks ahead':'Sagrada — reserva con 2 semanas de antelación','Park Güell at sunrise — best light, no queue':'Park Güell al amanecer — mejor luz, sin cola','Passeig de Gràcia: open-air museum':'Passeig de Gràcia: museo al aire libre','La Boqueria • Since 1217':'La Boqueria • Desde 1217','3. Taste':'3. Prueba','Heaven':'el paraíso','Paella with sea view — Barceloneta':'Paella con vistas al mar — Barceloneta','Vermouth + conservas 12:00 ritual':'Vermut + conservas: ritual de las 12:00','Churros at Granja Viader (1870)':'Churros en Granja Viader (1870)',
    'Where in the World':'Dónde está','Heart of the':'Corazón del','Mediterranean':'Mediterráneo','📍 Location':'📍 Ubicación','NE Spain, Costa Brava, Pyrenees 1.5h':'NE de España, Costa Brava, Pirineos a 1,5 h','🚇 Getting Around':'🚇 Cómo moverse','Walkable + metro + 7km beach bike lane':'A pie + metro + 7 km de carril bici junto al mar','🛡 Safety':'🛡 Seguridad','Very safe — watch pickpockets in crowds':'Muy segura — cuidado con carteristas en multitudes','Open in Google Maps →':'Abrir en Google Maps →','Culture':'Cultura','Alive.':'Viva.','Language':'Idioma','More Than a Club':'Más que un club','Festivals':'Festivales',
    'More of Spain':'Más de España','Barcelona is the Start.':'Barcelona es el comienzo.','Spain Has Much More.':'España tiene mucho más.','Combine the Mediterranean energy of Barcelona with Madrid, Andalusia and Valencia.':'Combina la energía mediterránea de Barcelona con Madrid, Andalucía y Valencia.','Capital':'Capital','Prado Museum, Retiro Park, royal history, tapas neighborhoods and late-night city life.':'Museo del Prado, Parque del Retiro, historia real, barrios de tapas y vida nocturna.','Southern Spain':'Sur de España','Andalusia':'Andalucía','Seville, Granada and Córdoba: flamenco, white villages, Moorish palaces and warm evenings.':'Sevilla, Granada y Córdoba: flamenco, pueblos blancos, palacios moriscos y noches cálidas.','Valencia':'Valencia','City of Arts and Sciences, beaches, historic streets and the birthplace of paella.':'Ciudad de las Artes y las Ciencias, playas, calles históricas y cuna de la paella.',
    '€18 • Must-try':'€18 • Imprescindible','Saffron rice, Mediterranean seafood.':'Arroz con azafrán y marisco mediterráneo.','€6 • Tap':'€6 • Tapa','Spicy brava + aioli — judge a bar by its bravas.':'Salsa brava picante + alioli — juzga un bar por sus bravas.','€7 • Dessert':'€7 • Postre','14th century — older than crème brûlée.':'Siglo XIV — más antigua que la crème brûlée.','Vermouth & Conservas':'Vermut y conservas','€5 • Aperitivo':'€5 • Aperitivo','Reus vermouth + gourmet tin — 12:00 ritual.':'Vermut de Reus + conserva gourmet — ritual de las 12:00.',
    'Barcelona Escape':'Escapada Barcelona','Madrid & Barcelona':'Madrid y Barcelona','Andalusia Route':'Ruta por Andalucía','/person':'/persona','Barcelona essentials — Gaudí, Gothic Quarter and Mediterranean life':'Lo esencial de Barcelona — Gaudí, Barrio Gótico y vida mediterránea','✓ Flight + 3★ hotel in Barcelona':'✓ Vuelo + hotel 3★ en Barcelona','✓ Gothic Quarter & El Born walking tour':'✓ Tour a pie por el Barrio Gótico y El Born','✓ Breakfast':'✓ Desayuno','✓ Local support in Spain':'✓ Soporte local en España','Select Barcelona →':'Seleccionar Barcelona →','2 people, double room':'2 personas, habitación doble','★ Most Popular — Save':'★ Más popular — Ahorra','Two icons of Spain in one trip':'Dos iconos de España en un viaje','✓ Flight + 4★ hotels in Madrid and Barcelona':'✓ Vuelo + hoteles 4★ en Madrid y Barcelona','✓ High-speed train Madrid → Barcelona':'✓ Tren de alta velocidad Madrid → Barcelona','✓ Prado Museum + historic Madrid walk':'✓ Museo del Prado + paseo histórico por Madrid','✓ Full Gaudí experience in Barcelona':'✓ Experiencia completa de Gaudí en Barcelona','✓ Breakfast + 1 tapas dinner':'✓ Desayuno + 1 cena de tapas','Select Madrid & Barcelona →':'Seleccionar Madrid y Barcelona →','Best for a first trip to Spain':'Ideal para un primer viaje a España','Seville + Granada + Córdoba — southern Spain':'Sevilla + Granada + Córdoba — sur de España','✓ Flight + 4★ hotels in Spain':'✓ Vuelo + hoteles 4★ en España','✓ Seville historic center + flamenco show':'✓ Centro histórico de Sevilla + espectáculo flamenco','✓ Alhambra experience in Granada':'✓ Experiencia en la Alhambra de Granada','✓ Córdoba day trip':'✓ Excursión a Córdoba','✓ Breakfast + transfers between cities':'✓ Desayuno + traslados entre ciudades','Select Andalusia →':'Seleccionar Andalucía →','100% Spain • No destinations outside Spain':'100% España • Ningún destino fuera de España','Compare all Spain packages →':'Comparar todos los paquetes de España →','Pay in 12× interest-free • Spain itineraries only':'Paga en 12× sin intereses • Solo rutas por España',
    '📸 Share your trip #VisitBarcelona':'📸 Comparte tu viaje #VisitBarcelona','▶ Watch Official Video':'▶ Ver vídeo oficial','Travelers Love Us':'A los viajeros les encantamos','Plan Your Trip':'Planifica tu viaje','15 km from center':'15 km del centro','Best months':'Mejores meses','Very walkable':'Muy fácil a pie','🛡 Very Safe':'🛡 Muy segura','LGBTQ+ welcoming':'Acogedora para LGBTQ+',
    'Is Barcelona safe for tourists?':'¿Barcelona es segura para turistas?','Do I need Catalan language?':'¿Necesito hablar catalán?','What\'s included in packages?':'¿Qué incluyen los paquetes?','How far is beach from center?':'¿A qué distancia está la playa del centro?','When to book Sagrada Família?':'¿Cuándo reservar la Sagrada Família?','All packages stay in Spain. Choose Barcelona, Madrid + Barcelona, or Andalusia. Each includes flight, hotels and selected local experiences, with free cancellation up to 48h before.':'Todos los paquetes se mantienen en España. Elige Barcelona, Madrid + Barcelona o Andalucía. Cada uno incluye vuelo, hoteles y experiencias locales seleccionadas, con cancelación gratis hasta 48 h antes.',
    'By joining you agree to privacy policy. Unsubscribe anytime. 🔒 No spam.':'Al unirte aceptas la política de privacidad. Cancela cuando quieras. 🔒 Sin spam.','From':'Desde','• Flight + 4 Nights Hotel • Free cancellation':'• Vuelo + 4 noches de hotel • Cancelación gratis','✦ Secure booking • 50,000+ travelers • 4.9★ rated • ¡Visca Barça i Visca Catalunya!':'✦ Reserva segura • 50.000+ viajeros • 4,9★ • ¡Visca Barça i Visca Catalunya!',
    '✈ SPAIN 2026 — 3 PACKAGES':'✈ ESPAÑA 2026 — 3 PAQUETES','Choose Your':'Elige tu','Spain Experience':'experiencia en España','All itineraries are in Spain. Flight + hotel + tours included. 12× interest-free. Free cancellation.':'Todos los itinerarios son en España. Vuelo + hotel + tours incluidos. 12× sin intereses. Cancelación gratis.','from':'desde','Complete your booking':'Completa tu reserva','Full Name':'Nombre completo','Travel Date':'Fecha del viaje','1 traveler':'1 viajero','2 travelers':'2 viajeros','3 travelers':'3 viajeros','4+ travelers':'4+ viajeros','← Back':'← Volver','Confirm Booking →':'Confirmar reserva →','🔒 Secure • Free cancellation 48h • Instant confirmation':'🔒 Seguro • Cancelación gratis 48 h • Confirmación instantánea','Booking Confirmed! 🎉':'¡Reserva confirmada! 🎉','request received. Team will contact you in 2h.':'solicitud recibida. El equipo te contactará en 2 h.','Check email. Help?':'Revisa tu email. ¿Ayuda?','Continue Exploring →':'Seguir explorando →',
    'Official Barcelona travel 2026.':'Viajes Barcelona 2026.','Turisme de Barcelona partner.':'Socio de Turisme de Barcelona.','Explore':'Explorar','About Spain/Catalonia':'Sobre España/Cataluña','Why Barcelona':'Por qué Barcelona','Experiences':'Experiencias','Packages':'Paquetes','Help':'Ayuda','Contact 24/7':'Contacto 24/7','Terms':'Términos','Privacy':'Privacidad','© 2026 Visit Barcelona • Catalonia, Spain • Made with ❤️ in Barcelona':'© 2026 Visit Barcelona • Cataluña, España • Hecho con ❤️ en Barcelona'
  }
};


var supplementalTranslations={
pt:{
'300 sunny days, 9 UNESCO sites, world-class food. The only city where Gaudí, beach & Gothic history are 10 minutes apart.':'300 dias de sol, 9 patrimônios da UNESCO e gastronomia de nível mundial. A única cidade onde Gaudí, praia e história gótica ficam a 10 minutos.',
'Flamenco, tapas, Prado, Alhambra — and Barcelona as its creative capital.':'Flamenco, tapas, Prado, Alhambra — e Barcelona como sua capital criativa.',
'Own language (Catalan), parliament, Senyera flag since 9th century.':'Idioma próprio (catalão), parlamento e bandeira Senyera desde o século IX.',
'Beach to Gothic Quarter in 15 min. Metro + 7km beachfront cycle lane.':'Da praia ao Bairro Gótico em 15 min. Metrô + 7 km de ciclovia à beira-mar.',
'12°C winter, 29°C summer. Swimmable May–Oct. Best: Apr-Jun & Sep-Oct.':'12°C no inverno, 29°C no verão. Mar próprio para banho de maio a outubro. Melhor época: abr-jun e set-out.',
'Catalan Modernisme is bolder than French Art Nouveau — nature as architecture.':'O Modernisme catalão é mais ousado que o Art Nouveau francês — natureza transformada em arquitetura.',
'Roman Barcino → Gothic Quarter. Temple of Augustus, Cathedral (1298), Plaça Reial, El Call (Jewish quarter).':'Barcino romana → Bairro Gótico. Templo de Augusto, Catedral (1298), Plaça Reial e El Call (bairro judeu).',
'Language, towers, roses & football — Catalonia\'s heart beats loud.':'Idioma, torres humanas, rosas e futebol — o coração da Catalunha bate forte.',
'"Barcelona stole my heart. Premium package was flawless — every tour on time, hotel sea view incredible. 3 days became 3 weeks."':'"Barcelona roubou meu coração. O pacote Premium foi impecável — todos os passeios no horário e a vista para o mar do hotel era incrível. 3 dias viraram 3 semanas."',
'"Best city in Europe. Sagrada made me cry, La Boqueria made me want to move. Support team answered WhatsApp at 23:00!"':'"Melhor cidade da Europa. A Sagrada me fez chorar, La Boqueria me fez querer mudar para lá. O suporte respondeu no WhatsApp às 23h!"',
'"Luxury was worth every euro. Private Montserrat + yacht sunset = once in lifetime. Visca Catalunya!"':'"O Luxury valeu cada euro. Montserrat privativa + pôr do sol no iate = experiência única. Visca Catalunya!"',
'Premium • June 2025 • ⭐⭐⭐⭐⭐ Verified':'Premium • Junho de 2025 • ⭐⭐⭐⭐⭐ Verificado',
'Essential • Aug 2025 • ⭐⭐⭐⭐⭐ Verified':'Essential • Agosto de 2025 • ⭐⭐⭐⭐⭐ Verificado',
'Luxury • July 2025 • ⭐⭐⭐⭐⭐ Verified':'Luxury • Julho de 2025 • ⭐⭐⭐⭐⭐ Verificado',
'Yes — one of Europe\'s safest cities. Standard big-city care: keep phone in front pocket in Sagrada / Rambla crowds, use hotel safe. Violent crime is very rare. LGBTQ+ travelers report feeling very welcome.':'Sim — é uma das cidades mais seguras da Europa. Tenha os cuidados normais de uma cidade grande: proteja o celular em multidões na Sagrada/Rambla e use o cofre do hotel. Crimes violentos são muito raros.',
'No. Spanish + English is enough everywhere central. But "Bon dia" (good morning), "Merci" (thanks) makes locals smile — Catalan is appreciated, not required.':'Não. Espanhol + inglês são suficientes nas áreas centrais. Mas dizer "Bon dia" e "Merci" agrada os moradores — catalão é apreciado, mas não obrigatório.',
'Barceloneta beach is 15 min walk from Gothic Quarter, 10 min by metro L4. 4.5 km of city beaches — you can museum in morning, swim at 4pm, tapas at sunset.':'A praia da Barceloneta fica a 15 min a pé do Bairro Gótico ou 10 min pela linha L4 do metrô. São 4,5 km de praias urbanas — museu de manhã, praia à tarde e tapas no pôr do sol.',
'2 weeks ahead in high season (Jun-Sep), 3–5 days in low season. Our packages include skip-the-line — you don\'t queue. Park Güell best at sunrise (08:00 slot).':'Reserve com 2 semanas de antecedência na alta temporada (jun-set) e 3–5 dias na baixa. Nossos pacotes incluem acesso sem fila. O Park Güell é melhor ao nascer do sol (08:00).',
'Join 45,000 travelers. Monthly hidden bars, new Gaudí openings & secret sales — no spam.':'Junte-se a 45.000 viajantes. Todo mês: bares escondidos, novidades de Gaudí e promoções secretas — sem spam.',
'One flight away from Gaudí, beach & Catalan passion. Best price guaranteed.':'A um voo de Gaudí, praia e paixão catalã. Melhor preço garantido.',
'Spain only: flight + hotel + local experiences. Free cancellation and instant confirmation.':'Somente Espanha: voo + hotel + experiências locais. Cancelamento grátis e confirmação instantânea.',
'Spain Packages 2026':'Pacotes Espanha 2026','✓ Flight + 3★ Barcelona hotel':'✓ Voo + hotel 3★ em Barcelona','✓ Sagrada Família skip-the-line':'✓ Sagrada Família sem fila','✓ Gothic Quarter & El Born':'✓ Bairro Gótico e El Born','✓ 4★ hotels in both cities':'✓ Hotéis 4★ nas duas cidades','✓ High-speed train':'✓ Trem de alta velocidade','✓ Prado + historic Madrid':'✓ Prado + Madrid histórico','✓ Full Gaudí experience':'✓ Experiência completa de Gaudí','✓ Seville + Granada + Córdoba':'✓ Sevilha + Granada + Córdoba','✓ Alhambra experience':'✓ Experiência na Alhambra','✓ Flamenco show':'✓ Show de flamenco','✓ Intercity transfers':'✓ Traslados entre cidades','✓ Breakfast + tapas dinner':'✓ Café da manhã + jantar de tapas','Andalusia €1,399':'Andaluzia €1.399','★ Most Popular':'★ Mais popular',
'Choose your dates':'Escolha suas datas','Search Packages →':'Buscar pacotes →','Your Story':'Sua história','Starts in':'Começa em','Your Barcelona Story':'Sua história em Barcelona','Starts Now.':'Começa agora.','What Will You Do':'O que você vai fazer','First?':'primeiro?','Not Just a City.':'Não é só uma cidade.','A Country Inside a Country.':'Um país dentro de um país.','One City.':'Uma cidade.','Six Reasons Zero Regrets.':'Seis motivos, zero arrependimento.','Barcelona in':'Barcelona em','Frames.':'imagens.','Good to Know':'Bom saber','Before You Go.':'antes de ir.','Answers':'Respostas','Before You Ask.':'antes de perguntar.','Get':'Ganhe','your first trip':'na sua primeira viagem','Save':'Economize','on Premium & Luxury — ends in':'no Premium e Luxury — termina em'
},
es:{
'300 sunny days, 9 UNESCO sites, world-class food. The only city where Gaudí, beach & Gothic history are 10 minutes apart.':'300 días de sol, 9 sitios UNESCO y gastronomía de nivel mundial. La única ciudad donde Gaudí, playa e historia gótica están a 10 minutos.',
'Flamenco, tapas, Prado, Alhambra — and Barcelona as its creative capital.':'Flamenco, tapas, Prado, Alhambra — y Barcelona como su capital creativa.',
'Own language (Catalan), parliament, Senyera flag since 9th century.':'Idioma propio (catalán), parlamento y bandera Senyera desde el siglo IX.',
'Beach to Gothic Quarter in 15 min. Metro + 7km beachfront cycle lane.':'De la playa al Barrio Gótico en 15 min. Metro + 7 km de carril bici junto al mar.',
'12°C winter, 29°C summer. Swimmable May–Oct. Best: Apr-Jun & Sep-Oct.':'12°C en invierno, 29°C en verano. Mar apto para baño de mayo a octubre. Mejor época: abr-jun y sep-oct.',
'Catalan Modernisme is bolder than French Art Nouveau — nature as architecture.':'El Modernisme catalán es más atrevido que el Art Nouveau francés — la naturaleza convertida en arquitectura.',
'Roman Barcino → Gothic Quarter. Temple of Augustus, Cathedral (1298), Plaça Reial, El Call (Jewish quarter).':'Barcino romana → Barrio Gótico. Templo de Augusto, Catedral (1298), Plaça Reial y El Call (barrio judío).',
'Language, towers, roses & football — Catalonia\'s heart beats loud.':'Idioma, torres humanas, rosas y fútbol — el corazón de Cataluña late fuerte.',
'"Barcelona stole my heart. Premium package was flawless — every tour on time, hotel sea view incredible. 3 days became 3 weeks."':'"Barcelona me robó el corazón. El paquete Premium fue impecable — todos los tours puntuales y la vista al mar del hotel increíble. 3 días se convirtieron en 3 semanas."',
'"Best city in Europe. Sagrada made me cry, La Boqueria made me want to move. Support team answered WhatsApp at 23:00!"':'"La mejor ciudad de Europa. La Sagrada me hizo llorar, La Boqueria me hizo querer mudarme. ¡El equipo respondió por WhatsApp a las 23:00!"',
'"Luxury was worth every euro. Private Montserrat + yacht sunset = once in lifetime. Visca Catalunya!"':'"Luxury valió cada euro. Montserrat privada + puesta de sol en yate = experiencia única. ¡Visca Catalunya!"',
'Premium • June 2025 • ⭐⭐⭐⭐⭐ Verified':'Premium • Junio de 2025 • ⭐⭐⭐⭐⭐ Verificado','Essential • Aug 2025 • ⭐⭐⭐⭐⭐ Verified':'Essential • Agosto de 2025 • ⭐⭐⭐⭐⭐ Verificado','Luxury • July 2025 • ⭐⭐⭐⭐⭐ Verified':'Luxury • Julio de 2025 • ⭐⭐⭐⭐⭐ Verificado',
'Yes — one of Europe\'s safest cities. Standard big-city care: keep phone in front pocket in Sagrada / Rambla crowds, use hotel safe. Violent crime is very rare. LGBTQ+ travelers report feeling very welcome.':'Sí — es una de las ciudades más seguras de Europa. Toma las precauciones normales de una gran ciudad: protege el móvil entre multitudes en Sagrada/Rambla y usa la caja fuerte del hotel. Los delitos violentos son muy raros.',
'No. Spanish + English is enough everywhere central. But "Bon dia" (good morning), "Merci" (thanks) makes locals smile — Catalan is appreciated, not required.':'No. Español + inglés son suficientes en las zonas céntricas. Pero decir "Bon dia" y "Merci" hace sonreír a los locales — el catalán se agradece, pero no es obligatorio.',
'Barceloneta beach is 15 min walk from Gothic Quarter, 10 min by metro L4. 4.5 km of city beaches — you can museum in morning, swim at 4pm, tapas at sunset.':'La playa de la Barceloneta está a 15 min a pie del Barrio Gótico o 10 min en metro L4. Hay 4,5 km de playas urbanas — museo por la mañana, playa por la tarde y tapas al atardecer.',
'2 weeks ahead in high season (Jun-Sep), 3–5 days in low season. Our packages include skip-the-line — you don\'t queue. Park Güell best at sunrise (08:00 slot).':'Reserva con 2 semanas de antelación en temporada alta (jun-sep) y 3–5 días en temporada baja. Nuestros paquetes incluyen acceso sin cola. Park Güell es mejor al amanecer (08:00).',
'Join 45,000 travelers. Monthly hidden bars, new Gaudí openings & secret sales — no spam.':'Únete a 45.000 viajeros. Cada mes: bares escondidos, novedades de Gaudí y ofertas secretas — sin spam.',
'One flight away from Gaudí, beach & Catalan passion. Best price guaranteed.':'A un vuelo de Gaudí, playa y pasión catalana. Mejor precio garantizado.',
'Spain only: flight + hotel + local experiences. Free cancellation and instant confirmation.':'Solo España: vuelo + hotel + experiencias locales. Cancelación gratis y confirmación instantánea.',
'Spain Packages 2026':'Paquetes España 2026','✓ Flight + 3★ Barcelona hotel':'✓ Vuelo + hotel 3★ en Barcelona','✓ Sagrada Família skip-the-line':'✓ Sagrada Família sin cola','✓ Gothic Quarter & El Born':'✓ Barrio Gótico y El Born','✓ 4★ hotels in both cities':'✓ Hoteles 4★ en ambas ciudades','✓ High-speed train':'✓ Tren de alta velocidad','✓ Prado + historic Madrid':'✓ Prado + Madrid histórico','✓ Full Gaudí experience':'✓ Experiencia completa de Gaudí','✓ Seville + Granada + Córdoba':'✓ Sevilla + Granada + Córdoba','✓ Alhambra experience':'✓ Experiencia en la Alhambra','✓ Flamenco show':'✓ Espectáculo de flamenco','✓ Intercity transfers':'✓ Traslados entre ciudades','✓ Breakfast + tapas dinner':'✓ Desayuno + cena de tapas','Andalusia €1,399':'Andalucía €1.399','★ Most Popular':'★ Más popular',
'Choose your dates':'Elige tus fechas','Search Packages →':'Buscar paquetes →','Your Story':'Tu historia','Starts in':'Empieza en','Your Barcelona Story':'Tu historia en Barcelona','Starts Now.':'Empieza ahora.','What Will You Do':'¿Qué harás','First?':'primero?','Not Just a City.':'No es solo una ciudad.','A Country Inside a Country.':'Un país dentro de un país.','One City.':'Una ciudad.','Six Reasons Zero Regrets.':'Seis razones, cero arrepentimientos.','Barcelona in':'Barcelona en','Frames.':'imágenes.','Good to Know':'Bueno saber','Before You Go.':'antes de ir.','Answers':'Respuestas','Before You Ask.':'antes de preguntar.','Get':'Consigue','your first trip':'en tu primer viaje','Save':'Ahorra','on Premium & Luxury — ends in':'en Premium y Luxury — termina en'
}};


// ===== AUTOMATIC DOM TRANSLATOR V4 =====
// This handles plain text nodes that are split across <strong>, <span>, <em>, etc.
// It also watches for text inserted later (modal/success messages/dynamic UI).
var autoNodeTranslations = {
  pt: {
    'CATALONIA • SPAIN • EST. 15 BC':'CATALUNHA • ESPANHA • DESDE 15 A.C.',
    '⭐⭐⭐⭐⭐ 4.8/5 on Trustpilot (2,847)':'⭐⭐⭐⭐⭐ 4,8/5 no Trustpilot (2.847)',
    '🔒 SSL Secure • ATOL • IATA':'🔒 SSL Seguro • ATOL • IATA',
    'Limited Spring Offer:':'Oferta de Primavera:',
    'on Premium & Luxury — ends in':'no Premium e Luxury — termina em',
    'Barcelona is capital of':'Barcelona é a capital da',
    '— not "just Spain". Catalan is spoken by 9M people, you\'ll hear':'— não é "apenas Espanha". O catalão é falado por 9 milhões de pessoas; você ouvirá',
    'before "Buenos días".':'antes de "Buenos días".',
    'The Senyera (yellow-red stripes) is Europe\'s oldest flag. That pride makes the city more creative, independent and welcoming.':'A Senyera (listras amarelas e vermelhas) é uma das bandeiras mais antigas da Europa. Esse orgulho torna a cidade mais criativa e acolhedora.',
    'Sagrada Família, Park Güell, Casa Batlló':'Sagrada Família, Park Güell, Casa Batlló',
    '— 7 UNESCO sites. Surreal, colorful, unforgettable.':'— 7 locais UNESCO. Surreal, colorido e inesquecível.',
    '4.5 km of city beaches.':'4,5 km de praias urbanas.',
    'Museum in the morning, swim at Barceloneta at 4pm.':'Museu de manhã, banho na Barceloneta às 16h.',
    'Roman walls, Gothic Quarter, El Call Jewish quarter. Every alley is a time machine.':'Muralhas romanas, Bairro Gótico e o bairro judeu El Call. Cada viela é uma viagem no tempo.',
    '24 stars, La Boqueria since 1217, tapas, paella. Capital of Catalan cuisine.':'24 estrelas Michelin, La Boqueria desde 1217, tapas e paella. Capital da culinária catalã.',
    'Camp Nou 99,354 seats':'Camp Nou, 99.354 lugares',
    '— Europe\'s biggest. Football as identity.':'— um dos maiores da Europa. Futebol como identidade.',
    'La Mercè, Primavera, Sónar, flamenco, beach clubs. 365 nights a year.':'La Mercè, Primavera, Sónar, flamenco e beach clubs. 365 noites por ano.',
    'Roman Barcino → Gothic Quarter. Temple of Augustus, Cathedral (1298), Plaça Reial, El Call (Jewish quarter).':'Barcino romana → Bairro Gótico. Templo de Augusto, Catedral (1298), Plaça Reial e El Call (bairro judeu).',
    '— only unfinished UNESCO site, 18 towers. Park Güell mosaic salamander, Casa Batlló dragon roof, La Pedrera.':'— obra inacabada reconhecida pela UNESCO, com 18 torres. A salamandra de mosaico do Park Güell, o telhado de dragão da Casa Batlló e La Pedrera.',
    '— 200 stalls, jamón ibérico, cava, fruit mountains. Catalan':'— 200 bancas, jamón ibérico, cava e montanhas de frutas. A culinária catalã',
    ': crema catalana, fideuà, calçots.':': crema catalana, fideuà e calçots.',
    '2h from London, 1h from Paris, 8h from NYC. BCN Airport 15 km from center — Aerobús 35 min, metro L9.':'2h de Londres, 1h de Paris e 8h de Nova York. Aeroporto BCN a 15 km do centro — Aerobús em 35 min e metrô L9.',
    'Prado Museum, Retiro Park, royal history, tapas neighborhoods and late-night city life.':'Museu do Prado, Parque do Retiro, história real, bairros de tapas e vida noturna.',
    'Seville, Granada and Córdoba: flamenco, white villages, Moorish palaces and warm evenings.':'Sevilha, Granada e Córdoba: flamenco, vilas brancas, palácios mouros e noites agradáveis.',
    'City of Arts and Sciences, beaches, historic streets and the birthplace of paella.':'Cidade das Artes e das Ciências, praias, ruas históricas e berço da paella.',
    'Sarah Mitchell, USA':'Sarah Mitchell, EUA',
    'James Carter, UK':'James Carter, Reino Unido',
    '✈ BCN Airport':'✈ Aeroporto BCN',
    '💶 Euro (€)':'💶 Euro (€)',
    '🗣 Catalan + Spanish':'🗣 Catalão + Espanhol',
    '☀ Apr–Jun / Sep–Oct':'☀ Abr–Jun / Set–Out',
    '🚇 Walk + Metro':'🚇 A pé + Metrô',
    'All packages stay in Spain. Choose Barcelona, Madrid + Barcelona, or Andalusia. Each includes flight, hotels and selected local experiences, with free cancellation up to 48h before.':'Todos os pacotes ficam na Espanha. Escolha Barcelona, Madrid + Barcelona ou Andaluzia. Todos incluem voo, hotéis e experiências locais selecionadas, com cancelamento grátis até 48h antes.',
    'By joining you agree to privacy policy. Unsubscribe anytime. 🔒 No spam.':'Ao participar, você concorda com a política de privacidade. Cancele a inscrição quando quiser. 🔒 Sem spam.',
    'From':'A partir de',
    '• Flight + 4 Nights Hotel • Free cancellation':'• Voo + 4 noites de hotel • Cancelamento grátis',
    '✦ Secure booking • 50,000+ travelers • 4.9★ rated • ¡Visca Barça i Visca Catalunya!':'✦ Reserva segura • 50.000+ viajantes • Nota 4,9★ • ¡Visca Barça i Visca Catalunya!',
    '✈ SPAIN 2026 — 3 PACKAGES':'✈ ESPANHA 2026 — 3 PACOTES',
    'Choose Your':'Escolha sua',
    'Spain Experience':'Experiência na Espanha',
    'All itineraries are in Spain. Flight + hotel + tours included. 12× interest-free. Free cancellation.':'Todos os roteiros são na Espanha. Voo + hotel + passeios incluídos. 12× sem juros. Cancelamento grátis.',
    'from':'a partir de',
    'Complete your booking':'Complete sua reserva',
    'Full Name':'Nome completo',
    'Email':'E-mail',
    'Travel Date':'Data da viagem',
    'Travelers':'Viajantes',
    '1 traveler':'1 viajante',
    '2 travelers':'2 viajantes',
    '3 travelers':'3 viajantes',
    '4+ travelers':'4+ viajantes',
    '← Back':'← Voltar',
    'Confirm Booking →':'Confirmar reserva →',
    '🔒 Secure • Free cancellation 48h • Instant confirmation':'🔒 Seguro • Cancelamento grátis até 48h • Confirmação instantânea',
    'Booking Confirmed! 🎉':'Reserva confirmada! 🎉',
    'Your':'Sua',
    'request received. Team will contact you in 2h.':'solicitação foi recebida. A equipe entrará em contato em até 2h.',
    'Check email. Help?':'Confira seu e-mail. Precisa de ajuda?',
    'Continue Exploring →':'Continuar explorando →',
    'Official Barcelona travel 2026.':'Viagens para Barcelona 2026.',
    'Turisme de Barcelona partner.':'Parceiro do Turisme de Barcelona.',
    'ATOL • IATA • SSL Secure.':'ATOL • IATA • SSL Seguro.',
    'Explore':'Explorar',
    'About Spain/Catalonia':'Sobre Espanha/Catalunha',
    'Why Barcelona':'Por que Barcelona',
    'Experiences':'Experiências',
    'Gallery':'Galeria',
    'Packages':'Pacotes',
    'Help':'Ajuda',
    'Contact 24/7':'Contato 24/7',
    'Terms':'Termos',
    'Privacy':'Privacidade',
    '© 2026 Visit Barcelona • Catalonia, Spain • Made with ❤️ in Barcelona':'© 2026 Visit Barcelona • Catalunha, Espanha • Feito com ❤️ em Barcelona'
  },
  es: {
    'CATALONIA • SPAIN • EST. 15 BC':'CATALUÑA • ESPAÑA • DESDE 15 A.C.',
    '⭐⭐⭐⭐⭐ 4.8/5 on Trustpilot (2,847)':'⭐⭐⭐⭐⭐ 4,8/5 en Trustpilot (2.847)',
    '🔒 SSL Secure • ATOL • IATA':'🔒 SSL Seguro • ATOL • IATA',
    'Limited Spring Offer:':'Oferta de Primavera:',
    'on Premium & Luxury — ends in':'en Premium y Luxury — termina en',
    'Barcelona is capital of':'Barcelona es la capital de',
    '— not "just Spain". Catalan is spoken by 9M people, you\'ll hear':'— no es "solo España". El catalán lo hablan 9 millones de personas; escucharás',
    'before "Buenos días".':'antes de "Buenos días".',
    'The Senyera (yellow-red stripes) is Europe\'s oldest flag. That pride makes the city more creative, independent and welcoming.':'La Senyera (franjas amarillas y rojas) es una de las banderas más antiguas de Europa. Ese orgullo hace la ciudad más creativa y acogedora.',
    '— 7 UNESCO sites. Surreal, colorful, unforgettable.':'— 7 lugares UNESCO. Surrealista, colorido e inolvidable.',
    '4.5 km of city beaches.':'4,5 km de playas urbanas.',
    'Museum in the morning, swim at Barceloneta at 4pm.':'Museo por la mañana, baño en la Barceloneta a las 16:00.',
    'Roman walls, Gothic Quarter, El Call Jewish quarter. Every alley is a time machine.':'Murallas romanas, Barrio Gótico y el barrio judío El Call. Cada callejón es una máquina del tiempo.',
    '24 stars, La Boqueria since 1217, tapas, paella. Capital of Catalan cuisine.':'24 estrellas Michelin, La Boqueria desde 1217, tapas y paella. Capital de la cocina catalana.',
    'Camp Nou 99,354 seats':'Camp Nou, 99.354 asientos',
    '— Europe\'s biggest. Football as identity.':'— uno de los más grandes de Europa. Fútbol como identidad.',
    'La Mercè, Primavera, Sónar, flamenco, beach clubs. 365 nights a year.':'La Mercè, Primavera, Sónar, flamenco y beach clubs. 365 noches al año.',
    'Roman Barcino → Gothic Quarter. Temple of Augustus, Cathedral (1298), Plaça Reial, El Call (Jewish quarter).':'Barcino romana → Barrio Gótico. Templo de Augusto, Catedral (1298), Plaça Reial y El Call (barrio judío).',
    '— only unfinished UNESCO site, 18 towers. Park Güell mosaic salamander, Casa Batlló dragon roof, La Pedrera.':'— obra inacabada reconocida por la UNESCO, con 18 torres. La salamandra de mosaico del Park Güell, el tejado de dragón de Casa Batlló y La Pedrera.',
    '— 200 stalls, jamón ibérico, cava, fruit mountains. Catalan':'— 200 puestos, jamón ibérico, cava y montañas de fruta. La cocina catalana',
    ': crema catalana, fideuà, calçots.':': crema catalana, fideuà y calçots.',
    '2h from London, 1h from Paris, 8h from NYC. BCN Airport 15 km from center — Aerobús 35 min, metro L9.':'2h de Londres, 1h de París y 8h de Nueva York. Aeropuerto BCN a 15 km del centro — Aerobús en 35 min y metro L9.',
    'Prado Museum, Retiro Park, royal history, tapas neighborhoods and late-night city life.':'Museo del Prado, Parque del Retiro, historia real, barrios de tapas y vida nocturna.',
    'Seville, Granada and Córdoba: flamenco, white villages, Moorish palaces and warm evenings.':'Sevilla, Granada y Córdoba: flamenco, pueblos blancos, palacios árabes y noches agradables.',
    'City of Arts and Sciences, beaches, historic streets and the birthplace of paella.':'Ciudad de las Artes y las Ciencias, playas, calles históricas y cuna de la paella.',
    'Sarah Mitchell, USA':'Sarah Mitchell, EE. UU.',
    'James Carter, UK':'James Carter, Reino Unido',
    '✈ BCN Airport':'✈ Aeropuerto BCN',
    '🗣 Catalan + Spanish':'🗣 Catalán + Español',
    '☀ Apr–Jun / Sep–Oct':'☀ Abr–Jun / Sep–Oct',
    '🚇 Walk + Metro':'🚇 A pie + Metro',
    'All packages stay in Spain. Choose Barcelona, Madrid + Barcelona, or Andalusia. Each includes flight, hotels and selected local experiences, with free cancellation up to 48h before.':'Todos los paquetes permanecen en España. Elige Barcelona, Madrid + Barcelona o Andalucía. Todos incluyen vuelo, hoteles y experiencias locales seleccionadas, con cancelación gratis hasta 48h antes.',
    'By joining you agree to privacy policy. Unsubscribe anytime. 🔒 No spam.':'Al unirte aceptas la política de privacidad. Cancela la suscripción cuando quieras. 🔒 Sin spam.',
    'From':'Desde',
    '• Flight + 4 Nights Hotel • Free cancellation':'• Vuelo + 4 noches de hotel • Cancelación gratis',
    '✦ Secure booking • 50,000+ travelers • 4.9★ rated • ¡Visca Barça i Visca Catalunya!':'✦ Reserva segura • 50.000+ viajeros • Valoración 4,9★ • ¡Visca Barça i Visca Catalunya!',
    '✈ SPAIN 2026 — 3 PACKAGES':'✈ ESPAÑA 2026 — 3 PAQUETES',
    'Choose Your':'Elige tu',
    'Spain Experience':'Experiencia en España',
    'All itineraries are in Spain. Flight + hotel + tours included. 12× interest-free. Free cancellation.':'Todos los itinerarios son en España. Vuelo + hotel + tours incluidos. 12× sin intereses. Cancelación gratis.',
    'from':'desde',
    'Complete your booking':'Completa tu reserva',
    'Full Name':'Nombre completo',
    'Email':'Email',
    'Travel Date':'Fecha del viaje',
    'Travelers':'Viajeros',
    '1 traveler':'1 viajero',
    '2 travelers':'2 viajeros',
    '3 travelers':'3 viajeros',
    '4+ travelers':'4+ viajeros',
    '← Back':'← Volver',
    'Confirm Booking →':'Confirmar reserva →',
    '🔒 Secure • Free cancellation 48h • Instant confirmation':'🔒 Seguro • Cancelación gratis hasta 48h • Confirmación instantánea',
    'Booking Confirmed! 🎉':'¡Reserva confirmada! 🎉',
    'Your':'Tu',
    'request received. Team will contact you in 2h.':'solicitud fue recibida. El equipo se pondrá en contacto en hasta 2h.',
    'Check email. Help?':'Revisa tu email. ¿Necesitas ayuda?',
    'Continue Exploring →':'Seguir explorando →',
    'Official Barcelona travel 2026.':'Viajes a Barcelona 2026.',
    'Turisme de Barcelona partner.':'Socio de Turisme de Barcelona.',
    'ATOL • IATA • SSL Secure.':'ATOL • IATA • SSL Seguro.',
    'Explore':'Explorar',
    'About Spain/Catalonia':'Sobre España/Cataluña',
    'Why Barcelona':'Por qué Barcelona',
    'Experiences':'Experiencias',
    'Gallery':'Galería',
    'Packages':'Paquetes',
    'Help':'Ayuda',
    'Contact 24/7':'Contacto 24/7',
    'Terms':'Términos',
    'Privacy':'Privacidad',
    '© 2026 Visit Barcelona • Catalonia, Spain • Made with ❤️ in Barcelona':'© 2026 Visit Barcelona • Cataluña, España • Hecho con ❤️ en Barcelona'
  }
};

(function(){
  var originalText = new WeakMap();
  var translating = false;
  var observerTimer = null;

  function mergedDictionary(lang){
    return Object.assign(
      {},
      (typeof deepTranslations !== 'undefined' ? deepTranslations[lang] : {}) || {},
      (typeof supplementalTranslations !== 'undefined' ? supplementalTranslations[lang] : {}) || {},
      autoNodeTranslations[lang] || {}
    );
  }

  function translateTextNode(node, lang, dict){
    if(!node || !node.parentElement) return;
    if(node.parentElement.closest('script,style,noscript,[data-no-translate]')) return;
    if(!node.nodeValue || !node.nodeValue.trim()) return;

    if(!originalText.has(node)) originalText.set(node, node.nodeValue);

    var raw = originalText.get(node);
    var leading = (raw.match(/^\s*/) || [''])[0];
    var trailing = (raw.match(/\s*$/) || [''])[0];
    var key = raw.trim();

    if(lang === 'en'){
      node.nodeValue = raw;
      return;
    }

    node.nodeValue = leading + (dict[key] || key) + trailing;
  }

  function translateAttributes(lang){
    var placeholderMap = {
      pt:{'Your email':'Seu e-mail','Alex Johnson':'Alex Silva'},
      es:{'Your email':'Tu email','Alex Johnson':'Alex García'}
    };
    document.querySelectorAll('[placeholder]').forEach(function(el){
      if(!el.dataset.i18nOriginalPlaceholder) el.dataset.i18nOriginalPlaceholder = el.getAttribute('placeholder') || '';
      var original = el.dataset.i18nOriginalPlaceholder;
      el.setAttribute('placeholder', lang === 'en' ? original : ((placeholderMap[lang]||{})[original] || original));
    });
  }

  window.translateSiteDom = function(lang){
    if(translating || !document.body) return;
    translating = true;
    try{
      var dict = mergedDictionary(lang);
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode:function(node){
          if(!node.parentElement) return NodeFilter.FILTER_REJECT;
          if(node.parentElement.closest('script,style,noscript,[data-no-translate]')) return NodeFilter.FILTER_REJECT;
          if(!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes=[], n;
      while((n=walker.nextNode())) nodes.push(n);
      nodes.forEach(function(node){ translateTextNode(node,lang,dict); });
      translateAttributes(lang);
    } finally {
      translating = false;
    }
  };

  function currentLang(){
    try { return localStorage.getItem('barcelona-lang') || 'en'; }
    catch(e){ return 'en'; }
  }

  function installObserver(){
    if(!document.body || window.__barcelonaTranslationObserver) return;
    var obs = new MutationObserver(function(mutations){
      if(translating) return;
      clearTimeout(observerTimer);
      observerTimer = setTimeout(function(){
        window.translateSiteDom(currentLang());
      }, 40);
    });
    obs.observe(document.body,{childList:true,subtree:true,characterData:true});
    window.__barcelonaTranslationObserver = obs;
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded',function(){
      installObserver();
      window.translateSiteDom(currentLang());
    });
  } else {
    installObserver();
    window.translateSiteDom(currentLang());
  }
})();

