export type Lang = 'en' | 'hr';

export const person = {
  name: 'Danijel Dražetić',
  email: 'ddrazetic10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/danijel-drazetic/',
  locality: 'Brodski Drenovac',
  country: 'HR',
};

/** `to` lists the page sections a receipt line points at, in page order. */
type ReceiptLine = { item: string; value: string; to?: string[] };

type Project = {
  name: string;
  /** Anchor id and screenshot file name, when the shown name is generic. */
  key?: string;
  what: string;
  stack: string;
  period: string;
  url?: string;
  /** Link points to a pre-launch demo, not the live site. */
  demo?: boolean;
  /** Extra tools for the skill filter that the stack line leaves out. */
  tags?: string[];
  body: string;
};

type Job = { id?: string; period: string; role: string; place: string; note?: string };

export const copy: Record<
  Lang,
  {
    htmlLang: string;
    title: string;
    description: string;
    nav: { work: string; experience: string; about: string; contact: string; switchLabel: string; switchTo: string; switchHref: string; theme: string };
    skip: string;
    hero: { role: string; lead: string; sub: string; email: string; cv: string };
    receipt: {
      title: string;
      role: string;
      place: string;
      date: string;
      lines: ReceiptLine[];
      total: [string, string];
      status: [string, string];
      stamp: string;
      thanks: string;
      reprint: string;
      tear: string;
      label: string;
    };
    work: {
      heading: string;
      intro: string;
      visit: string;
      demo: string;
      prelaunch: string;
      shotAlt: string;
      noShot: string;
      projects: Project[];
    };
    /** Own projects, shown after the client work with the same layout */
    personal: { heading: string; intro: string; projects: Project[] };
    experience: { heading: string; jobs: Job[]; educationHeading: string; education: Job[] };
    skills: {
      heading: string;
      hint: string;
      usedIn: string;
      clear: string;
      groups: { name: string; items: string }[];
      ai: string;
      languages: string;
    }
    about: {
      heading: string;
      intro: string;
      photoAlt: string;
      stamp: string;
      items: { name: string; text: string }[];
    };
    contact: { heading: string; body: string; linkedin: string; copied: string; copyHint: string };
    footer: string;
    /** Read by screen readers only */
    a11y: { newTab: string; pdf: string };
  }
