/*
  YOUR PROJECTS
  Edit this file in TextEdit (Format > Make Plain Text) or any text editor.

  How to add or change a project:
  1. Put the images in img/<project slug>/ (e.g. img/zara-gold/01.jpg).
  2. Copy one project block below (from { to },) and paste it where you want it.
  3. Change the words inside the quotes. Keep the quotes and commas.
  4. images: list "folder/file" exactly, e.g. "zara-gold/01.jpg", first one is the home page thumbnail.
     Odd numbered projects show on the right, even on the left.
     Portrait works best for odd, landscape for even.
  4c. landscape: true, on a project shows all its images cropped to landscape (that page only).
  4d. thumbnail: "folder/file.jpg", sets a different home page thumbnail (optional).
  4b. a video (.mp4) can go in images too: it plays muted on a loop.
      Put -916 at the end of its name (e.g. film-916.mp4) to show it cropped to 9:16.
      Put -loop at the end of its name (e.g. 05-loop.mp4) for no sound button.
  5. film: paste a YouTube link, or leave it as "".
  6. slug: a short unique name, no spaces, used in the page address.
  7. title shows on the home page. heading shows on the project page
     (use \n for a new line). Credits can be people lists or a text block.

  The order here is the order on the site (01, 02, 03...).
*/

window.PROJECTS = [
  {
    slug: "boss-out-of-office",
    title: "BOSS \"Out of Office\"",
    heading: "BOSS Spring/Summer 2025\nFashion Show and Lookbook",
    year: "2025",
    description: "\"Out of Office\": a satirical take on modern workwear, with no office in sight.",
    film: "",
    credits: [
      { group: "Lookbook", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Photographer", "Daniel Archer"],
        ["Producer", "Daniela Echeverri"]
      ]},
      { group: "BOSS", people: [
        ["Creative Director", "Marco Falcioni"],
        ["Stylist/Fashion Editor", "Vanessa Reid"],
        ["Head of Global Content", "Stephan Dimu"],
        ["Head of Global Production", "Tarik Bouhraoua"],
        ["Team Leader Art Direction", "Basile Theet"],
        ["Editor in Chief", "Ben Cobb"],
        ["Casting Director", "Piergiorgio Del Moro"],
        ["Stylists", "Alex Badia, George Cortina, Luke Day, Ugo\u00a0Mozie"],
        ["Hair", "Holli Smith"],
        ["Make Up", "Yadim"]
      ]},
      { group: "Models", text: "Addison Soens, Alex Consani, Alton Mason, Amelia Gray, Angelina Kendall, Anok Yai, Awar Odhiang, Bibi Breslin, Cheikh Diakhate, Claudio Goncalves, Colin Jones, Devyn Garcia, Edoardo Sebastianelli, Ella McCutcheon, Fernando Cabral, Hamin Yu, Henry Kitcher, Ida Heiner, Jeanne Cadieu, Jessica Miller, Jiahui Zhang, Julia Nobis, Karolin Wolter, Karolina Spakowski, Leo Cremer, Leon Dame, Libby Bennett, Mona Tougaard, Nand Quivreux, Nizar Talal, Paloma Elsesser, Rosalieke Fuchs, Selena Forrest, Sheila Bawar, Takfarines Bengana, Ugbad, Vasko Luyckx, Walid Fiher, Xu Meen" }
    ],
    images: ["boss-out-of-office/01.jpg", "boss-out-of-office/02.jpg", "boss-out-of-office/03.jpg", "boss-out-of-office/04.jpg", "boss-out-of-office/05.jpg", "boss-out-of-office/06.jpg", "boss-out-of-office/07.jpg", "boss-out-of-office/08.jpg", "boss-out-of-office/film-916.mp4"]
  },
  {
    slug: "boss-porsche",
    title: "BOSS x Porsche",
    heading: "BOSS x Porsche 2024",
    year: "2024",
    description: "A campaign concept built around car meet culture, capturing momentum and style for the BOSS\u00a0x\u00a0Porsche\u00a0collection.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Global Head of Content", "Stephan Dimu"],
        ["Global Head of Content Production", "Tarik Bouhraoua"],
        ["Senior Social Art Director", "Jason Last"],
        ["Photographer", "Théo de Gueltzl"],
        ["Videographer", "Cole Borgstadt"],
        ["Groomer", "David Cox"],
        ["Styling", "Tara Boyette"],
        ["Production", "Studio LOU"]
      ]},
      { group: "Models", text: "Khadim Sock, Liam Kelly" }
    ],
    landscape: true,
    images: ["boss-porsche/07.mp4", "boss-porsche/web/01.jpg", "boss-porsche/web/02.jpg", "boss-porsche/web/03.jpg", "boss-porsche/web/05.jpg", "boss-porsche/web/06.jpg", "boss-porsche/web/08.mp4"]
  },
  {
    slug: "boss-performance-26",
    title: "BOSS Performance 26",
    heading: "BOSS Performance 2026",
    year: "2026",
    description: "Tailoring in suspension. Inspired by and featuring Yoann Bourgeois, BOSS Performance pieces shot to stretch, breathe and move with the body.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Global Head of Content", "Stephan Dimu"],
        ["Global Head of Content Production", "Tarik Bouhraoua"],
        ["Senior Social Video Art Director", "Jason Last"],
        ["Photographer", "Jeremy Everett"],
        ["Videographer", "Josue Graesslin"],
        ["HMU", "Sarah Rabel"],
        ["Styling", "Jim Moore"],
        ["Talent", "Yoann Bourgeois"],
        ["Production", "Studio LOU"]
      ]}
    ],
    thumbnail: "boss-performance-26/web/thumbnail.jpg",
    images: ["boss-performance-26/web/01.jpg", "boss-performance-26/web/02.jpg", "boss-performance-26/web/02.mp4", "boss-performance-26/web/03.jpg", "boss-performance-26/web/two-men.jpg", "boss-performance-26/web/man-in-cap.jpg", "boss-performance-26/web/08.jpg", "boss-performance-26/web/09.jpg", "boss-performance-26/web/10.jpg", "vimeo:1193558499"]
  },
  {
    slug: "boss-samsonite",
    title: "BOSS x Samsonite",
    heading: "BOSS x Samsonite 2024\nSocial Campaign",
    year: "2024",
    description: "Travel, rescaled. One oversized suitcase turned a partnership launch into a scroll-stopping, product\u2011first\u00a0moment.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Senior Content Producer", "Connor Spindler Kelly"],
        ["Product Manager", "Giulia Fani"],
        ["Photographer", "Pablo Di Prima"],
        ["Set Designer", "Michał Zomer"],
        ["Fashion Stylist", "Michal Koszek"],
        ["Styling Assistant", "Ania Dębicka"],
        ["HMU", "Aga Brudny"],
        ["Production", "Warsaw Creatives"],
        ["Executive Producer", "Anna Boczkowska"],
        ["Producer", "Sonia Chłosta"],
        ["Production Manager", "Kaja Matraszek"],
        ["Production Assistant", "Kinga Majewska"]
      ]},
      { group: "Models", text: "Jeremiah, Chiara, Ryan" }
    ],
    thumbnail: "boss-samsonite/web/thumbnail-square.mp4",
    images: ["boss-samsonite/web/02.jpg", "boss-samsonite/web/01.mp4", "boss-samsonite/web/03.jpg", "boss-samsonite/web/04.jpg", "boss-samsonite/web/05-loop.mp4"]
  },
  {
    slug: "boss-made-to-measure",
    title: "BOSS Made to Measure",
    heading: "BOSS Made to Measure 2024",
    year: "2025",
    description: "A campaign for BOSS's personalised tailoring service, where every suit is cut and fitted for the individual.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Global Head of Content", "Stephan Dimu"],
        ["Team Leader Art Direction", "Basile Theet"],
        ["Manager Producer\u00a0Global\u00a0Content", "Johanna\u00a0Von\u00a0Bismarck"],
        ["Photographer", "Amit Israeli"],
        ["Stylist", "Tony Cook"],
        ["Set Designer", "Samuel Pidgen"],
        ["Production", "Studio LOU"]
      ]}
    ],
    thumbnail: "boss-made-to-measure/web/01.jpg",
    images: ["boss-made-to-measure/web/01.jpg", "boss-made-to-measure/web/02.jpg", "boss-made-to-measure/web/03.jpg", "boss-made-to-measure/web/04.jpg", "boss-made-to-measure/web/05.jpg", "boss-made-to-measure/web/06.jpg", "boss-made-to-measure/web/07.jpg", "boss-made-to-measure/web/10.jpg"]
  },
  {
    slug: "hugo-blue",
    title: "HUGO Blue",
    heading: "HUGO Blue 2025",
    year: "2025",
    description: "Double denim, no rules. One uniform, worn by everyone.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Global Head of Content", "Stephan Dimu"],
        ["Global Head of Content Production", "Tarik Bouhraoua"],
        ["Producer", "Daniela Echeverri"],
        ["Photographer", "Clara Balzary"],
        ["Fashion Editor and Stylist", "Gro Curtis"],
        ["Hair Stylist", "Egon Crivillers"],
        ["Makeup Artist", "Paco Garrigues"],
        ["Casting Director", "Julie Sinios"],
        ["Videographer", "Aran Martinez"]
      ]},
      { group: "Models", text: "Colin Jones, Indira Scott, Mathieu Simoneau, Noah Becker" }
    ],
    thumbnail: "hugo-blue/web/02.jpg",
    images: ["hugo-blue/web/01.mp4", "hugo-blue/web/02.jpg", "hugo-blue/web/03.jpg", "hugo-blue/web/04.jpg", "hugo-blue/web/05.jpg", "hugo-blue/web/06.mp4", "hugo-blue/web/07.jpg", "hugo-blue/web/08.jpg", "hugo-blue/web/10.mp4"]
  },
  {
    slug: "hugo-red",
    title: "HUGO Red",
    heading: "HUGO Red 2025",
    year: "2025",
    description: "HUGO Red, festive campaign.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Global Head of Content", "Stephan Dimu"],
        ["Global Head of Content Production", "Tarik Bouhraoua"],
        ["Producer", "Daniela Echeverri"],
        ["Photographer", "Clara Balzary"],
        ["Fashion Editor and Stylist", "Gro Curtis"],
        ["Hair Stylist", "Egon Crivillers"],
        ["Makeup Artist", "Paco Garrigues"],
        ["Casting Director", "Julie Sinios"],
        ["Videographer", "Aran Martinez"]
      ]},
      { group: "Models", text: "Colin Jones, Indira Scott, Mathieu Simoneau, Noah Becker" }
    ],
    thumbnail: "hugo-red/web/02.jpg",
    images: ["hugo-red/web/01.mp4", "hugo-red/web/02.jpg", "hugo-red/web/03.jpg", "hugo-red/web/04.jpg", "hugo-red/web/05.jpg", "hugo-red/web/06.mp4", "hugo-red/web/07.jpg", "hugo-red/web/08.jpg", "hugo-red/web/09.jpg", "hugo-red/web/10.jpg", "hugo-red/web/11.mp4"]
  },
  {
    slug: "boss-performance-24",
    title: "BOSS Performance 24",
    heading: "BOSS Performance 2024\nSocial Campaign",
    year: "2024",
    description: "Breathable, wrinkle-free, airtight looks, tested to the limit. Featuring Matteo Berrettini.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Head of Global Creative Content", "Stephan Dimu"],
        ["Global Art Direction Team Lead", "Basile Theet"],
        ["Senior Content Producer", "Connor Spindler Kelly"],
        ["Director", "91 Rules"],
        ["Director of Photography", "Htat Lin Htut"],
        ["Production Designer", "Helen Gadjilova"],
        ["Stylist", "Danny Reed"],
        ["Groomer", "Neil Moodie"],
        ["Production", "Object & Animal"],
        ["Executive Producer", "Alex Brinkman"],
        ["Producer", "@archiejs"],
        ["French Production", "Shot in Mars"],
        ["Edit", "Cabin Edit"],
        ["Colourist", "Joseph Bicknell, Company 3"],
        ["Junior Colourist", "Patrick Devine III"],
        ["Composer and Sound Design", "Staub Audio"],
        ["VFX and Finishing", "Framestore"]
      ]},
      { group: "Talent", text: "Matteo Berrettini" }
    ],
    images: ["boss-performance-24/web/01.jpg", "boss-performance-24/web/02.mp4", "boss-performance-24/web/03.jpg", "boss-performance-24/web/04.jpg", "boss-performance-24/web/05.jpg", "boss-performance-24/web/06.jpg"]
  },
  {
    slug: "boss-resort",
    title: "BOSS Resort",
    heading: "BOSS Resort 2024",
    year: "2024",
    description: "A mini campaign set at sea, capturing the collection in close, product-focused moments.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Global Head of Content", "Stephan Dimu"],
        ["Senior Social Art Director", "Jason Last"],
        ["Photographer", "Jeremy Everett"],
        ["Director", "Cole Borgstadt"],
        ["Fashion Editor and Stylist", "Alex Assil"],
        ["Hair Stylist", "Rachel Lee"],
        ["Makeup Artist", "Holly Silius"],
        ["Casting Director", "Cicek Yusuf"]
      ]},
      { group: "Models", text: "Tara Halliwell, Valentin Humbroich" }
    ],
    thumbnail: "boss-resort/web/thumbnail-light-916.mp4",
    images: ["boss-resort/web/01.jpg", "boss-resort/web/02.jpg", "boss-resort/web/03.jpg", "boss-resort/web/04.jpg", "boss-resort/web/05.jpg", "boss-resort/web/06.jpg", "boss-resort/web/07.jpg", "boss-resort/web/08.jpg", "boss-resort/web/campaign.mp4"]
  },
  {
    slug: "zara-western",
    title: "ZARA Western Collection",
    heading: "ZARA Western Collection 2020",
    year: "2020",
    description: "A western coats editorial, shot in collaboration with the Compton Cowboys.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Art Director", "Milan London"],
        ["Photographer", "Zoe Ghertner"],
        ["Head of Styling", "Lucia Catoira"],
        ["Hair Stylist", "Tamara McNaughton"],
        ["Makeup Artist", "Fara Homidi"],
        ["Manicurist", "Betina Goldstein"],
        ["Set Designer", "Spencer Vrooman"],
        ["Producer", "Wes Olson"]
      ]},
      { group: "Models", text: "Kris Grikaite, Compton Cowboys" }
    ],
    thumbnail: "zara-western/web/02.jpg",
    images: ["zara-western/web/01.jpg", "zara-western/web/02.jpg", "zara-western/web/03.jpg", "zara-western/web/04.jpg", "zara-western/web/05.jpg", "zara-western/web/06.jpg", "zara-western/web/07-loop.mp4"]
  },
  {
    slug: "boss-naomi",
    title: "BOSS x Naomi",
    heading: "BOSS x Naomi 2024",
    year: "2024",
    description: "The lookbook for BOSS x Naomi, a capsule collection designed by Naomi Campbell.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Senior Art Direction Manager", "Milan London"],
        ["Designer", "Naomi Campbell"],
        ["Photographer", "William Arcand"],
        ["Fashion Editor and Stylist", "Patti Wilson"],
        ["Hair Stylist", "Neil Moodie"],
        ["Makeup Artist", "Gloria Rico"],
        ["Casting Director", "Monika Domarke"]
      ]},
      { group: "Models", text: "Amar Akway, Sijia Kang" }
    ],
    images: ["boss-naomi/web/01.jpg", "boss-naomi/web/02.jpg", "boss-naomi/web/03.jpg", "boss-naomi/web/04.jpg", "boss-naomi/web/05.jpg", "boss-naomi/web/06.jpg", "boss-naomi/web/07.jpg"]
  },
  {
    slug: "zara-gold",
    title: "ZARA x Gold",
    heading: "ZARA x Gold Editorial 2019",
    year: "2019",
    description: "A study of gold as habit, not occasion. An experiment in shooting jewellery where it lives.",
    film: "",
    credits: [
      { group: "Team", people: [
        ["Art Director", "Milan London"],
        ["Photographer", "Zoe Ghertner"],
        ["Hair Stylist", "Tamara McNaughton"],
        ["Makeup Artist", "Fara Homidi"],
        ["Manicurist", "Betina Goldstein"],
        ["Set Designer", "Spencer Vrooman"],
        ["Producer", "Wes Olson"]
      ]},
      { group: "Model", text: "Julia Nobis" }
    ],
    images: ["zara-gold/web/01.jpg", "zara-gold/web/02.jpg", "zara-gold/web/03.jpg", "zara-gold/web/04.jpg", "zara-gold/web/05.jpg", "zara-gold/web/06.jpg", "zara-gold/web/07.jpg", "zara-gold/web/08.jpg", "zara-gold/web/10.jpg"]
  }
];
