/* ==========================================================================
   ZINGO WEBSITE — ALL THE TEXT, LINKS AND PHOTOS LIVE HERE
   --------------------------------------------------------------------------
   HOW TO EDIT
   • Change only the words inside the "quotes".
   • Keep the quotes " " and the comma at the end of each line.
   • To add a FAQ, farmers market or hours line: copy one { ... }, block,
     paste it right below, and change the words.
   • Photos: put the photo in the "photos" folder, then type its file name
     in photo: "" (example: photo: "taquiza.jpg"). Leave it "" to show
     an empty box. Always describe the photo in alt: "" (for blind visitors).
   • Save the file, then re-upload the whole folder to Cloudflare Pages.
   ========================================================================== */

const ZINGO = {

  /* ---------- BUSINESS INFO (shows up on every page) ----------
     Keep the name, address, phone and hours EXACTLY the same as on Google,
     Yelp, Toast and Instagram — search engines and AI tools check they match. */
  name:       "Zingo Tacos al Carbón",
  siteUrl:    "https://zingotacos.pages.dev",     // ← change to your own domain when you add one
  description: "Family-owned Mexican restaurant in El Sereno, Los Angeles. Tacos al carbón since 1992. Taco catering across Los Angeles County and farmers markets every week.",
  phone:      "(323) 332-2517",
  address:    "5234 Valley Blvd",
  city:       "Los Angeles, CA 90032",
  hours: [
    { days: "Monday",     time: "Closed" },   // ← VERIFY all hours before publishing
    { days: "Tue – Thu",  time: "9:00 AM – 9:00 PM", code: "Tu-Th 09:00-21:00" },   // code is for Google
    { days: "Fri – Sat",  time: "9:00 AM – 10:00 PM", code: "Fr-Sa 09:00-22:00" },
    // ← ADD Sunday hours here
  ],
  // Photo spaces: true = show the empty tan boxes until you add photos/videos; false = hide empty ones.
  showEmptySlots: true,
  orderLink:  "https://order.toasttab.com/online/zingo-tacos-5234-valley-blvd",   // Toast online ordering
  instagram:  "https://www.instagram.com/",         // ← your Instagram link
  googleReviews: "",   // ← your Google review link (Google Business Profile → "Ask for reviews"). Empty = opens Zingo on Google Maps
  yelp:          "",   // ← your Yelp page link. Empty = opens a Yelp search for Zingo Tacos
  formID:     "YOUR_FORM_ID",                       // ← from formspree.io (for both forms)
  adobeFontsID: "",   // ← paste your Adobe Fonts Web Project ID here to switch to the real Sofia Pro (see HOW-TO-EDIT.txt)
  footerTagline: "Sabor a tradición",
  footerNote:    "© 2026 Zingo Tacos al Carbón · Family-owned in El Sereno, Los Angeles since 1992",

  /* ---------- SEARCH TITLES & DESCRIPTIONS (what Google and AI tools show) ---------- */
  seo: {
    account:  { title: "My Account | Zingo Tacos al Carbón", description: "Zingo Tacos customer account." },
    home:     { title: "Zingo Tacos al Carbón | Charcoal-Grilled Tacos in El Sereno, Los Angeles",
                description: "Family-owned Mexican restaurant in El Sereno, Los Angeles. Tacos al carbón since 1992. Order online, book taco catering across Los Angeles County or find us at the farmers market." },
    catering: { title: "Mexican Catering Los Angeles | Tacos & Burritos | Zingo Tacos",
                description: "Family-owned Mexican catering in Los Angeles since 1992. Full-service taquizas, Taquiza To-Go taco bars, and burrito boxes for weddings, corporate events, and more." },
    markets:  { title: "Farmers Markets | Zingo Tacos al Carbón in Los Angeles",
                description: "Tacos al carbón at Los Angeles farmers markets: LMU Wellness Wednesday, Woodland Hills Kaiser and Playa Vista. Same carbón, same sazón since 1992." },
    contact:  { title: "Contact & Visit | Zingo Tacos al Carbón, El Sereno, Los Angeles",
                description: "Zingo Tacos al Carbón, 5234 Valley Blvd, El Sereno, Los Angeles. Call (323) 332-2517 for orders, taco catering and questions." },
  },

  /* ---------- MENU NAMES (top of every page + homepage) ---------- */
  nav: {
    order:    { name: "Order",           sub: "El Sereno" },
    catering: { name: "Catering",        sub: "Taquizas & events" },
    markets:  { name: "Find the Carbón", sub: "Farmers markets" },
    contact:  { name: "Contact us",      sub: "" },
  },

  /* ---------- HOMEPAGE ---------- */
  home: {
    photo:   "",    // full-screen background photo, e.g. "home.jpg" (wide, 2400px). Also used as the video's first frame.
    video:   "",    // OPTIONAL full-screen background video, e.g. "home.mp4" (muted loop, 10–20 sec, under 10 MB)
    subtitle: "Tacos al carbón · El Sereno, Los Angeles · Since 1992",
    accent:  "Sabor a tradición",          // orange script line
    tagline: "Para todo mal, un taco.",
  },

  /* ---------- CATERING PAGE ---------- */
  // Customer portal (future). Keep enabled: false until the portal is built.
  // When true, a "My Account" link appears in the menu and footer and points to /account.
  portal: {
    enabled:  false,
    label:    "My Account",
    title:    "My Account",
    text:     "Customer accounts are coming soon. For now, order online for pickup or give us a call.",
  },

  // Pop-up that opens when someone first lands on the site (once per visit).
  // Set show: false to turn it off. Paste a delivery link (DoorDash, Uber Eats…) to add a delivery button.
  popup: {
    show:     true,
    title:    "Order Now",
    text:     "Order online for pickup at our El Sereno restaurant.",
    pickup:   "Order Pickup",
    delivery: "Order Delivery",
    deliveryLink: "",
    close:    "Close",
  },

  catering: {
    eyebrow:   "Desde 1992 · Los Angeles, California",
    title:     "Mexican Catering in Los Angeles",
    intro:     "From tacos al carbón prepared on-site to taco bars and burrito boxes, we bring our family's cooking to weddings, celebrations, and corporate events throughout Los Angeles.",
    intro2:    "",
    trustedBy: "Cal State LA · LAPD · APD · LMU · LAUSD · Paramount Pictures & More",

    optionsTitle: "Our Catering Options",
    optionsIntro: "On-site taquizas, Taquiza To-Go, and burrito boxes for any gathering.",
    options: [
      {
        name:     "Taquiza",
        subtitle: "ON-SITE · FULL SERVICE · 50 GUEST MINIMUM",
        text:     "Our team brings the grill to you, preparing fresh tacos and quesadillas al carbón with carne asada, pollo, and al pastor. Includes rice, beans, toppings, salsas, and serving essentials. Vegetarian option available.",   // ← CONFIRM rice & beans
        bestFor:  "Weddings, birthdays, graduations, and corporate events.",
        formLabel: "Taquiza — Full-Service Taco Catering",
        photo: "",  video: "",  alt: "Zingo Tacos full-service taco catering at a Los Angeles event",
      },
      {
        name:     "Taquiza To-Go",
        subtitle: "READY TO SERVE · DROP-OFF CATERING",
        text:     "Everything you need for a taquiza at home, at work, or wherever you're gathering. Your choice of meats, fresh tortillas, rice, beans, guacamole, and salsas, packed separately so everyone can make their tacos just how they like them.",   // ← CONFIRM rice & beans
        bestFor:  "Office lunches, family gatherings, and celebrations.",
        formLabel: "Taquiza To-Go",
        photo: "",  video: "",  alt: "Taquiza To-Go taco bar with tortillas, meats, and toppings packed separately",
      },
      {
        name:     "Burrito Boxes",
        subtitle: "DROP-OFF · INDIVIDUALLY WRAPPED",
        text:     "Freshly prepared burritos, individually wrapped and labeled by filling for easy serving.",
        highlight: "Breakfast burritos available!",
        addon:    "Add bottled Cafecito Caracol",
        bestFor:  "Breakfast meetings, corporate lunches, school events, and teams on the go.",
        formLabel: "Burrito Boxes",
        photo: "",  video: "",  alt: "Individually wrapped burritos prepared for a corporate catering order",
      },
    ],
    notSure: "Not Sure Yet — Help Me Choose",

    formTitle: "Let's Plan Your Event",
    formIntro: "Tell us about your event and we'll follow up with availability and a quote.",
    formSent:  "Thank you for reaching out! We received your message and will get back to you soon.",
    meats: ["Carne Asada", "Pollo", "Al Pastor", "Vegetarian — Papas con Rajas"],
    // Add-on shown in the form only when "Burrito Boxes" is picked
    addonTitle: "Add-On",
    addonLabel: "Add Cafecito Caracol cold bottles (minimum 12)",
    addonNote:  "Must be ordered 3 days in advance.",
    addonQty:   "Number of Bottles",
    addonErr:   "Please enter at least 12 bottles.",

    faqTitle: "Catering FAQs",
    faqIntro: "Answers to the questions we hear most.",
    faqs: [
      { q: "Do you have a minimum guest requirement?",
        a: "Our full-service taquiza requires a minimum of 50 guests. Taquiza To-Go and Burrito Boxes are available for smaller gatherings without a guest minimum." },
      { q: "How far in advance should I book catering?",
        a: "We recommend reaching out as early as possible, especially for weekends and larger events. However, we understand that plans can come together at the last minute.\n\nWe've accommodated events with as little as one day's notice, depending on availability.\n\nFor last-minute catering requests, please call (323) 970-8409." },
      { q: "What's included in your full-service taquiza?",
        a: "Our taquiza includes three hours of on-site service, with our team preparing tacos and quesadillas featuring carne asada, pollo, and al pastor.\n\nRice, beans, fresh toppings, salsas, plates, napkins, and utensils are included. Our team handles the setup, cooking, and service." },   // ← CONFIRM rice & beans
      { q: "Do you offer vegetarian catering options?",
        a: "Yes. We offer papas con rajas, a traditional Mexican dish made with potatoes, peppers, and onions.\n\nPlease let us know about any vegetarian requests, dietary restrictions, or food allergies when submitting your catering inquiry." },
      { q: "What areas do you serve? Is there a delivery fee?",
        a: "We provide catering throughout Los Angeles County, including El Sereno and surrounding communities.\n\nThere is no delivery fee for events within 30 miles of our El Sereno restaurant. Events beyond that distance may require an additional travel fee." },
      { q: "Is a deposit required? What payment methods do you accept?",
        a: "We currently do not require a deposit. Cash and Zelle are preferred, and credit card payments are also accepted with an additional processing fee.\n\nPayment arrangements will be confirmed when your catering order is finalized." },
      { q: "Can you provide proof of insurance for our venue?",
        a: "Yes. We can provide proof of insurance for venues that require it.\n\nIf your venue requests additional coverage or changes to our existing policy, an additional fee may apply.\n\nPlease include any insurance requirements when requesting your quote." },
    ],

    ctaTitle:  "Let Us Cater Your Next Gathering",
    ctaText:   "For over three decades, our family has had the privilege of serving Los Angeles. From family celebrations to large corporate events, we bring the same care, quality, and dedication to every gathering.\n\nWe'd love to be part of yours.",
    ctaButton: "Get a Catering Quote",
    ctaCallLead: "Questions or last-minute requests?",
    ctaCall:     "Call (323) 970-8409",
    ctaPhone:    "(323) 970-8409",
    ctaMoreLead: "Prefer to stop by?",
    ctaVisit:    "Visit our El Sereno restaurant",
    ctaOr:       "or",
    ctaMarkets:  "find us at a farmers market",
  },

  /* ---------- FARMERS MARKETS PAGE ---------- */
  markets: {
    accent: "Mucho amor, mucha salsa",            // orange script line
    title: "Find the Carbón",
    intro: "Tacos al carbón at farmers markets around Los Angeles. Same carbón, same sazón as our El Sereno kitchen since 1992. Here's where we fire up the grill each week.",
    list: [
      { name: "LMU Wellness Wednesday",
        address: "Loyola Marymount University, 1 LMU Drive, Los Angeles, CA 90045",
        when: "Wednesdays · 9 AM – 2 PM" },
      { name: "Woodland Hills Kaiser Farmers Market",
        address: "5601 De Soto Ave, Woodland Hills, CA 91367",
        when: "Thursdays · 9 AM – 2 PM" },
      { name: "Playa Vista Farmers Market",
        address: "Runway Playa Vista, 12775 W Millennium Dr, Los Angeles, CA 90094",
        when: "Saturdays · 9 AM – 2 PM" },
    ],
    photos: [
      { photo: "", video: "", alt: "Describe the photo" },
      { photo: "", video: "", alt: "Describe the photo" },
      { photo: "", video: "", alt: "Describe the photo" },
    ],
  },

  /* ---------- CONTACT PAGE ---------- */
  contact: {
    accent:          "Yo te quiero con limón y salsa",   // orange script line
    title:           "Contact",
    restaurantTitle: "Come Visit",
    restaurantText:  "Zingo Tacos is a family-owned Mexican restaurant in El Sereno, serving Los Angeles since 1992. From our carne asada al carbón to handmade tlacoyos, everything we do is rooted in our family's cooking traditions.",
    visitTitle:      "Map and storefront",
    photo: "",  video: "",  alt: "Zingo storefront with the green awning on Valley Blvd",
    formTitle: "Get in Touch",
    formIntro: "Have a question, feedback, or an idea you'd like to share? We'd love to hear from you.",
    topics: ["General Question", "Feedback", "Press & Media", "Partnerships & Collaborations", "Other"],
  },

  /* ---------- FORM MESSAGES ---------- */
  formSent:  "¡Gracias! Got it. We\'ll get back to you soon.",
  formError: "That didn't go through. Call us at (323) 332-2517.",

  /* ---------- SMALL WORDS: buttons, form labels (English) ---------- */
  ui: {
    stickyOrder: "Order Online",
    trustedLabel: "Trusted By",
    fTopicChoose: "Choose a topic", fPhoneOpt: "Phone Number (optional)", cateringLinkLead: "Planning an event?", cateringLink: "Visit our Catering page.", requiredNote: "Required",
    errRequired: "Please fill out this field.", errEmail: "Please enter a valid email address.", errChoose: "Please choose a catering service.",
    gContact: "Contact Information", gEvent: "Event Details", gAdditional: "Additional Details", bestFor: "Best for:", sendingWait: "Sending your request…", notConfigured: "Online messages aren't set up yet. Please call us at (323) 332-2517.", cateringNotConfigured: "Online requests aren't set up yet. Please call us at (323) 970-8409 and we'll take care of you.",
    skip: "Skip to main content", home: "Zingo home", homeH1: "Zingo Tacos al Carbón, El Sereno, Los Angeles",
    instagram: "Zingo on Instagram", google: "Zingo reviews on Google", yelp: "Zingo on Yelp", call: "Call", callOrder: "Call to order", requestQuote: "Get a quote", directions: "Directions", to: "to",
    notSure: "Not sure yet", photo: "Photo or video", pauseVideo: "Pause video", playVideo: "Play video", sending: "Sending…", mapTitle: "Map showing Zingo Tacos al Carbón",
    switchLang: "Español",
    fName: "Full Name", fOrg: "Company or Organization (optional)", fEmail: "Email Address", fPhone: "Phone Number", fDate: "Event Date",
    fTime: "Event Start Time", fGuests: "Estimated Number of Guests", fLocation: "Event Address or City", fType: "Catering Service",
    fMeats: "Preferred Meat Options", fNotes: "Anything Else We Should Know?", fNotesHint: "Let us know about any dietary restrictions, venue requirements, special requests, or anything else that would help us prepare your quote.",
    fSendQuote: "Request My Quote", fTopic: "Topic", fMessage: "Message", fSendMsg: "Send Message",
    cCall: "Call", cAddress: "Address", cHours: "Hours", cOrder: "Order", cOrderLink: "Order Online for Pickup",
  },
};


