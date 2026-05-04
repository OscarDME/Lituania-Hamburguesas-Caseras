// lib/copy.js
// Vienintelis tiesos šaltinis VISAM matomam landing puslapio tekstui.
// Kiekviena eilutė, kurią vartotojas gali perskaityti ekrane, TURI būti čia.

export const copy = {
  metadata: {
    title: "101 naminis mėsainis | Skaitmeninė receptų knyga",
    description:
      "Skaitmeninė naminių mėsainių receptų knyga. 101 lengvas, sultingas ir be galo skanus receptas, kad namuose paruoštumėte neatsispiriamus mėsainius.",
  },

  promoBar: {
    text: "Specialus riboto laiko pasiūlymas",
    icon: "flame",
  },

  hero: {
    eyebrow: "Skaitmeninė naminių mėsainių receptų knyga",
    headline: {
      pre: "101 naminis mėsainis, padėsiantis",
      accent: "nustebinti visus namiškius",
    },
    subheadline:
      "Atraskite lengvus, sultingus ir burnoje tirpstančius receptus. Jokių bereikalingų rūpesčių virtuvėje, jokių didelių išlaidų ir jokio greitojo maisto iš miesto.",
    paragraph:
      "Paverskite kiekvieną valgymą ypatinga akimirka su paprastomis ir gardžiomis idėjomis, kuriomis taip gera dalintis su šeima ar draugais.",
    stats: [
      { value: "101", label: "skani idėja" },
      { value: "Naminis", label: "restorano lygio skonis" },
    ],
    bullets: [
      "101 skirtingas receptas",
      "Sultingi ir lengvai paruošiami mėsainiai",
      "Paprasti ir lengvai prieinami ingredientai",
      "Variantai su jautiena, vištiena ir ne tik",
      "Idealiai tinka vakarienėms ir susibūrimams",
      "Restorano lygio skonis jūsų namuose",
    ],
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Greita prieiga" },
      { icon: "mail", text: "Gausite el. paštu" },
      { icon: "card", text: "Saugus mokėjimas" },
    ],
    image: "/hero-mockup.webp",
    imageAlt: "101 naminio mėsainio rinkinys - Skaitmeninė knyga",
    badge: "101 skani idėja",
  },

  story: {
    eyebrow: "Skanus maistas nebūtinai turi atkeliauti iš restorano",
    headline: {
      pre: "Nereikia išeiti iš namų, kad pasimėgautumėte",
      accent: "išties neįtikėtinu mėsainiu",
    },
    paragraphs: [
      {
        text: "Dažnai problema ne ta, kad nesame alkani... problema ta, kad trūksta idėjų, kaip pagaminti ką nors sultingo, kitokio ir tokio skanaus, kad norėtųsi kartoti dar ir dar.",
        style: "default",
      },
      {
        text: "Pagaminta namuose su neatsispiriamu skoniu",
        style: "bold-accent",
      },
    ],
    painsTitle: "Kai pritrūksta idėjų ar noro galvoti, nutinka taip:",
    pains: [
      "Galiausiai visada gaminate tą patį",
      "Mėsainiai gaunasi sausi arba beskoniai",
      "Nežinote, kaip derinti padažus, sūrius ir priedus",
      "Užsisakote greitąjį maistą, nors galėtumėte gaminti namuose",
      "Pritrūkstate idėjų skaniai vakarienei ar savaitgaliui",
    ],
    bridge:
      "Skirtumas tas, kad turint aiškius receptus, skanius derinius ir paprastus žingsnius, kiekvienas mėsainis gali tapti kažkuo ypatingu.",
    image: "/chef-hamburguesas.webp",
    imageAlt: "Naminis mėsainis, paruoštas patiekti",
  },

  steps: {
    eyebrow: "Tik 3 žingsniai iki malonumo namuose",
    headline: {
      pre: "Galiausiai – paprastas būdas paruošti",
      accent: "neatsispiriamus naminius mėsainius",
      post: "visai šeimai",
    },
    subheadline:
      "Mėgaukitės sultingais, lengvais ir kupinais skonio receptais neišeidami iš namų, be jokio vargo ir nesikartodami.",
    paragraph:
      "Tereikia išsirinkti receptą, sekti kelis paprastus žingsnius ir mėgautis maistu, kurio visi norės pakartoti.",
    items: [
      {
        number: "01",
        title: "Išsirinkite mėsainį bet kokiai progai",
        body: "Nuo greitos vakarienės po darbo iki jaukaus savaitgalio su šeima – turėsite skanių idėjų, kaip pagaminti ką nors kitokio be ilgų svarstymų.",
      },
      {
        number: "02",
        title: "Paruoškite skonio kupinus naminius receptus",
        body: "Išbandykite paprastus mėsos, vištienos, sūrių, padažų ir priedų derinius, kad sukurtumėte sultingus mėsainius su tuo ypatingu naminiu prieskoniu.",
      },
      {
        number: "03",
        title: "Mėgaukitės maistu, kuris suburia visus",
        body: "Patiekite neatsispiriamus mėsainius namuose ir paverskite kiekvieną valgymą puikia akimirka, kuria gera dalintis su šeima ar draugais.",
      },
    ],
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Greita prieiga" },
      { icon: "mail", text: "Gausite el. paštu" },
      { icon: "card", text: "Saugus mokėjimas" },
    ],
  },

  benefits: {
    eyebrow: "Daugiau skonio, mažiau pastangų",
    headline: {
      pre: "Kas pasikeičia, kai turite",
      accent: "101 idėją",
      post: "kaip gaminti mėsainius namuose",
    },
    subheadline:
      "Nustokite improvizuoti su tais pačiais patiekalais ir paverskite kiekvieną valgį naminiu, skaniu ir lengvai paruošiamu.",
    items: [
      {
        title: "Niekada nepritrūksite idėjų",
        body: "Visada turėsite naują receptą, kad greitai ir be vargo pagamintumėte ką nors skanaus.",
        icon: "sparkles",
      },
      {
        title: "Ypatingesnės vakarienės",
        body: "Paverskite įprastą vakarienę skania patirtimi, kuria galėsite pasidalinti su artimaisiais.",
        icon: "heart",
      },
      {
        title: "Daugiau skonio niekur neinant",
        body: "Gaminkite sultingus naminius mėsainius su deriniais, kurių skonis prilygsta restorano patiekalams.",
        icon: "home",
      },
      {
        title: "Mažiau vargo",
        body: "Paprasti receptai, lengvai prieinami ingredientai ir aiškūs žingsniai.",
        icon: "zap",
      },
      {
        title: "Variantai kiekvienai progai",
        body: "Nuo greitos vakarienės iki tingaus savaitgalio namuose ar susibūrimo su draugais.",
        icon: "users",
      },
      {
        title: "Pabaiga norui „suvalgyti ką nors skanaus“",
        body: "Kai užsinorėsite ko nors neatsispiriamo, galėsite tai pasigaminti patys, nelaukdami kurjerio.",
        icon: "utensils",
      },
    ],
    closing: {
      pre: "Su šia knyga mėsainių gaminimas namuose nustoja būti nuobodi rutina ir tampa lengvu būdu",
      accent: "palepinti visus kažkuo išties skaniu.",
    },
  },

  features: {
    eyebrow: "Viskas, ko reikia, kad paįvairintumėte savo mėsainius",
    headline: {
      pre: "101 naminis mėsainis, kad kiekvienas valgymas taptų",
      accent: "neatsispiriamu",
    },
    subheadline:
      "Praktiška receptų knyga, padėsianti be streso paruošti sultingus, įvairius ir skanius mėsainius, su variantais skirtingiems skoniams, progoms ir norams.",
    items: [
      {
        emoji: "🍔",
        eyebrow: "Pagal skonį",
        title: "Mėsainiai kiekvienam norui",
        body: "Atraskite klasikinius, kreminius, traškius, aštrius, sočius ar lengvesnius receptus ir rinkitės pagal tai, ko šiandien norisi labiausiai.",
      },
      {
        emoji: "👨‍🍳",
        eyebrow: "Žingsnis po žingsnio",
        title: "Aiškus gaminimo procesas",
        body: "Sekite lengvas instrukcijas, kad surinktumėte kiekvieną mėsainį, nespėliodami kiekių, derinių ar gaminimo eiliškumo.",
      },
      {
        emoji: "🥬",
        eyebrow: "Ingredientai",
        title: "Įvairūs ingredientai ir deriniai",
        body: "Naudokite jautieną, vištieną, sūrius, šoninę, daržoves, grybus, avokadus, marinuotus agurkėlius ir priedus, kad atrastumėte naujus skonius.",
      },
      {
        emoji: "🔥",
        eyebrow: "Daugiau skonio",
        title: "Padažai ir ypatingi akcentai",
        body: "Suteikite savo mėsainiams daugiau charakterio su naminiais užpilais, kreminiais padažais, BBQ, garstyčiomis, prieskoniais ir detalėmis, kurios viską keičia.",
      },
      {
        emoji: "🏡",
        eyebrow: "Dalijimuisi",
        title: "Idėjos susibūrimams ir savaitgaliams",
        body: "Paruoškite mėsainius, kurie idealiai tinka dalintis su šeima, pavaišinti draugus ar tiesiog pasidaryti jaukesnius pietus namuose.",
      },
      {
        emoji: "🚚",
        eyebrow: "Be pristatymo",
        title: "Daugiau skonio be užsakymų į namus",
        body: "Numalšinkite alkį namuose su receptais, kurie yra turtingi, naminiai ir teikiantys daug daugiau džiaugsmo nei paskubomis užsakytas maistas.",
      },
    ],
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Greita prieiga" },
      { icon: "mail", text: "Gausite el. paštu" },
      { icon: "card", text: "Saugus mokėjimas" },
    ],
  },

  carouselSection: {
    eyebrow: "Lengvi receptai malonumui namuose",
    headline: {
      pre: "Skanūs naminiai mėsainiai",
      accent: "lengvais ir praktiškais variantais",
    },
    images: [
      { src: "/carousel/slide-1.webp", alt: "Sultingas naminis mėsainis, patiekiamas ant medinės lentelės" },
      { src: "/carousel/slide-2.webp", alt: "Mėsainis su šonine ir lydytu sūriu" },
      { src: "/carousel/slide-3.webp", alt: "Naminių mėsainių įvairovė" },
      { src: "/carousel/slide-4.webp", alt: "Mėsainio gaminimo procesas" },
    ],
    chips: [
      "GREITAI PARUOŠIAMA",
      "PAPRASTI INGREDIENTAI",
      "NAMINIS SKONIS",
      "IDEALIAI TINKA DALIJIMUISI",
    ],
    forYouTitle: "„101 naminis mėsainis“ skirtas jums, jei:",
    forYou: [
      {
        title: "Norite pagaminti ką nors skanaus be jokio vargo:",
        body: "lengvai sekami receptai, sukurti taip, kad paruoštumėte puikius mėsainius nepraleisdami pusės dienos virtuvėje.",
      },
      {
        title: "Ieškote greitų idėjų maistui namuose:",
        body: "praktiškos parinktys dienoms, kai norisi kažko skanaus, bet nesinori daug sukti galvos, ką gaminti.",
      },
      {
        title: "Mėgstate lepinti savo šeimą ar draugus:",
        body: "sultingi, naminiai ir labai skanūs mėsainiai dalijimuisi vakarienės metu, savaitgaliais ar per susibūrimus.",
      },
      {
        title: "Norite įvairovės be sudėtingų receptų:",
        body: "deriniai su mėsa, vištiena, sūriais, padažais, daržovėmis ir priedais, kad nustotumėte valgyti visada tą patį.",
      },
      {
        title: "Teikiate pirmenybę naminiam skoniui, o ne pristatymui į namus:",
        body: "gaminkite namuose turtingus, praktiškus ir daug labiau pasitenkinimą teikiančius mėsainius, kai tik užsinorite.",
      },
    ],
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Greita prieiga" },
      { icon: "mail", text: "Gausite el. paštu" },
      { icon: "card", text: "Saugus mokėjimas" },
    ],
    a11yPrev: "Ankstesnis receptas",
    a11yNext: "Kitas receptas",
    a11yDot: "Į receptą",
  },

  bonuses: {
    eyebrow: "Pridedami riboto laiko priedai",
    headline: {
      pre: "Jei pirksite",
      accent: "101 naminį mėsainį",
      post: ", dovanų gausite ir šiuos vadovus",
    },
    intro:
      "Papildykite savo mėsainius praktiškais vadovais, kaip pasigaminti naminius padažus ir pagardus, kurie pakels bet kurio recepto lygį.",
    items: [
      {
        badge: "🎁 1 DOVANA",
        title: "Naminių padažų vadovas",
        body: "Lengvi receptai, kaip paruošti kreminius, BBQ, aštrius ir be proto skanius padažus, kurie jūsų mėsainius pavers dar geresniais.",
        priceLabel: "Ypatinga vertė:",
        priceValue: "Pridedama nemokamai",
        image: "/bonuses/bono-salsas.webp",
        imageAlt: "Naminių padažų vadovas",
      },
      {
        badge: "🎁 2 DOVANA",
        title: "Naminių pagardų vadovas",
        body: "Išmokite ruošti praktiškus ir skanius pagardus, puikiai tinkančius mėsainiams, bulvytėms, salotoms ir kitiems naminiams patiekalams.",
        priceLabel: "Ypatinga vertė:",
        priceValue: "Pridedama nemokamai",
        image: "/bonuses/bono-aderezos.webp",
        imageAlt: "Naminių pagardų vadovas",
      },
    ],
    outro: {
      pre: "Su šiais priedais galėsite suteikti savo mėsainiams tą papildomą cinkelį, dėl kurio paprastas receptas tampa",
      accent: "daug ypatingesniu.",
    },
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Greita prieiga" },
      { icon: "mail", text: "Gausite el. paštu" },
      { icon: "card", text: "Saugus mokėjimas" },
    ],
  },

  recap: {
    eyebrow: "Viskas įskaičiuota su viena prieiga",
    headline: {
      pre: "Viskas, ką gausite, kad paruoštumėte",
      accent: "neatsispiriamus naminius mėsainius",
    },
    subheadline:
      "Pagrindinė receptų knyga plius papildomi vadovai, kad mėsainius užbaigtumėte skoningais padažais, pagardais ir deriniais.",
    paragraph: "Šiandien nereikia ilgai galvoti, kad pradėtumėte",
    body: "Gausite prieigą prie praktiškos receptų ir idėjų kolekcijos, padėsiančios paruošti sultingus, naminius ir lengvus mėsainius, kartu su papildomais resursais, suteikiančiais daugiau skonio kiekvienam valgymui.",
    highlight:
      "✨ Įeina pagrindinė receptų knyga ir specialūs priedai, kad pagerintumėte savo naminius šedevrus",
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Greita prieiga" },
      { icon: "mail", text: "Gausite el. paštu" },
      { icon: "card", text: "Saugus mokėjimas" },
    ],
  },

  testimonials: {
    eyebrow: "Atsiliepimai žmonių, kurie mėgsta gaminti namuose",
    headline: {
      pre: "Pažiūrėkite, ką sako tie, kurie jau gamina",
      accent: "skanius naminius mėsainius",
    },
    subheadline:
      "Tikros istorijos žmonių, kurie norėjo daugiau idėjų, daugiau skonio ir ypatingesnių valgymų, nuolat nepasikliaujant maisto pristatymu.",
    items: [
      {
        name: "Marija L.",
        role: "Gaminta savo šeimai",
        avatar: "/testimonials/avatar-1.webp",
        quote:
          "Man labai patiko, nes dabar nebegaminu to paties mėsainio kiekvieną kartą. Dabar turiu idėjų, kaip namuose juos paruošti skirtingus ir daug skanesnius.",
      },
      {
        name: "Andrius P.",
        role: "Idealiai tinka savaitgaliams",
        avatar: "/testimonials/avatar-2.webp",
        quote:
          "Padažų ir priedų deriniai yra tiesiog super. Mano mėsainiai dabar skanesni nei restorane, bet pagaminti mano pačio virtuvėje.",
      },
      {
        name: "Karolina R.",
        role: "Daugiau skonio be maisto pristatymo",
        avatar: "/testimonials/avatar-3.webp",
        quote:
          "Nusipirkau, nes norėjau rečiau užsisakinėti greitąjį maistą. Dabar, kai užsinorime kažko panašaus, gaminamės nerealius mėsainius namuose.",
      },
      {
        name: "Tomas M.",
        role: "Paprasti ir praktiški receptai",
        avatar: "/testimonials/avatar-4.webp",
        quote:
          "Receptus be galo lengva sekti. Nereikia būti ekspertu, tiesiog išsirenki idėją ir akimirksniu turi kažką skanaus pavalgyti.",
      },
      {
        name: "Sofija G.",
        role: "Puikiai tinka susibūrimams",
        avatar: "/testimonials/avatar-5.webp",
        quote:
          "Man patiko, kad yra variantų kiekvienam skoniui. Surengėme mėsainių vakarėlį su draugais ir visi norėjo pakartoti.",
      },
    ],
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Greita prieiga" },
      { icon: "mail", text: "Gausite el. paštu" },
      { icon: "card", text: "Saugus mokėjimas" },
    ],
    starsAlt: "5 iš 5 žvaigždučių",
  },

  finalCta: {
    eyebrow: "🔥 Specialus riboto laiko pasiūlymas",
    headline: {
      pre: "Gaukite",
      accent: "101 naminį mėsainį",
      post: "su pridedamomis dovanomis",
    },
    subheadline:
      "Gaminkite sultingus, lengvus ir neįtikėtinai skanius mėsainius namuose su praktiškais receptais vakarienėms, savaitgaliams, susibūrimams ir netikėtam alkiui numalšinti.",
    badge: "🎁 Įeina receptų knyga + dovanos",
    productName: {
      pre: "101 naminis",
      accent: "mėsainis",
    },
    productTagline:
      "Lengvi, skanūs ir praktiški receptai, kaip paruošti mėsainius su restorano lygio naminiu skoniu.",
    bullets: [
      "Pagrindinė knyga su 101 idėja naminiams mėsainiams",
      "Klasikiniai, kreminiai, traškūs, aštrūs ir sotūs receptai",
      "Variantai su jautiena, vištiena, sūriu, šonine, daržovėmis ir priedais",
      "Žingsnis po žingsnio gaminimo instrukcijos be jokio vargo",
      "1 dovana: Naminių padažų vadovas",
      "2 dovana: Naminių pagardų vadovas",
      "Idėjos greitoms vakarienėms, savaitgaliams ir susibūrimams su draugais",
      "Greita prieiga prie skaitmeninės knygos",
    ],
    closing: {
      pre: "Idealu, jei norite skaniai pavalgyti nepriklausydami nuo kurjerių:",
      body: "turėsite praktiškų idėjų, kaip namuose paruošti sultingus mėsainius ir jais dalintis su šeima ar draugais.",
    },
    priceOldLabel: "Prieš tai:",
    priceOld: "29.90 €",
    priceNote: "Pasiūlymas galioja šiandien",
    priceNow: "8.90",
    priceCurrency: "€",
    priceFooter: "Greita skaitmeninė prieiga prie pagrindinio produkto ir visų dovanų.",
    urgency: "Paskutiniai vienetai už specialią kainą",
    discountPct: "70%",
    discountLabel: "NUOLAIDA",
    button: "TAIP, NORIU 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Saugus mokėjimas" },
      { icon: "mail", text: "Prieiga el. paštu" },
      { icon: "zap", text: "Greitas pristatymas" },
    ],
    imageAlt: "101 naminio mėsainio rinkinys su pridedamomis dovanomis",
  },

  faq: {
    eyebrow: "Dažniausiai užduodami klausimai",
    headline: {
      pre: "Atsakome į jūsų klausimus prieš pradedant gaminti",
      accent: "naminius mėsainius",
    },
    subheadline:
      "Čia rasite dažniausiai užduodamus klausimus apie receptų knygą, dovanas ir prieigą prie produkto.",
    items: [
      {
        q: "Kaip gausiu receptus?",
        a: "Kai tik atliksite mokėjimą, į el. paštą, kurį nurodėte pirkdami, gausite skaitmeninę prieigą prie visų receptų.",
      },
      {
        q: "Ar galiu juos skaityti per telefoną?",
        a: "Taip. Galite prisijungti iš telefono, planšetinio kompiuterio ar kompiuterio. Jums tereikia interneto ryšio, kad atidarytumėte medžiagą.",
      },
      {
        q: "Ar turiu būti geras kulinaras?",
        a: "Tikrai ne. Receptai sukurti taip, kad būtų lengvi, praktiški ir aiškūs, net jei neturite didelės patirties virtuvėje.",
      },
      {
        q: "Kas tiksliai įeina į šį pirkinį?",
        a: "Įeina pagrindinė skaitmeninė knyga „101 naminis mėsainis“ ir specialūs priedai – naminių padažų ir pagardų vadovai.",
      },
      {
        q: "Ar receptai sudėtingi?",
        a: "Ne. Pagrindinė idėja yra ta, kad galėtumėte namuose pasigaminti neįtikėtinus mėsainius be sudėtingų procesų ar sunkiai randamų ingredientų.",
      },
      {
        q: "Kada galiu pradėti?",
        a: "Galite pradėti iškart, kai tik gausite prieigą. Tiesiog išsirenkate receptą ir sekate žingsnius.",
      },
    ],
    cta: "NORIU SAVO 101 MĖSAINIO",
    trust: [
      { icon: "lock", text: "Saugus mokėjimas" },
      { icon: "mail", text: "Greita prieiga" },
      { icon: "burger", text: "Įskaičiuotos dovanos" },
    ],
  },

  closing: {
    eyebrow: "Pradėkite jau šiandien savo virtuvėje",
    headline: {
      pre: "Paruoškite savo pirmąjį",
      accent: "naminį mėsainį",
      post: "dar šią savaitę",
    },
    paragraph:
      "Gaukite receptų knygą, išsirinkite savo pirmąjį mėsainį ir paverskite kiekvieną valgį puikia akimirka dalijimuisi.",
    cta: "NORIU SAVO 101 MĖSAINIO",
    whatsapp: "Parašykite mums per WhatsApp",
    imageAlt: "Naminis mėsainis, paruoštas dalijimuisi",
  },

  footer: {
    brand: "Crearis",
    tagline: "Skaitmeninė naminių mėsainių receptų knyga",
    rightsPrefix: "©",
    rightsSuffix: "Crearis. Visos teisės saugomos.",
    disclaimer:
      "Ši svetainė nėra niekaip susijusi, asocijuojama, patvirtinta ar remiama „Facebook“, taip pat „Facebook“ jos jokiu būdu netikrino, neperžiūrėjo, nepatvirtino ir nepalaiko. „Facebook“ yra registruotasis „Meta Platforms, Inc.“ prekės ženklas.",
  },
};