> = {
  en: {
    htmlLang: 'en',
    title: 'Danijel Dražetić, full stack developer',
    description:
      'Full stack developer from Croatia with 4+ years of experience. I build e-commerce platforms in PHP and Magento 2, and SaaS products with React, Next.js and Node.',
    nav: { work: 'Work', experience: 'Experience', about: 'About', contact: 'Contact', switchLabel: 'Hrvatski', switchTo: 'HR', switchHref: '/hr/', theme: 'Dark mode' },
    skip: 'Skip to content',
    hero: {
      role: 'Full stack developer',
      lead: 'I build e-commerce platforms in PHP and Magento 2, and SaaS products with React, Next.js and Node.',
      sub: 'Four years at Knightx, where I was a core developer on the rebuild of a Kuwaiti store with about 100,000 daily users. Before that, ten years building houses with my family’s construction company, alongside school and university. Based in Brodski Drenovac, Croatia, and open to new work.',
      email: 'Email me',
      cv: 'Download CV',
    },
    receipt: {
      title: 'Danijel Dražetić',
      role: 'Full stack developer',
      place: 'Brodski Drenovac, Croatia',
      date: 'Date',
      lines: [
        { item: 'Magento 2 and PHP', value: '4+ yrs', to: ['p-magento-upgrade', 'p-b2c-store', 'p-sheeel'] },
        { item: 'Daily users, rebuilt store', value: '~100k', to: ['p-sheeel'] },
        { item: 'Revenue growth after rebuild', value: '~90%', to: ['p-sheeel'] },
        { item: 'Custom modules, one store', value: '25+', to: ['p-b2c-store'] },
        { item: 'Payment providers integrated', value: '5', to: ['p-sheeel', 'p-b2c-store'] },
        { item: 'Next.js and React apps', value: 'yes', to: ['p-car-insurance', 'p-priceron', 'p-p-d-gradnja'] },
        { item: 'AI coding tools', value: 'daily', to: ['skills'] },
        { item: 'Code reviews, mentoring', value: 'yes', to: ['job-knightx'] },
        { item: 'Building houses, family firm', value: '10 yrs', to: ['job-gradnja'] },
        { item: 'Master’s, computer eng.', value: 'FERIT', to: ['edu-master'] },
      ],
      total: ['Total', 'Full stack developer'],
      status: ['Status', 'Open to work'],
      stamp: 'Open to work',
      thanks: 'Hvala! Thanks for stopping by.',
      reprint: 'Print again',
      tear: 'Tear off my CV',
      label: 'Receipt summarising my experience',
    },
    work: {
      heading: 'Selected work',
      intro: 'Client projects from my time at Knightx, newest first. Projects that are not live yet are shown without their names.',
      visit: 'Visit',
      demo: 'See the demo at',
      prelaunch: 'Pre-launch',
      shotAlt: '{name} home page',
      noShot: 'Screenshot coming at launch',
      projects: [
        {
          name: 'Car insurance platform',
          key: 'car-insurance',
          what: 'Online car insurance',
          stack: 'Next.js, Node.js, Express, PostgreSQL',
          period: 'Oct 2026 – now',
          demo: true,
          tags: ['React', 'CI/CD'],
          body: 'Moved the frontend from React and Vite to the Next.js App Router, with multilingual routing and SEO. On the backend I work on the quote and purchase flow, customer accounts, the back office and background jobs, with automated tests and CI.',
        },
        {
          name: 'Priceron',
          what: 'Price monitoring for retailers',
          stack: 'React, TypeScript, Python, Astro, Tailwind',
          period: 'Sep 2026 – now',
          url: 'https://priceron.com',
          body: 'Built dashboard features such as market insights, price suggestions with CSV and Excel export, trial mode and dark mode, plus the Python API endpoints behind them. Also built the bilingual marketing site and blog.',
        },
        {
          name: 'Magento store upgrade',
          key: 'magento-upgrade',
          what: 'Online store',
          stack: 'Magento 2, PHP 8.5, MariaDB, Valkey',
          period: 'Jun 2026 – now',
          demo: true,
          body: 'Upgraded the store from Magento 2.4.8 to 2.4.9 and PHP 8.3 to 8.5, with new MariaDB and Valkey versions and security hardening. Customized the Monri payment module so cancelled payments return store credit and coupons, and improved Lighthouse scores.',
        },
        {
          name: 'Croatian B2C store',
          key: 'b2c-store',
          what: 'Croatian online store',
          stack: 'Magento 2, PHP, Knockout.js, LESS',
          period: 'Feb – Jul 2026',
          demo: true,
          tags: ['WCAG', 'Payment gateways'],
          body: 'Built 25+ custom modules, including a one-step checkout, R1 business invoice fields, delivery options, grouped product filters, social login and a module that shows the lowest price from the last 30 days, as EU law requires. Set up and customized the Monri and WSPay payment modules, fixed WCAG accessibility issues and upgraded the store to Magento 2.4.8.',
        },
        {
          name: 'Sheeel',
          what: 'E-commerce platform in Kuwait, ~100k daily users',
          stack: 'Magento 2, PHP, MySQL, REST APIs',
          period: 'Apr 2023 – Jan 2026',
          url: 'https://sheeel.com',
          tags: ['Payment gateways'],
          body: 'My longest project. I was one of the core developers on the from-scratch rebuild of the platform on Magento 2 and the move to it, which helped grow monthly revenue by almost 90%. Integrated the TAP, MyFatoorah and Deema payments, built store credit, abandoned-cart recovery, REST APIs for the mobile apps and bundle-offer reports with CSV and Excel export, and patched the store against SessionReaper (CVE-2025-54236).',
        },
      ],
    },
    personal: {
      heading: 'Personal projects',
      intro: 'Built in my own time.',
      projects: [
        {
          name: 'P.D. Gradnja',
          what: 'Website for my family’s construction company',
          stack: 'Next.js, React, Tailwind, Vercel',
          period: '2026',
          url: 'https://pdgradnja.vercel.app',
          body: 'The website for the construction company I worked at for ten years. I built it on my own: the services, a project gallery that filters by type of work and opens each photo full size, the building process step by step, a contact form, and cookie and privacy pages.',
        },
      ],
    },
    experience: {
      heading: 'Experience',
      jobs: [
        { id: 'job-knightx', period: 'Apr 2023 – now', role: 'Full stack developer', place: 'Knightx', note: 'E-commerce platforms and SaaS products for clients in Croatia and Kuwait: Magento 2 in PHP, plus Next.js, Node.js and Python. I also review code and mentor computer engineering students from FERIT during their internships.' },
        { period: 'Jun 2022 – Apr 2023', role: 'Frontend developer', place: 'Knightx', note: 'Magento 2 themes in Knockout.js, jQuery and LESS.' },
        { period: 'Oct – Dec 2021', role: 'Frontend developer intern', place: 'Factory.dev', note: 'Two React projects: a multi-page site and a large image slider.' },
        { id: 'job-gradnja', period: '2012 – 2022', role: 'Construction worker', place: 'P.D. Gradnja', note: 'Building houses with my family’s construction company, alongside school and university.' },
      ],
      educationHeading: 'Education',
      education: [
        { id: 'edu-master', period: '2020 – 2022', role: 'Master’s degree, computer engineering', place: 'FERIT Osijek', note: 'Data and information technologies.' },
        { period: '2017 – 2020', role: 'Bachelor’s degree, computer engineering', place: 'FERIT Osijek' },
      ],
    },
    skills: {
      heading: 'Tools I use',
      hint: 'Pick a tool with a border to see which projects use it.',
      usedIn: 'Used in',
      clear: 'Show all',
      groups: [
        { name: 'Backend', items: 'PHP, Magento 2 / Adobe Commerce, Node.js, Express, Python, REST APIs, Composer, RabbitMQ' },
        { name: 'Frontend', items: 'JavaScript, TypeScript, React, Next.js, Astro, Tailwind, Knockout.js, jQuery, HTML, CSS, LESS' },
        { name: 'Data', items: 'MySQL, MariaDB, PostgreSQL, Redis, Valkey, OpenSearch' },
        { name: 'Ops', items: 'Docker, Linux, Git, CI/CD' },
        { name: 'AI', items: 'Claude Code, MCP, ChatGPT, Claude, GitHub Copilot, JetBrains AI' },
        { name: 'Other', items: 'Payment gateways, WCAG, Technical SEO, WordPress, WooCommerce' },
      ],
      ai: 'I use Claude Code every day for feature work, refactoring, debugging, tests and a first code review, with MCP servers, custom skills and subagents. Every AI-generated change goes through my own review and testing before it ships.',
      languages: 'Croatian is my first language. I work in English every day.',
    },
    about: {
      heading: 'Off the clock',
      intro:
        'I live in Brodski Drenovac, a small village in Slavonia. Outside work you’ll usually find me on the football pitch or at the fire station.',
      photoAlt: 'Portrait of Danijel Dražetić',
      stamp: 'Off duty',
      items: [
        {
          name: 'Football',
          text: 'I play midfield for our village club, and my weekends go to county league matches.',
        },
        {
          name: 'Volunteer firefighter',
          text: 'I’m a member of the local volunteer fire brigade. Drills, summer fire watch and the occasional call in the middle of the night have taught me to stay calm and work step by step. That comes in handy when something breaks in production, too.',
        },
        {
          name: 'Building',
          text: 'Ten years on building sites with my family’s construction company made me handy with tools, so I still do the repairs around the house myself.',
        },
      ],
    },
    contact: {
      heading: 'Let’s talk',
      body: 'Looking for a developer who knows Magento inside out and is comfortable in React and Node too? Send me an email.',
      linkedin: 'LinkedIn profile',
      copied: 'Address copied. Paste it into your mail app.',
      copyHint: 'Copies the address',
    },
    footer: 'Built with Astro. The portrait on the receipt is my photo, dithered like a thermal print.',
    a11y: { newTab: '(opens in a new tab)', pdf: '(PDF)' },
  },
  hr: {
    htmlLang: 'hr',
    title: 'Danijel Dražetić, full stack developer',
    description:
      'Full stack developer iz Hrvatske s više od 4 godine iskustva. Izrađujem e-commerce platforme u PHP-u i Magentu 2 te SaaS proizvode u Reactu, Next.js-u i Node.js-u.',
    nav: { work: 'Projekti', experience: 'Iskustvo', about: 'O meni', contact: 'Kontakt', switchLabel: 'English', switchTo: 'EN', switchHref: '/', theme: 'Tamni način' },
    skip: 'Preskoči na sadržaj',
    hero: {
      role: 'Full stack developer',
      lead: 'Izrađujem e-commerce platforme u PHP-u i Magentu 2 te SaaS proizvode u Reactu, Next.js-u i Node.js-u.',
      sub: 'Četiri godine u Knightxu, gdje sam bio jedan od ključnih developera na izradi nove platforme za kuvajtsku web trgovinu s oko 100.000 korisnika dnevno. Prije toga deset godina gradio sam kuće u obiteljskoj građevinskoj tvrtki, uz školu i fakultet. Živim u Brodskom Drenovcu i otvoren sam za nove poslove.',
      email: 'Pošalji mail',
      cv: 'Preuzmi CV',
    },
    receipt: {
      title: 'Danijel Dražetić',
      role: 'Full stack developer',
      place: 'Brodski Drenovac, Hrvatska',
      date: 'Datum',
      lines: [
        { item: 'Magento 2 i PHP', value: '4+ god.', to: ['p-magento-upgrade', 'p-b2c-store', 'p-sheeel'] },
        { item: 'Korisnika dnevno, nova platf.', value: '~100k', to: ['p-sheeel'] },
        { item: 'Rast prihoda nakon migracije', value: '~90%', to: ['p-sheeel'] },
        { item: 'Vlastiti moduli, 1 trgovina', value: '25+', to: ['p-b2c-store'] },
        { item: 'Integrirani sustavi plaćanja', value: '5', to: ['p-sheeel', 'p-b2c-store'] },
        { item: 'Next.js i React aplikacije', value: 'da', to: ['p-car-insurance', 'p-priceron', 'p-p-d-gradnja'] },
        { item: 'AI alati za razvoj', value: 'svaki dan', to: ['skills'] },
        { item: 'Code review i mentoriranje', value: 'da', to: ['job-knightx'] },
        { item: 'Obiteljska gradnja kuća', value: '10 god.', to: ['job-gradnja'] },
        { item: 'Mag. ing. računarstva', value: 'FERIT', to: ['edu-master'] },
      ],
      total: ['Ukupno', 'Full stack developer'],
      status: ['Status', 'Otvoren za posao'],
      stamp: 'Otvoren za posao',
      thanks: 'Hvala na posjeti!',
      reprint: 'Ispiši ponovno',
      tear: 'Otrgni moj CV',
      label: 'Račun sa sažetkom mog iskustva',
    },
    work: {
      heading: 'Odabrani projekti',
      intro: 'Projekti za klijente iz Knightxa, od najnovijeg. Projekti koji još nisu objavljeni prikazani su bez imena.',
      visit: 'Posjeti',
      demo: 'Pogledaj demo na',
      prelaunch: 'Uskoro',
      shotAlt: 'Početna stranica, {name}',
      noShot: 'Slika stiže s lansiranjem',
      projects: [
        {
          name: 'Platforma za osiguranje vozila',
          key: 'car-insurance',
          what: 'Online osiguranje vozila',
          stack: 'Next.js, Node.js, Express, PostgreSQL',
          period: 'lis 2026. – danas',
          demo: true,
          tags: ['React', 'CI/CD'],
          body: 'Prebacio frontend s Reacta i Vitea na Next.js App Router s višejezičnim rutama i SEO-om. Na backendu radim na izračunu ponude i kupnji, korisničkim računima, backofficeu i pozadinskim poslovima, uz automatizirane testove i CI.',
        },
        {
          name: 'Priceron',
          what: 'Praćenje cijena za trgovce',
          stack: 'React, TypeScript, Python, Astro, Tailwind',
          period: 'ruj 2026. – danas',
          url: 'https://priceron.com',
          body: 'Izradio funkcionalnosti nadzorne ploče poput tržišnih uvida, prijedloga cijena s izvozom u CSV i Excel, probnog razdoblja i tamnog načina rada te pripadajući Python API. Izradio i dvojezičnu marketinšku stranicu s blogom.',
        },
        {
          name: 'Nadogradnja Magento trgovine',
          key: 'magento-upgrade',
          what: 'Web trgovina',
          stack: 'Magento 2, PHP 8.5, MariaDB, Valkey',
          period: 'lip 2026. – danas',
          demo: true,
          body: 'Nadogradio trgovinu s Magento 2.4.8 na 2.4.9 i s PHP-a 8.3 na 8.5, uz nove verzije MariaDB-a i Valkeyja te sigurnosno ojačavanje. Prilagodio Monri modul plaćanja da se kod otkazanih plaćanja vraćaju store credit i kuponi te poboljšao Lighthouse rezultate.',
        },
        {
          name: 'Hrvatska B2C web trgovina',
          key: 'b2c-store',
          what: 'Hrvatska web trgovina',
          stack: 'Magento 2, PHP, Knockout.js, LESS',
          period: 'velj – srp 2026.',
          demo: true,
          tags: ['WCAG', 'Sustavi plaćanja'],
          body: 'Izradio 25+ vlastitih modula, uključujući one-step checkout, polja za R1 račune, opcije dostave, grupirane filtere proizvoda, prijavu putem društvenih mreža i modul koji prikazuje najnižu cijenu u zadnjih 30 dana, kako traži EU zakon. Postavio i prilagodio Monri i WSPay module plaćanja, ispravio WCAG probleme pristupačnosti i nadogradio trgovinu na Magento 2.4.8.',
        },
        {
          name: 'Sheeel',
          what: 'E-commerce platforma u Kuvajtu, ~100k korisnika dnevno',
          stack: 'Magento 2, PHP, MySQL, REST API',
          period: 'tra 2023. – sij 2026.',
          url: 'https://sheeel.com',
          tags: ['Sustavi plaćanja'],
          body: 'Moj najduži projekt. Bio sam jedan od ključnih developera na izradi nove platforme od nule na Magentu 2 i migraciji na nju, što je pridonijelo rastu mjesečnog prihoda od gotovo 90%. Integrirao TAP, MyFatoorah i Deema plaćanja, izradio store credit, povrat napuštenih košarica, REST API za mobilne aplikacije i izvještaje o bundle ponudama s izvozom u CSV i Excel te zaštitio trgovinu od SessionReapera (CVE-2025-54236).',
        },
      ],
    },
    personal: {
      heading: 'Osobni projekti',
      intro: 'Radim ih u slobodno vrijeme.',
      projects: [
        {
          name: 'P.D. Gradnja',
          what: 'Web stranica obiteljske građevinske tvrtke',
          stack: 'Next.js, React, Tailwind, Vercel',
          period: '2026.',
          url: 'https://pdgradnja.vercel.app',
          body: 'Web stranica građevinske tvrtke u kojoj sam radio deset godina. Izradio sam je sam: usluge, galeriju radova koja se filtrira po vrsti posla i otvara svaku fotografiju u punoj veličini, proces gradnje korak po korak, kontakt obrazac te stranice o kolačićima i privatnosti.',
        },
      ],
    },
    experience: {
      heading: 'Iskustvo',
      jobs: [
        { id: 'job-knightx', period: 'tra 2023. – danas', role: 'Full stack developer', place: 'Knightx', note: 'E-commerce platforme i SaaS proizvodi za klijente u Hrvatskoj i Kuvajtu: Magento 2 u PHP-u te Next.js, Node.js i Python. Radim i pregled koda te mentoriram studente računarstva s FERIT-a tijekom njihove prakse.' },
        { period: 'lip 2022. – tra 2023.', role: 'Frontend developer', place: 'Knightx', note: 'Magento 2 teme u Knockout.js-u, jQueryju i LESS-u.' },
        { period: 'lis – pro 2021.', role: 'Frontend developer, praksa', place: 'Factory.dev', note: 'Dva projekta u Reactu: višestranična stranica i veliki klizač slika.' },
        { id: 'job-gradnja', period: '2012. – 2022.', role: 'Građevinski radnik', place: 'P.D. Gradnja', note: 'Gradnja kuća u obiteljskoj građevinskoj tvrtki, uz školu i fakultet.' },
      ],
      educationHeading: 'Obrazovanje',
      education: [
        { id: 'edu-master', period: '2020. – 2022.', role: 'Magistar inženjer računarstva', place: 'FERIT Osijek', note: 'Podatkovne i informacijske tehnologije.' },
        { period: '2017. – 2020.', role: 'Prvostupnik inženjer računarstva', place: 'FERIT Osijek' },
      ],
    },
    skills: {
      heading: 'Alati s kojima radim',
      hint: 'Odaberite uokvireni alat i vidite u kojim projektima ga koristim.',
      usedIn: 'Korišteno u',
      clear: 'Prikaži sve',
      groups: [
        { name: 'Backend', items: 'PHP, Magento 2 / Adobe Commerce, Node.js, Express, Python, REST API, Composer, RabbitMQ' },
        { name: 'Frontend', items: 'JavaScript, TypeScript, React, Next.js, Astro, Tailwind, Knockout.js, jQuery, HTML, CSS, LESS' },
        { name: 'Podaci', items: 'MySQL, MariaDB, PostgreSQL, Redis, Valkey, OpenSearch' },
        { name: 'Ops', items: 'Docker, Linux, Git, CI/CD' },
        { name: 'AI', items: 'Claude Code, MCP, ChatGPT, Claude, GitHub Copilot, JetBrains AI' },
        { name: 'Ostalo', items: 'Sustavi plaćanja, WCAG, Tehnički SEO, WordPress, WooCommerce' },
      ],
      ai: 'Claude Code koristim svaki dan za nove funkcionalnosti, refaktoriranje, debugiranje, testove i prvi pregled koda, uz MCP servere, vlastite skillove i subagente. Svaku promjenu koju generira AI sam pregledam i testiram prije nego što ode u produkciju.',
      languages: 'Hrvatski mi je materinski jezik, a na engleskom radim svaki dan.',
    },
    about: {
      heading: 'Izvan posla',
      intro:
        'Živim u Brodskom Drenovcu, malom selu u Slavoniji. Kad ugasim računalo, najčešće me možete naći na nogometnom igralištu ili u vatrogasnom domu.',
      photoAlt: 'Fotografija Danijela Dražetića',
      stamp: 'Slobodan dan',
      items: [
        {
          name: 'Nogomet',
          text: 'Igram u veznom redu za naš seoski klub, a vikendi su mi rezervirani za utakmice županijske lige.',
        },
        {
          name: 'Dobrovoljni vatrogasac',
          text: 'Član sam našeg DVD-a. Vježbe, ljetna dežurstva i poneka intervencija usred noći naučili su me da ostanem smiren i radim korak po korak. To dobro dođe i kad u produkciji nešto pođe po zlu.',
        },
        {
          name: 'Gradnja',
          text: 'Deset godina na gradilištima s obiteljskom građevinskom tvrtkom naučilo me raditi rukama, pa i danas sve popravke po kući radim sam.',
        },
      ],
    },
    contact: {
      heading: 'Javite se',
      body: 'Tražite developera koji Magento zna u dušu, a snalazi se i u Reactu i Node.js-u? Pošaljite mi mail.',
      linkedin: 'LinkedIn profil',
      copied: 'Adresa kopirana. Zalijepite je u svoj mail.',
      copyHint: 'Kopira adresu',
    },
    footer: 'Izrađeno u Astru. Portret na računu je moja fotografija, ispisana kao na termalnom pisaču.',
    a11y: { newTab: '(otvara se u novoj kartici)', pdf: '(PDF)' },
  },
};