/* ==========================================================================
   SPANISH VERSION — same layout as above, only the words change.
   If you change something in English, change it here too.
   Anything not listed here (phone, links, photos) is taken from above.
   ========================================================================== */
const ZINGO_ES = {
  description: "Restaurante mexicano familiar en El Sereno, Los Ángeles. Tacos al carbón desde 1992. Catering de tacos en todo el condado de Los Ángeles y mercados agrícolas cada semana.",
  hours: [
    { days: "Lunes",     time: "Cerrado" },
    { days: "Mar – Jue", time: "9:00 AM – 9:00 PM" },
    { days: "Vie – Sáb", time: "9:00 AM – 10:00 PM" },
  ],
  footerTagline: "Sabor a tradición",
  footerNote:    "© 2026 Zingo Tacos al Carbón · Negocio familiar en El Sereno, Los Ángeles desde 1992",

  seo: {
    account:  { title: "Mi cuenta | Zingo Tacos al Carbón", description: "Cuenta de cliente de Zingo Tacos." },
    home:     { title: "Zingo Tacos al Carbón | Tacos al Carbón en El Sereno, Los Ángeles",
                description: "Restaurante mexicano familiar en El Sereno, Los Ángeles. Tacos al carbón desde 1992. Ordena en línea, contrata catering de tacos en todo el condado de Los Ángeles o encuéntranos en el mercado." },
    catering: { title: "Catering mexicano en Los Ángeles | Tacos y burritos | Zingo Tacos",
                description: "Catering mexicano familiar en Los Ángeles desde 1992. Taquizas con servicio completo, Taquiza para llevar (barra de tacos) y burritos en caja para bodas, eventos corporativos y más." },
    markets:  { title: "Mercados Agrícolas | Zingo Tacos al Carbón en Los Ángeles",
                description: "Tacos al carbón en mercados agrícolas de Los Ángeles: LMU Wellness Wednesday, Kaiser Woodland Hills y Playa Vista. Mismo carbón, mismo sazón desde 1992." },
    contact:  { title: "Contacto y Visítanos | Zingo Tacos al Carbón, El Sereno, Los Ángeles",
                description: "Zingo Tacos al Carbón, 5234 Valley Blvd, El Sereno, Los Ángeles. Llama al (323) 332-2517 para órdenes, catering de tacos y preguntas." },
  },

  nav: {
    order:    { name: "Ordenar",             sub: "El Sereno" },
    catering: { name: "Catering",            sub: "Taquizas y eventos" },
    markets:  { name: "Encuentra el Carbón", sub: "Mercados agrícolas" },
    contact:  { name: "Contáctanos",         sub: "" },
  },

  home: {
    subtitle: "Tacos al carbón · El Sereno, Los Ángeles · Desde 1992",
  },

  portal: {
    label:    "Mi cuenta",
    title:    "Mi cuenta",
    text:     "Muy pronto tendrás tu cuenta. Por ahora, ordena en línea para recoger o llámanos.",
  },

  popup: {
    title:    "Ordena ya",
    text:     "Ordena en línea y recoge en nuestro restaurante de El Sereno.",
    pickup:   "Ordenar para recoger",
    delivery: "Ordenar a domicilio",
    close:    "Cerrar",
  },

  catering: {
    eyebrow:   "Desde 1992 · Los Ángeles, California",
    title:     "Catering mexicano en Los Ángeles",
    intro:     "Desde tacos al carbón preparados en tu evento hasta barras de tacos y burritos en caja, llevamos la cocina de nuestra familia a bodas, celebraciones y eventos corporativos en todo Los Ángeles.",
    intro2:    "",
    trustedBy: "Cal State LA · LAPD · APD · LMU · LAUSD · Paramount Pictures y más",

    optionsTitle: "Nuestras opciones de catering",
    optionsIntro: "Taquizas en tu evento, Taquiza para llevar y burritos en caja para cualquier reunión.",
    options: [
      { name: "Taquiza",
        subtitle: "EN TU EVENTO · SERVICIO COMPLETO · MÍNIMO 50 INVITADOS",
        text: "Nuestro equipo lleva el asador hasta ti y prepara tacos y quesadillas al carbón con carne asada, pollo y al pastor. Incluye arroz, frijoles, complementos, salsas y todo lo necesario para servir. Opción vegetariana disponible.",
        bestFor: "Bodas, cumpleaños, graduaciones y eventos corporativos.",
        formLabel: "Taquiza — Catering de tacos con servicio completo",
        alt: "Catering de tacos con servicio completo de Zingo Tacos en un evento en Los Ángeles" },
      { name: "Taquiza para llevar",
        subtitle: "LISTA PARA SERVIR · ENTREGA DE CATERING",
        text: "Todo lo que necesitas para una taquiza en casa, en el trabajo o donde se junten. Tus carnes favoritas, tortillas frescas, arroz, frijoles, guacamole y salsas, empacados por separado para que cada quien arme sus tacos a su gusto.",
        bestFor: "Almuerzos de oficina, reuniones familiares y celebraciones.",
        formLabel: "Taquiza para llevar",
        alt: "Taquiza para llevar con tortillas, carnes y complementos empacados por separado" },
      { name: "Burritos en caja",
        subtitle: "ENTREGA · ENVUELTOS INDIVIDUALMENTE",
        text: "Burritos recién preparados, envueltos individualmente y etiquetados por relleno para servirlos fácilmente.",
        highlight: "¡También burritos de desayuno!",
        addon: "Agrega Cafecito Caracol en botella",
        bestFor: "Desayunos de trabajo, almuerzos corporativos, eventos escolares y equipos en movimiento.",
        formLabel: "Burritos en caja",
        alt: "Burritos envueltos individualmente para un pedido de catering corporativo" },
    ],
    notSure: "Todavía no sé — Ayúdenme a escoger",

    formTitle: "Planeemos tu evento",
    formIntro: "Cuéntanos de tu evento y te contactamos con disponibilidad y una cotización.",
    formSent:  "¡Gracias por escribirnos! Recibimos tu mensaje y te contestaremos pronto.",
    meats: ["Carne asada", "Pollo", "Al pastor", "Vegetariano — Papas con rajas"],
    addonTitle: "Extra",
    addonLabel: "Agregar Cafecito Caracol en botella fría (mínimo 12)",
    addonNote:  "Debe pedirse con 3 días de anticipación.",
    addonQty:   "Número de botellas",
    addonErr:   "Escribe por lo menos 12 botellas.",

    faqTitle: "Preguntas frecuentes de catering",
    faqIntro: "Respuestas a lo que más nos preguntan.",
    faqs: [
      { q: "¿Tienen un mínimo de invitados?",
        a: "Nuestra taquiza con servicio completo requiere un mínimo de 50 invitados. La taquiza para llevar y los burritos en caja están disponibles para reuniones más pequeñas, sin mínimo de invitados." },
      { q: "¿Con cuánta anticipación debo reservar el catering?",
        a: "Te recomendamos contactarnos lo antes posible, sobre todo para fines de semana y eventos grandes. Aun así, entendemos que a veces los planes se arman de último momento.\n\nHemos atendido eventos con apenas un día de aviso, según la disponibilidad.\n\nPara pedidos de catering de último momento, llama al (323) 970-8409." },
      { q: "¿Qué incluye la taquiza con servicio completo?",
        a: "Nuestra taquiza incluye tres horas de servicio en tu evento, con nuestro equipo preparando tacos y quesadillas de carne asada, pollo y al pastor.\n\nIncluye arroz, frijoles, complementos frescos, salsas, platos, servilletas y cubiertos. Nuestro equipo se encarga del montaje, la cocina y el servicio." },
      { q: "¿Tienen opciones vegetarianas?",
        a: "Sí. Ofrecemos papas con rajas, un platillo mexicano tradicional hecho con papas, chiles y cebolla.\n\nAvísanos de cualquier pedido vegetariano, restricción alimentaria o alergia al enviar tu solicitud de catering." },
      { q: "¿En qué zonas dan servicio? ¿Cobran por la entrega?",
        a: "Damos servicio de catering en todo el condado de Los Ángeles, incluyendo El Sereno y las comunidades cercanas.\n\nNo cobramos entrega para eventos a menos de 30 millas de nuestro restaurante en El Sereno. Los eventos más lejanos pueden tener un cargo adicional por traslado." },
      { q: "¿Se requiere depósito? ¿Qué formas de pago aceptan?",
        a: "Por ahora no pedimos depósito. Preferimos efectivo y Zelle, y también aceptamos tarjeta de crédito con un cargo adicional por procesamiento.\n\nLos detalles del pago se confirman cuando se finaliza tu pedido de catering." },
      { q: "¿Pueden dar comprobante de seguro para nuestro lugar de evento?",
        a: "Sí. Podemos dar comprobante de seguro a los lugares que lo pidan.\n\nSi tu lugar pide cobertura adicional o cambios a nuestra póliza actual, puede aplicar un cargo adicional.\n\nIncluye cualquier requisito de seguro al pedir tu cotización." },
    ],

    ctaTitle:  "Déjanos atender tu próxima reunión",
    ctaText:   "Por más de tres décadas, nuestra familia ha tenido el privilegio de servir a Los Ángeles. Desde celebraciones familiares hasta grandes eventos corporativos, ponemos el mismo cuidado, calidad y dedicación en cada reunión.\n\nNos encantaría ser parte de la tuya.",
    ctaButton: "Pide una cotización de catering",
    ctaCallLead: "¿Preguntas o pedidos de último momento?",
    ctaCall:     "Llama al (323) 970-8409",
    ctaMoreLead: "¿Prefieres visitarnos?",
    ctaVisit:    "Ven a nuestro restaurante en El Sereno",
    ctaOr:       "o",
    ctaMarkets:  "encuéntranos en un mercado agrícola",
  },

  markets: {
    title: "Encuentra el Carbón",
    intro: "Tacos al carbón en mercados agrícolas de Los Ángeles. Mismo carbón, mismo sazón de nuestra cocina en El Sereno desde 1992. Aquí prendemos el carbón cada semana.",
    list: [
      { when: "Miércoles · 9 AM – 2 PM" },
      { when: "Jueves · 9 AM – 2 PM" },
      { when: "Sábados · 9 AM – 2 PM" },
    ],
    photos: [
      { alt: "Describe la foto" }, { alt: "Describe la foto" }, { alt: "Describe la foto" },
    ],
  },

  contact: {
    title:           "Contacto",
    restaurantTitle: "Ven a visitarnos",
    restaurantText:  "Zingo Tacos es un restaurante mexicano familiar en El Sereno que sirve a Los Ángeles desde 1992. Desde nuestra carne asada al carbón hasta nuestros tlacoyos hechos a mano, todo lo que hacemos viene de las tradiciones de cocina de nuestra familia.",
    visitTitle:      "Mapa y fachada",
    alt: "Fachada de Zingo con el toldo verde en Valley Blvd",
    formTitle: "Ponte en contacto",
    formIntro: "¿Tienes una pregunta, un comentario o una idea que quieras compartir? Nos encantaría escucharte.",
    topics: ["Pregunta general", "Comentarios", "Prensa y medios", "Alianzas y colaboraciones", "Otro"],
  },

  formSent:  "¡Gracias! Ya lo recibimos. Te contestamos pronto.",
  formError: "No se pudo enviar. Llámanos al (323) 332-2517.",

  ui: {
    stickyOrder: "Ordena en línea",
    trustedLabel: "Nos han confiado su evento",
    fTopicChoose: "Escoge un tema", fPhoneOpt: "Número de teléfono (opcional)", cateringLinkLead: "¿Estás planeando un evento?", cateringLink: "Visita nuestra página de catering.", requiredNote: "Obligatorio",
    errRequired: "Por favor llena este campo.", errEmail: "Escribe un correo electrónico válido.", errChoose: "Por favor escoge un servicio de catering.",
    gContact: "Información de contacto", gEvent: "Detalles del evento", gAdditional: "Detalles adicionales", bestFor: "Ideal para:", sendingWait: "Enviando tu solicitud…", notConfigured: "Los mensajes en línea todavía no están activos. Llámanos al (323) 332-2517.", cateringNotConfigured: "Las solicitudes en línea todavía no están activas. Llámanos al (323) 970-8409 y con gusto te atendemos.",
    skip: "Saltar al contenido principal", home: "Inicio de Zingo", homeH1: "Zingo Tacos al Carbón, El Sereno, Los Ángeles",
    instagram: "Zingo en Instagram", google: "Reseñas de Zingo en Google", yelp: "Zingo en Yelp", call: "Llamar", callOrder: "Llama para ordenar", requestQuote: "Pide una cotización", directions: "Cómo llegar", to: "a",
    notSure: "Todavía no sé", photo: "Foto o video", pauseVideo: "Pausar video", playVideo: "Reproducir video", sending: "Enviando…", mapTitle: "Mapa de Zingo Tacos al Carbón",
    switchLang: "English",
    fName: "Nombre completo", fOrg: "Empresa u organización (opcional)", fEmail: "Correo electrónico", fPhone: "Número de teléfono", fDate: "Fecha del evento",
    fTime: "Hora de inicio del evento", fGuests: "Número aproximado de invitados", fLocation: "Dirección o ciudad del evento", fType: "Servicio de catering",
    fMeats: "Carnes de preferencia", fNotes: "¿Algo más que debamos saber?", fNotesHint: "Cuéntanos de restricciones alimentarias, requisitos del lugar, peticiones especiales o cualquier cosa que nos ayude a preparar tu cotización.",
    fSendQuote: "Pedir mi cotización", fTopic: "Tema", fMessage: "Mensaje", fSendMsg: "Enviar mensaje",
    cCall: "Llama", cAddress: "Dirección", cHours: "Horario", cOrder: "Ordena", cOrderLink: "Ordena en línea para recoger",
  },
};
