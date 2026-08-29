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
    packagesEyebrow:'Packages 2026', packagesTitle:'Pick Your <em>Barcelona.</em>', packagesSub:'Flight + hotel + experiences. Pay in 12x. Free cancellation. Best price guaranteed.',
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
    packagesEyebrow:'Pacotes 2026', packagesTitle:'Escolha Sua <em>Barcelona.</em>', packagesSub:'Voo + hotel + experi\u00EAncias. Pague em 12x. Cancelamento gr\u00E1tis. Melhor pre\u00E7o garantido.',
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
    packagesEyebrow:'Paquetes 2026', packagesTitle:'Elige Tu <em>Barcelona.</em>', packagesSub:'Vuelo + hotel + experiencias. Paga en 12x. Cancelaci\u00F3n gratis. Mejor precio garantizado.',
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
