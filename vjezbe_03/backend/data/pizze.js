let pizze = [
  {
    id: 1,
    naziv: "Margherita",
    opis: "Klasična pizza s rajčicom i sirom",
    sastojci: ["rajčica", "sir"],
    image_url:
      "https://imageproxy.wolt.com/menu/menu-images/62e8da6a5f82bf5ddcde2030/e5443e42-1254-11ed-88d6-a2addea4aca1_wolt_la_capinera_29.07.2022._product_5.jpeg",
    cijene: { mala: 7.3, srednja: 9.2, jumbo: 16.2 },
  },
  {
    id: 2,
    naziv: "Napolitana",
    opis: "Pizza sa slanim inćunima i kaparima",
    sastojci: ["rajčica", "sir", "slani inćuni", "kapari"],
    image_url:
      "https://imageproxy.wolt.com/menu/menu-images/62e8da6a5f82bf5ddcde2030/c867ce2e-1254-11ed-a526-a2addea4aca1_wolt_la_capinera_29.07.2022._product_1.jpeg",
    cijene: { mala: 8.2, srednja: 10.7, jumbo: 19.1 },
  },
  {
    id: 3,
    naziv: "Funghi",
    opis: "Klasična pizza s gljivama",
    sastojci: ["rajčica", "sir", "gljive"],
    image_url:
      "https://imageproxy.wolt.com/menu/menu-images/62e8da6a5f82bf5ddcde2030/05304ce6-1255-11ed-b880-2eb56ec4fc52_wolt_la_capinera_29.07.2022._product_9.jpeg",
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 },
  },
  {
    id: 4,
    naziv: "Šunka",
    opis: "Klasična pizza sa šunkom i sirom",
    sastojci: ["rajčica", "sir", "šunka"],
    image_url:
      "https://imageproxy.wolt.com/menu/menu-images/62e8da6a5f82bf5ddcde2030/294d61f8-1256-11ed-ac66-be06ac34fdb0_hot_pizza_full_resolution_13__1_.jpeg",
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 },
  },
  {
    id: 5,
    naziv: "Poli",
    opis: "Pizza s purećom ili pilećom šunkom",
    image_url:
      "https://imageproxy.wolt.com/menu/menu-images/62e8da6a5f82bf5ddcde2030/a2db4f56-125d-11ed-91fc-023ecd03a17a_wolt_pizzeria_rikula_05.05.2021_full_5.jpeg",
    sastojci: ["rajčica", "sir", "pureća/pileća šunka"],
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 },
  },
  {
    id: 6,
    naziv: "Capricciosa",
    opis: "Pizza sa šunkom, sirom i gljivama",
    image_url:
      "https://imageproxy.wolt.com/menu/menu-images/62e8da6a5f82bf5ddcde2030/05304ce6-1255-11ed-b880-2eb56ec4fc52_wolt_la_capinera_29.07.2022._product_9.jpeg",
    sastojci: ["rajčica", "sir", "gljive", "šunka"],
    cijene: { mala: 7.9, srednja: 9.9, jumbo: 18.0 },
  },
  {
    id: 7,
    naziv: "Salami",
    opis: "Pizza sa salaminom i sirom",
    image_url:
      "https://assets-us-01.kc-usercontent.com/e955c883-9cfb-008d-7c9a-d3a70f4578d4/95d82c4f-8cc9-4450-9ab6-f0e902ead03a/Hard%20Salami%20Pizza%20with%20Hot%20Honey.jpg?w=1280&auto=format",
    sastojci: ["rajčica", "sir", "salamin"],
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 },
  },
  {
    id: 8,
    naziv: "Vegetarijana",
    opis: "Vegetarijanska pizza s gljivama i povrćem",
    image_url:
      "https://liberopizza.com/wp-content/uploads/2023/03/Vegeterijana-Libero-Pizza-Cela.jpg",
    sastojci: ["rajčica", "sir", "gljive", "povrće razno"],
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 },
  },
  {
    id: 9,
    naziv: "Quattro Formaggi",
    opis: "Pizza s četiri vrste sira",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyL3bR0WCcS12vLnoOQkbhS9A15rteBXK_Eb-hjExdMXXG5xccc8n3gVZV&s=10",
    sastojci: ["rajčica", "četiri vrste sira"],
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 },
  },
  {
    id: 10,
    naziv: "Sette Formaggi",
    opis: "Pizza sa sedam vrsta sira",
    sastojci: ["rajčica", "sedam sireva"],
    image_url:
      "https://imageproxy.wolt.com/assets/69148293540b72ec547cfb21",
    cijene: { mala: 9.2, srednja: 12.7, jumbo: 21.7 },
  },
  {
    id: 11,
    naziv: "Quattro Stagioni-Mix",
    opis: "Pizza s gljivama, šunkom, tunjevinom i artičokama",
    sastojci: ["rajčica", "sir", "gljive", "šunka", "tunjevina", "artičoki"],
    image_url:
      "https://imageproxy.wolt.com/assets/691482b08f42c080e9ef8c25",
    cijene: { mala: 9.2, srednja: 12.7, jumbo: 21.7 },
  },
  {
    id: 12,
    naziv: "Al Tonno",
    opis: "Pizza s tunjevinom i sirom",
    sastojci: ["rajčica", "sir", "tunjevina"],
    image_url:
      "https://imageproxy.wolt.com/assets/691482cad63f42c8e14642cc",
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 21.9 },
  },
  {
    id: 13,
    naziv: "Frutti di Mare",
    opis: "Morska pizza s plodovima mora i slanim inćunima",
    sastojci: ["rajčica", "sir", "plodovi mora", "slani inćuni"],
    image_url:
      "https://imageproxy.wolt.com/assets/691482e4d63f42c8e14642cd",
    cijene: { mala: 9.9, srednja: 13.7, jumbo: 23.8 },
  },
  {
    id: 14,
    naziv: "Fantasia",
    opis: "Bogata pizza sa šunkom, pancetom, povrćem i vrhnjem",
    sastojci: [
      "rajčica",
      "sir",
      "gljive",
      "šunka",
      "paprika",
      "panceta",
      "vrhnje",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/691482f8677b2ab06a1d0a46",
    cijene: { mala: 9.4, srednja: 12.7, jumbo: 22.2 },
  },
  {
    id: 15,
    naziv: "Mozzarella i Rukola",
    opis: "Pizza s mozzarellom, rukolom i cherry rajčicama",
    sastojci: ["rajčica", "sir", "mozzarella", "rukola", "cherry rajčica"],
    image_url:
      "https://imageproxy.wolt.com/assets/69148315bc955246290cb889",
    cijene: { mala: 9.9, srednja: 13.7, jumbo: 23.8 },
  },
  {
    id: 16,
    naziv: "Istriana",
    opis: "Istarska pizza s ombolom, kobasicama i maslinama",
    sastojci: ["rajčica", "sir", "ombolo", "kobasice", "masline"],
    image_url:
      "https://imageproxy.wolt.com/assets/69148331677b2ab06a1d0a49",
    cijene: { mala: 10.4, srednja: 13.7, jumbo: 23.7 },
  },
  {
    id: 17,
    naziv: "Pršut",
    opis: "Pizza s pršutom, mozzarellom i skutom",
    sastojci: ["rajčica", "mozzarella", "skuta", "pršut"],
    image_url:
      "https://imageproxy.wolt.com/assets/69148350bc955246290cb88b",
    cijene: { mala: 10.4, srednja: 13.7, jumbo: 23.7 },
  },
  {
    id: 18,
    naziv: "Contadina",
    opis: "Rustikalna pizza s pancetom, lukom i češnjakom",
    sastojci: ["rajčica", "sir", "gljive", "panceta", "luk", "češnjak"],
    image_url:
      "https://imageproxy.wolt.com/assets/6914813e540b72ec547cfb19",
    cijene: { mala: 9.4, srednja: 12.7, jumbo: 22.2 },
  },
  {
    id: 19,
    naziv: "Pepperone",
    opis: "Ljuta pizza s kulenom i feferonima",
    sastojci: ["rajčica", "sir", "feferoni ljuti", "kulen"],
    image_url:
      "https://imageproxy.wolt.com/assets/6914836c677b2ab06a1d0a4a",
    cijene: { mala: 9.5, srednja: 12.8, jumbo: 22.2 },
  },
  {
    id: 20,
    naziv: "Slavonska",
    opis: "Pikantna pizza s kulenom, pancetom i ljutim feferonima",
    sastojci: [
      "rajčica",
      "sir",
      "kulen",
      "panceta",
      "feferoni ljuti",
      "paprika",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/69148393677b2ab06a1d0a4b",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
  },
  {
    id: 21,
    naziv: "Kebab Pizza",
    opis: "Pizza s junetinom, svježim povrćem i jogurt dressingom",
    sastojci: [
      "rajčica",
      "sir",
      "junetina",
      "zelena salata",
      "jogurt dressing",
      "luk",
      "cherry rajčica",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/691483b0540b72ec547cfb28",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
  },
  {
    id: 22,
    naziv: "Kukuriku",
    opis: "Pizza s piletinom, povrćem i jogurt dressingom",
    sastojci: [
      "rajčica",
      "sir",
      "piletina",
      "cherry rajčica",
      "krastavci",
      "jogurt dressing",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/691483cc540b72ec547cfb29",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
  },
  {
    id: 23,
    naziv: "Caprese",
    opis: "Pizza s mozzarellom, cherry rajčicama i bosiljkom",
    sastojci: ["rajčica", "mozzarella", "cherry rajčica", "bosiljak"],
    image_url:
      "https://imageproxy.wolt.com/assets/691483f8d63f42c8e14642d1",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
  },
  {
    id: 24,
    naziv: "Hawai",
    opis: "Pizza sa šunkom i ananasom",
    sastojci: ["rajčica", "sir", "šunka", "ananas"],
    image_url:
      "https://imageproxy.wolt.com/assets/6914840f8f42c080e9ef8c27",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
  },
  {
    id: 25,
    naziv: "Tivoli",
    opis: "Pizza kuće s ombolom, kobasicama, gljivama i kukuruzom",
    sastojci: [
      "rajčica",
      "sir",
      "gljive",
      "ombolo",
      "češnjak",
      "kukuruz",
      "kobasice",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/691484288f42c080e9ef8c29",
    cijene: { mala: 11.5, srednja: 11.5, jumbo: 24.7 },
  },
  {
    id: 26,
    naziv: "Bufalina",
    opis: "Pizza s mozzarellom di bufala i svježim bosiljkom",
    sastojci: ["rajčica", "mozzarella di bufala", "bosiljak"],
    image_url:
      "https://imageproxy.wolt.com/assets/6914843c677b2ab06a1d0a4e",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 23.7 },
  },
  {
    id: 27,
    naziv: "Mexicana",
    opis: "Pikantna pizza s mljevenom junetinom, grahom i chilijem",
    sastojci: [
      "rajčica",
      "sir",
      "mljeveno juneće meso",
      "luk",
      "kukuruz",
      "paprika",
      "grah",
      "chili",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/6914844c677b2ab06a1d0a50",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 23.7 },
  },
  {
    id: 28,
    naziv: "Bijela a la Chef",
    opis: "Bijela pizza s piletinom, mozzarellom di bufala, porilukom i Grana Padanom",
    sastojci: [
      "vrhnje",
      "mozzarella di bufala",
      "piletina",
      "poriluk",
      "grana padano",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/69148467bc955246290cb891",
    cijene: { mala: 10.9, srednja: 14.2, jumbo: 23.7 },
  },
  {
    id: 29,
    naziv: "Losos Pizza",
    opis: "Pizza s lososom, skutom, mozzarellom di bufala i kaparima",
    sastojci: [
      "rajčica",
      "skuta",
      "mozzarella di bufala",
      "luk",
      "losos",
      "kapari",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/69148481bc955246290cb892",
    cijene: { mala: 11.5, srednja: 14.7, jumbo: 25.7 },
  },
  {
    id: 30,
    naziv: "Pizzburger",
    opis: "Pizza s 240 g mljevene junetine, sirom i svježim povrćem",
    sastojci: [
      "rajčica",
      "sir",
      "mljeveno juneće meso 240 g",
      "zelena salata",
      "cherry rajčica",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/69148492bc955246290cb893",
    cijene: { srednja: 15.9 },
  },
  {
    id: 31,
    naziv: "Chicken Burger Pizza",
    opis: "Pizza s piletinom, sirom, zelenom salatom i cherry rajčicama",
    sastojci: ["rajčica", "sir", "piletina", "cherry rajčica", "zelena salata"],
    image_url:
      "https://imageproxy.wolt.com/assets/691484a4bc955246290cb894",
    cijene: { srednja: 15.9 },
  },
  {
    id: 32,
    naziv: "Pistacchio Mortadella",
    opis: "Pizza s mortadelom, pistacijama, mozzarellom i pestom genovese",
    sastojci: [
      "pesto genovese",
      "mozzarella",
      "mozzarella di bufala",
      "mortadella",
      "pistacchio",
      "masline",
      "bosiljak",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/691484b7540b72ec547cfb2e",
    cijene: { mala: 11.5, srednja: 14.7, jumbo: 24.7 },
  },
  {
    id: 33,
    naziv: "Pizza Burrata",
    opis: "Pizza s burratom, pršutom, rukolom i maslinama",
    sastojci: [
      "rajčica",
      "mozzarella",
      "burrata",
      "rukola",
      "pršut",
      "masline",
    ],
    image_url:
      "https://imageproxy.wolt.com/assets/691484c78f42c080e9ef8c2d",
    cijene: { mala: 12.2, srednja: 15.7 },
  },
  {
    id: 34,
    naziv: "Nutella",
    opis: "Slatka pizza s Nutellom i lješnjacima",
    sastojci: ["nutella", "lješnjaci"],
    image_url:
      "https://imageproxy.wolt.com/assets/691484d78f42c080e9ef8c2e",
    cijene: { mala: 8.4, srednja: 10.9 },
  },
];

export default pizze;
