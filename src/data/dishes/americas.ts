/**
 * Americas dishes
 * 35 countries across North, Central, and South America and the Caribbean
 * 140 dishes total (4 dishes per country)
 */

export const americasDishes = [
  // United States (4 dishes)
  {
    id: "us-hamburger",
    title: "Hamburger",
    cuisine: "American",
    countryIso: "US",
    summary:
      "Ground beef patty grilled and served in a bun with lettuce, tomato, cheese, and condiments.",
    history:
      "Popularised at the 1904 St. Louis World's Fair, became symbol of American fast food culture.",
    recipeUrl: "https://www.nationaldishes.org/united-states/hamburger/",
    sources: [
      "https://www.nationaldishes.org/united-states/hamburger/",
      "https://en.wikipedia.org/wiki/Hamburger"
    ],
    signals: ["main"]
  },
  {
    id: "us-hot-dog",
    title: "Hot Dog",
    cuisine: "American",
    countryIso: "US",
    summary:
      "Grilled frankfurter sausage in a soft bun with mustard, ketchup, onions, and relish.",
    history:
      "German immigrants brought frankfurters to America; became baseball stadium staple in early 1900s.",
    recipeUrl: "https://www.nationaldishes.org/united-states/hot-dog/",
    sources: [
      "https://www.nationaldishes.org/united-states/hot-dog/",
      "https://en.wikipedia.org/wiki/Hot_dog"
    ],
    signals: ["main"]
  },
  {
    id: "us-apple-pie",
    title: "Apple Pie",
    cuisine: "American",
    countryIso: "US",
    summary:
      "Double-crust pie filled with spiced apples, cinnamon, and sugar, served warm with ice cream.",
    history:
      "Symbol of American culture since the 1920s; phrase 'as American as apple pie' emerged during WWII.",
    recipeUrl: "https://www.nationaldishes.org/united-states/apple-pie/",
    sources: [
      "https://www.nationaldishes.org/united-states/apple-pie/",
      "https://en.wikipedia.org/wiki/Apple_pie"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "us-bbq-ribs",
    title: "BBQ Ribs",
    cuisine: "American",
    countryIso: "US",
    summary:
      "Slow-smoked pork ribs glazed with tangy barbecue sauce, tender and fall-off-the-bone.",
    history:
      "Southern tradition with regional styles from Memphis to Kansas City, rooted in African-American cuisine.",
    recipeUrl: "https://www.nationaldishes.org/united-states/bbq-ribs/",
    sources: [
      "https://www.nationaldishes.org/united-states/bbq-ribs/",
      "https://en.wikipedia.org/wiki/Barbecue_in_the_United_States"
    ],
    signals: ["main"]
  },
  // Canada (4 dishes)
  {
    id: "ca-poutine",
    title: "Poutine",
    cuisine: "Canadian",
    countryIso: "CA",
    summary:
      "French fries topped with cheese curds and smothered in hot brown gravy.",
    history:
      "Originated in rural Quebec in the 1950s, now Canada's unofficial national dish.",
    recipeUrl: "https://www.nationaldishes.org/canada/poutine/",
    sources: [
      "https://www.nationaldishes.org/canada/poutine/",
      "https://en.wikipedia.org/wiki/Poutine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ca-tourtiere",
    title: "Tourtière",
    cuisine: "Canadian",
    countryIso: "CA",
    summary:
      "Spiced meat pie with pork, beef, and veal, traditional Christmas Eve dish in Quebec.",
    history:
      "French-Canadian holiday tradition dating back to the 1600s, each family has its own recipe.",
    recipeUrl: "https://www.nationaldishes.org/canada/tourtiere/",
    sources: [
      "https://www.nationaldishes.org/canada/tourtiere/",
      "https://en.wikipedia.org/wiki/Tourti%C3%A8re"
    ],
    signals: ["main"]
  },
  {
    id: "ca-butter-tart",
    title: "Butter Tart",
    cuisine: "Canadian",
    countryIso: "CA",
    summary:
      "Sweet pastry tart filled with butter, sugar, syrup, and egg, with optional raisins or pecans.",
    history:
      "Ontario classic since the early 1900s, considered quintessentially Canadian dessert.",
    recipeUrl: "https://www.nationaldishes.org/canada/butter-tart/",
    sources: [
      "https://www.nationaldishes.org/canada/butter-tart/",
      "https://en.wikipedia.org/wiki/Butter_tart"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "ca-nanaimo-bar",
    title: "Nanaimo Bar",
    cuisine: "Canadian",
    countryIso: "CA",
    summary:
      "No-bake dessert bar with chocolate-coconut base, custard center, and chocolate ganache top.",
    history:
      "Named after Nanaimo, British Columbia; recipe appeared in local cookbooks in the 1950s.",
    recipeUrl: "https://www.nationaldishes.org/canada/nanaimo-bar/",
    sources: [
      "https://www.nationaldishes.org/canada/nanaimo-bar/",
      "https://en.wikipedia.org/wiki/Nanaimo_bar"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Mexico (4 dishes)
  {
    id: "mx-tacos",
    title: "Tacos",
    cuisine: "Mexican",
    countryIso: "MX",
    summary:
      "Corn or flour tortilla filled with meat, fish, or vegetables, topped with salsa and cilantro.",
    history:
      "Ancient dish dating to Aztec times, with countless regional variations across Mexico.",
    recipeUrl: "https://www.nationaldishes.org/mexico/tacos/",
    sources: [
      "https://www.nationaldishes.org/mexico/tacos/",
      "https://en.wikipedia.org/wiki/Taco"
    ],
    signals: ["main"]
  },
  {
    id: "mx-mole",
    title: "Mole Poblano",
    cuisine: "Mexican",
    countryIso: "MX",
    summary:
      "Complex sauce with chocolate, chilies, and spices served over chicken or turkey.",
    history:
      "Originated in Puebla, combining indigenous and Spanish ingredients in elaborate preparation.",
    recipeUrl: "https://www.nationaldishes.org/mexico/mole-poblano/",
    sources: [
      "https://www.nationaldishes.org/mexico/mole-poblano/",
      "https://en.wikipedia.org/wiki/Mole_(sauce)"
    ],
    signals: ["main"]
  },
  {
    id: "mx-guacamole",
    title: "Guacamole",
    cuisine: "Mexican",
    countryIso: "MX",
    summary:
      "Mashed avocado dip with lime, cilantro, onions, and tomatoes, served with tortilla chips.",
    history:
      "Aztec dish called ahuacamolli, prepared since the 1500s; avocado was sacred to Aztecs.",
    recipeUrl: "https://www.nationaldishes.org/mexico/guacamole/",
    sources: [
      "https://www.nationaldishes.org/mexico/guacamole/",
      "https://en.wikipedia.org/wiki/Guacamole"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "mx-churros",
    title: "Churros",
    cuisine: "Mexican",
    countryIso: "MX",
    summary:
      "Fried dough pastry coated in cinnamon sugar, often served with chocolate dipping sauce.",
    history:
      "Spanish origin but beloved in Mexico; street vendors serve fresh churros at all hours.",
    recipeUrl: "https://www.nationaldishes.org/mexico/churros/",
    sources: [
      "https://www.nationaldishes.org/mexico/churros/",
      "https://en.wikipedia.org/wiki/Churro"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Guatemala (4 dishes)
  {
    id: "gt-pepian",
    title: "Pepián",
    cuisine: "Guatemalan",
    countryIso: "GT",
    summary:
      "Rich stew with chicken or beef in sauce of roasted seeds, tomatoes, and spices.",
    history:
      "Ancient Mayan dish, considered Guatemala's national dish, often served at celebrations.",
    recipeUrl: "https://www.nationaldishes.org/guatemala/pepian/",
    sources: [
      "https://www.nationaldishes.org/guatemala/pepian/",
      "https://en.wikipedia.org/wiki/Pepian"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "gt-tamales",
    title: "Tamales Guatemaltecos",
    cuisine: "Guatemalan",
    countryIso: "GT",
    summary:
      "Corn dough filled with meat and vegetables, wrapped in banana leaves and steamed.",
    history:
      "Pre-Columbian origin, traditional for Christmas and special occasions in Guatemala.",
    recipeUrl: "https://www.nationaldishes.org/guatemala/tamales/",
    sources: [
      "https://www.nationaldishes.org/guatemala/tamales/",
      "https://en.wikipedia.org/wiki/Tamale"
    ],
    signals: ["main"]
  },
  {
    id: "gt-kak-ik",
    title: "Kak'ik",
    cuisine: "Guatemalan",
    countryIso: "GT",
    summary:
      "Spicy turkey soup with red chilies, tomatoes, and aromatic spices, Mayan specialty.",
    history:
      "Traditional Q'eqchi' Mayan ceremonial dish from Alta Verapaz region.",
    recipeUrl: "https://www.nationaldishes.org/guatemala/kak-ik/",
    sources: [
      "https://www.nationaldishes.org/guatemala/kak-ik/",
      "https://en.wikipedia.org/wiki/Kak%27ik"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "gt-rellenitos",
    title: "Rellenitos de Plátano",
    cuisine: "Guatemalan",
    countryIso: "GT",
    summary:
      "Mashed plantain stuffed with sweetened black beans, fried and dusted with sugar.",
    history:
      "Popular street food and dessert combining sweet and savory flavors.",
    recipeUrl: "https://www.nationaldishes.org/guatemala/rellenitos/",
    sources: [
      "https://www.nationaldishes.org/guatemala/rellenitos/",
      "https://en.wikipedia.org/wiki/Rellenitos_de_pl%C3%A1tano"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Belize (4 dishes)
  {
    id: "bz-rice-and-beans",
    title: "Rice and Beans",
    cuisine: "Belizean",
    countryIso: "BZ",
    summary:
      "Red beans and rice cooked in coconut milk, served with stewed chicken and potato salad.",
    history:
      "Belize's national dish, reflecting Creole heritage and Caribbean influence.",
    recipeUrl: "https://www.nationaldishes.org/belize/rice-and-beans/",
    sources: [
      "https://www.nationaldishes.org/belize/rice-and-beans/",
      "https://en.wikipedia.org/wiki/Rice_and_beans"
    ],
    signals: ["main"]
  },
  {
    id: "bz-hudut",
    title: "Hudut",
    cuisine: "Belizean",
    countryIso: "BZ",
    summary:
      "Mashed plantain served with fish cooked in coconut broth, Garifuna specialty.",
    history:
      "Traditional Garifuna dish from coastal communities, symbol of cultural heritage.",
    recipeUrl: "https://www.nationaldishes.org/belize/hudut/",
    sources: [
      "https://www.nationaldishes.org/belize/hudut/",
      "https://en.wikipedia.org/wiki/Hudut"
    ],
    signals: ["main"]
  },
  {
    id: "bz-fry-jacks",
    title: "Fry Jacks",
    cuisine: "Belizean",
    countryIso: "BZ",
    summary:
      "Fried dough triangles served for breakfast with beans, eggs, or honey.",
    history:
      "Traditional Belizean breakfast staple, similar to Native American fry bread.",
    recipeUrl: "https://www.nationaldishes.org/belize/fry-jacks/",
    sources: [
      "https://www.nationaldishes.org/belize/fry-jacks/"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "bz-rum-cake",
    title: "Belizean Rum Cake",
    cuisine: "Belizean",
    countryIso: "BZ",
    summary:
      "Dense fruit cake soaked in local rum, traditional for Christmas celebrations.",
    history:
      "British Caribbean tradition adapted with Belizean rum, holiday favorite.",
    recipeUrl: "https://www.nationaldishes.org/belize/rum-cake/",
    sources: [
      "https://en.wikipedia.org/wiki/Rum_cake"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Honduras (4 dishes)
  {
    id: "hn-baleada",
    title: "Baleada",
    cuisine: "Honduran",
    countryIso: "HN",
    summary:
      "Flour tortilla filled with refried beans, cheese, and sour cream, sometimes with eggs or meat.",
    history:
      "Honduran street food staple since the early 1900s, popular for breakfast and snacks.",
    recipeUrl: "https://www.nationaldishes.org/honduras/baleada/",
    sources: [
      "https://www.nationaldishes.org/honduras/baleada/",
      "https://en.wikipedia.org/wiki/Baleada"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "hn-sopa-de-caracol",
    title: "Sopa de Caracol",
    cuisine: "Honduran",
    countryIso: "HN",
    summary:
      "Conch soup with coconut milk, yuca, plantain, and spices, coastal specialty.",
    history:
      "Garifuna dish from Caribbean coast, made famous by Banda Blanca's 1991 song.",
    recipeUrl: "https://www.nationaldishes.org/honduras/sopa-de-caracol/",
    sources: [
      "https://www.nationaldishes.org/honduras/sopa-de-caracol/",
      "https://en.wikipedia.org/wiki/Sopa_de_caracol"
    ],
    signals: ["main"]
  },
  {
    id: "hn-tajadas",
    title: "Tajadas",
    cuisine: "Honduran",
    countryIso: "HN",
    summary:
      "Fried plantain chips served with ground beef, cabbage slaw, and cheese.",
    history:
      "Popular street food and snack throughout Honduras, crispy and satisfying.",
    recipeUrl: "https://www.nationaldishes.org/honduras/tajadas/",
    sources: [
      "https://www.nationaldishes.org/honduras/tajadas/"
    ],
    signals: ["snack"]
  },
  {
    id: "hn-rosquillas",
    title: "Rosquillas",
    cuisine: "Honduran",
    countryIso: "HN",
    summary:
      "Crunchy corn flour cookies flavored with cheese and butter, ring-shaped.",
    history:
      "Traditional snack from the countryside, often enjoyed with coffee.",
    recipeUrl: "https://www.nationaldishes.org/honduras/rosquillas/",
    sources: [
      "https://www.nationaldishes.org/honduras/rosquillas/"
    ],
    signals: ["snack", "vegetarian"]
  },
  // El Salvador (4 dishes)
  {
    id: "sv-pupusas",
    title: "Pupusas",
    cuisine: "Salvadoran",
    countryIso: "SV",
    summary:
      "Thick corn tortilla stuffed with cheese, beans, or pork, served with curtido and salsa.",
    history:
      "El Salvador's national dish, dating back to indigenous Pipil tribes over 2000 years ago.",
    recipeUrl: "https://www.nationaldishes.org/el-salvador/pupusas/",
    sources: [
      "https://www.nationaldishes.org/el-salvador/pupusas/",
      "https://en.wikipedia.org/wiki/Pupusa"
    ],
    signals: ["main"]
  },
  {
    id: "sv-yuca-frita",
    title: "Yuca Frita",
    cuisine: "Salvadoran",
    countryIso: "SV",
    summary:
      "Fried cassava served with crispy fried pork and pickled cabbage slaw (curtido).",
    history:
      "Popular street food combining indigenous cassava with Spanish culinary traditions.",
    recipeUrl: "https://www.nationaldishes.org/el-salvador/yuca-frita/",
    sources: [
      "https://www.nationaldishes.org/el-salvador/yuca-frita/"
    ],
    signals: ["main"]
  },
  {
    id: "sv-panes-con-pavo",
    title: "Panes con Pavo",
    cuisine: "Salvadoran",
    countryIso: "SV",
    summary:
      "Turkey sandwich with lettuce, tomato, cucumber, and watercress on French bread.",
    history:
      "Traditional for special occasions and holidays, especially popular at Christmas.",
    recipeUrl: "https://www.nationaldishes.org/el-salvador/panes-con-pavo/",
    sources: [
      "https://www.nationaldishes.org/el-salvador/panes-con-pavo/"
    ],
    signals: ["main"]
  },
  {
    id: "sv-quesadilla",
    title: "Quesadilla Salvadoreña",
    cuisine: "Salvadoran",
    countryIso: "SV",
    summary:
      "Sweet pound cake made with cheese, eggs, and rice flour, not to be confused with Mexican quesadilla.",
    history:
      "Traditional dessert bread served at breakfast or with coffee, unique to El Salvador.",
    recipeUrl: "https://www.nationaldishes.org/el-salvador/quesadilla/",
    sources: [
      "https://www.nationaldishes.org/el-salvador/quesadilla/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Nicaragua (4 dishes)
  {
    id: "ni-gallo-pinto",
    title: "Gallo Pinto",
    cuisine: "Nicaraguan",
    countryIso: "NI",
    summary:
      "Rice and beans cooked together, traditional breakfast served with eggs, cheese, and tortillas.",
    history:
      "National dish shared with Costa Rica, name means 'spotted rooster' referring to appearance.",
    recipeUrl: "https://www.nationaldishes.org/nicaragua/gallo-pinto/",
    sources: [
      "https://www.nationaldishes.org/nicaragua/gallo-pinto/",
      "https://en.wikipedia.org/wiki/Gallo_pinto"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ni-nacatamal",
    title: "Nacatamal",
    cuisine: "Nicaraguan",
    countryIso: "NI",
    summary:
      "Large tamale with pork, rice, potato, and vegetables wrapped in plantain leaves.",
    history:
      "Sunday breakfast tradition, larger and more elaborate than typical Central American tamales.",
    recipeUrl: "https://www.nationaldishes.org/nicaragua/nacatamal/",
    sources: [
      "https://www.nationaldishes.org/nicaragua/nacatamal/",
      "https://en.wikipedia.org/wiki/Nacatamal"
    ],
    signals: ["main"]
  },
  {
    id: "ni-vigoron",
    title: "Vigórón",
    cuisine: "Nicaraguan",
    countryIso: "NI",
    summary:
      "Yuca with chicharrón (pork rinds) and cabbage slaw, served on plantain leaf.",
    history:
      "Created in Granada in 1914, named after a popular patent medicine of the era.",
    recipeUrl: "https://www.nationaldishes.org/nicaragua/vigoron/",
    sources: [
      "https://www.nationaldishes.org/nicaragua/vigoron/",
      "https://en.wikipedia.org/wiki/Vig%C3%B3ron"
    ],
    signals: ["main"]
  },
  {
    id: "ni-tres-leches",
    title: "Tres Leches Cake",
    cuisine: "Nicaraguan",
    countryIso: "NI",
    summary:
      "Sponge cake soaked in three types of milk: evaporated, condensed, and heavy cream.",
    history:
      "Popular throughout Latin America, particularly beloved in Nicaragua for celebrations.",
    recipeUrl: "https://www.nationaldishes.org/nicaragua/tres-leches/",
    sources: [
      "https://www.nationaldishes.org/nicaragua/tres-leches/",
      "https://en.wikipedia.org/wiki/Tres_leches_cake"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Costa Rica (4 dishes)
  {
    id: "cr-casado",
    title: "Casado",
    cuisine: "Costa Rican",
    countryIso: "CR",
    summary:
      "Traditional lunch plate with rice, beans, plantain, salad, and choice of meat or fish.",
    history:
      "Name means 'married man,' referring to home-cooked meals wives prepared for husbands.",
    recipeUrl: "https://www.nationaldishes.org/costa-rica/casado/",
    sources: [
      "https://www.nationaldishes.org/costa-rica/casado/",
      "https://en.wikipedia.org/wiki/Casado"
    ],
    signals: ["main"]
  },
  {
    id: "cr-ceviche",
    title: "Ceviche Tico",
    cuisine: "Costa Rican",
    countryIso: "CR",
    summary:
      "Fresh fish marinated in lime juice with cilantro, onions, and peppers, served with crackers.",
    history:
      "Coastal specialty using Pacific or Caribbean fish, lighter than Peruvian versions.",
    recipeUrl: "https://www.nationaldishes.org/costa-rica/ceviche/",
    sources: [
      "https://www.nationaldishes.org/costa-rica/ceviche/",
      "https://en.wikipedia.org/wiki/Ceviche"
    ],
    signals: ["appetizer"]
  },
  {
    id: "cr-chifrijo",
    title: "Chifrijo",
    cuisine: "Costa Rican",
    countryIso: "CR",
    summary:
      "Layered dish of rice, beans, chicharrón, pico de gallo, and avocado.",
    history:
      "Invented in the 1990s in San José, now popular bar food throughout Costa Rica.",
    recipeUrl: "https://www.nationaldishes.org/costa-rica/chifrijo/",
    sources: [
      "https://www.nationaldishes.org/costa-rica/chifrijo/"
    ],
    signals: ["main"]
  },
  {
    id: "cr-arroz-con-leche",
    title: "Arroz con Leche",
    cuisine: "Costa Rican",
    countryIso: "CR",
    summary:
      "Creamy rice pudding with cinnamon, vanilla, and raisins, served warm or cold.",
    history:
      "Spanish colonial dessert adapted throughout Latin America, Costa Rican version is especially creamy.",
    recipeUrl: "https://www.nationaldishes.org/costa-rica/arroz-con-leche/",
    sources: [
      "https://www.nationaldishes.org/costa-rica/arroz-con-leche/",
      "https://en.wikipedia.org/wiki/Rice_pudding"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Panama (4 dishes)
  {
    id: "pa-sancocho",
    title: "Sancocho",
    cuisine: "Panamanian",
    countryIso: "PA",
    summary:
      "Hearty chicken soup with yuca, plantain, corn, and culantro, Panama's national dish.",
    history:
      "Spanish colonial origin, traditionally served at celebrations and believed to cure hangovers.",
    recipeUrl: "https://www.nationaldishes.org/panama/sancocho/",
    sources: [
      "https://www.nationaldishes.org/panama/sancocho/",
      "https://en.wikipedia.org/wiki/Sancocho"
    ],
    signals: ["main"]
  },
  {
    id: "pa-ropa-vieja",
    title: "Ropa Vieja",
    cuisine: "Panamanian",
    countryIso: "PA",
    summary:
      "Shredded beef in tomato sauce with peppers and onions, name means 'old clothes.'",
    history:
      "Spanish dish adopted in Panama and Cuba, beef is shredded to resemble tattered fabric.",
    recipeUrl: "https://www.nationaldishes.org/panama/ropa-vieja/",
    sources: [
      "https://www.nationaldishes.org/panama/ropa-vieja/",
      "https://en.wikipedia.org/wiki/Ropa_vieja"
    ],
    signals: ["main"]
  },
  {
    id: "pa-empanadas",
    title: "Empanadas Panameñas",
    cuisine: "Panamanian",
    countryIso: "PA",
    summary:
      "Fried pastries filled with ground beef, chicken, or cheese, popular street food.",
    history:
      "Spanish empanada tradition with Panamanian twist, enjoyed throughout the day.",
    recipeUrl: "https://www.nationaldishes.org/panama/empanadas/",
    sources: [
      "https://www.nationaldishes.org/panama/empanadas/",
      "https://en.wikipedia.org/wiki/Empanada"
    ],
    signals: ["snack"]
  },
  {
    id: "pa-raspao",
    title: "Raspao",
    cuisine: "Panamanian",
    countryIso: "PA",
    summary:
      "Shaved ice dessert topped with fruit syrups and condensed milk.",
    history:
      "Popular street vendor treat to beat Panama's tropical heat, similar to snow cone.",
    recipeUrl: "https://www.nationaldishes.org/panama/raspao/",
    sources: [
      "https://www.nationaldishes.org/panama/raspao/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Cuba (4 dishes)
  {
    id: "cu-ropa-vieja",
    title: "Ropa Vieja",
    cuisine: "Cuban",
    countryIso: "CU",
    summary:
      "Shredded beef braised in tomato sauce with bell peppers and onions over rice.",
    history:
      "Cuba's national dish with Spanish roots, popular since the 19th century.",
    recipeUrl: "https://www.nationaldishes.org/cuba/ropa-vieja/",
    sources: [
      "https://www.nationaldishes.org/cuba/ropa-vieja/",
      "https://en.wikipedia.org/wiki/Ropa_vieja"
    ],
    signals: ["main"]
  },
  {
    id: "cu-moros-y-cristianos",
    title: "Moros y Cristianos",
    cuisine: "Cuban",
    countryIso: "CU",
    summary:
      "Black beans and rice cooked together, name references Moorish and Christian conflict.",
    history:
      "Staple of Cuban cuisine reflecting Spanish colonial history and African influence.",
    recipeUrl: "https://www.nationaldishes.org/cuba/moros-y-cristianos/",
    sources: [
      "https://www.nationaldishes.org/cuba/moros-y-cristianos/",
      "https://en.wikipedia.org/wiki/Moros_y_Cristianos_(food)"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "cu-cuban-sandwich",
    title: "Cuban Sandwich",
    cuisine: "Cuban",
    countryIso: "CU",
    summary:
      "Pressed sandwich with roast pork, ham, Swiss cheese, pickles, and mustard on Cuban bread.",
    history:
      "Created by Cuban immigrants in Florida, became iconic in Tampa and Miami.",
    recipeUrl: "https://www.nationaldishes.org/cuba/cuban-sandwich/",
    sources: [
      "https://www.nationaldishes.org/cuba/cuban-sandwich/",
      "https://en.wikipedia.org/wiki/Cuban_sandwich"
    ],
    signals: ["main"]
  },
  {
    id: "cu-flan",
    title: "Flan Cubano",
    cuisine: "Cuban",
    countryIso: "CU",
    summary:
      "Creamy caramel custard dessert, richer and sweeter than Spanish versions.",
    history:
      "Spanish colonial dessert perfected in Cuba with condensed milk and extra eggs.",
    recipeUrl: "https://www.nationaldishes.org/cuba/flan/",
    sources: [
      "https://www.nationaldishes.org/cuba/flan/",
      "https://en.wikipedia.org/wiki/Crème_caramel"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Jamaica (4 dishes)
  {
    id: "jm-jerk-chicken",
    title: "Jerk Chicken",
    cuisine: "Jamaican",
    countryIso: "JM",
    summary:
      "Chicken marinated in fiery jerk spice blend with scotch bonnet peppers, grilled over pimento wood.",
    history:
      "Originated with Maroons in the 1600s, combining African and indigenous Taino cooking methods.",
    recipeUrl: "https://www.nationaldishes.org/jamaica/jerk-chicken/",
    sources: [
      "https://www.nationaldishes.org/jamaica/jerk-chicken/",
      "https://en.wikipedia.org/wiki/Jerk_(cooking)"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "jm-ackee-and-saltfish",
    title: "Ackee and Saltfish",
    cuisine: "Jamaican",
    countryIso: "JM",
    summary:
      "Sautéed salted cod with ackee fruit, onions, tomatoes, and scotch bonnet peppers.",
    history:
      "Jamaica's national dish, ackee was brought from West Africa in the 18th century.",
    recipeUrl: "https://www.nationaldishes.org/jamaica/ackee-and-saltfish/",
    sources: [
      "https://www.nationaldishes.org/jamaica/ackee-and-saltfish/",
      "https://en.wikipedia.org/wiki/Ackee_and_saltfish"
    ],
    signals: ["main"]
  },
  {
    id: "jm-patty",
    title: "Jamaican Patty",
    cuisine: "Jamaican",
    countryIso: "JM",
    summary:
      "Flaky pastry filled with spiced ground beef, chicken, or vegetables, bright yellow crust.",
    history:
      "Adapted from Cornish pasty by British colonists, turmeric gives distinctive golden color.",
    recipeUrl: "https://www.nationaldishes.org/jamaica/patty/",
    sources: [
      "https://www.nationaldishes.org/jamaica/patty/",
      "https://en.wikipedia.org/wiki/Jamaican_patty"
    ],
    signals: ["snack", "spicy"]
  },
  {
    id: "jm-rum-cake",
    title: "Jamaican Rum Cake",
    cuisine: "Jamaican",
    countryIso: "JM",
    summary:
      "Dense fruit cake soaked in dark rum with dried fruits, popular at Christmas.",
    history:
      "British Christmas pudding tradition adapted with Jamaican rum and tropical fruits.",
    recipeUrl: "https://www.nationaldishes.org/jamaica/rum-cake/",
    sources: [
      "https://www.nationaldishes.org/jamaica/rum-cake/",
      "https://en.wikipedia.org/wiki/Rum_cake"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Haiti (4 dishes)
  {
    id: "ht-griot",
    title: "Griot",
    cuisine: "Haitian",
    countryIso: "HT",
    summary:
      "Fried pork chunks marinated in citrus and spices, crispy outside and tender inside.",
    history:
      "Haiti's national dish, served at celebrations with rice, beans, and pikliz (spicy slaw).",
    recipeUrl: "https://www.nationaldishes.org/haiti/griot/",
    sources: [
      "https://www.nationaldishes.org/haiti/griot/",
      "https://en.wikipedia.org/wiki/Griot_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "ht-diri-ak-djon-djon",
    title: "Diri ak Djon Djon",
    cuisine: "Haitian",
    countryIso: "HT",
    summary:
      "Rice cooked with black mushrooms, turning it distinctive dark color with earthy flavor.",
    history:
      "Special occasion dish using unique Haitian black mushrooms found only in northern Haiti.",
    recipeUrl: "https://www.nationaldishes.org/haiti/diri-ak-djon-djon/",
    sources: [
      "https://www.nationaldishes.org/haiti/diri-ak-djon-djon/",
      "https://en.wikipedia.org/wiki/Diri_ak_djon_djon"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ht-pate-kode",
    title: "Pâté Kòde",
    cuisine: "Haitian",
    countryIso: "HT",
    summary:
      "Fried pastry pockets filled with spiced beef, chicken, or salted cod.",
    history:
      "Popular street food adapted from French pâté, sold by vendors throughout Haiti.",
    recipeUrl: "https://www.nationaldishes.org/haiti/pate-kode/",
    sources: [
      "https://www.nationaldishes.org/haiti/pate-kode/"
    ],
    signals: ["snack"]
  },
  {
    id: "ht-douce-macoss",
    title: "Douce Macoss",
    cuisine: "Haitian",
    countryIso: "HT",
    summary:
      "Sweet coconut candy fudge made with condensed milk, brown sugar, and spices.",
    history:
      "Traditional Haitian confection, often sold at markets and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/haiti/douce-macoss/",
    sources: [
      "https://www.nationaldishes.org/haiti/douce-macoss/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Dominican Republic (4 dishes)
  {
    id: "do-la-bandera",
    title: "La Bandera Dominicana",
    cuisine: "Dominican",
    countryIso: "DO",
    summary:
      "Rice, red beans, and stewed meat with salad, representing the national flag colors.",
    history:
      "Dominican national dish, everyday lunch representing the country's flag.",
    recipeUrl: "https://www.nationaldishes.org/dominican-republic/la-bandera/",
    sources: [
      "https://www.nationaldishes.org/dominican-republic/la-bandera/",
      "https://en.wikipedia.org/wiki/La_bandera_dominicana"
    ],
    signals: ["main"]
  },
  {
    id: "do-mangu",
    title: "Mangú",
    cuisine: "Dominican",
    countryIso: "DO",
    summary:
      "Mashed plantains with butter and milk, topped with sautéed onions, served for breakfast.",
    history:
      "Traditional breakfast staple, often served with fried eggs, cheese, and salami.",
    recipeUrl: "https://www.nationaldishes.org/dominican-republic/mangu/",
    sources: [
      "https://www.nationaldishes.org/dominican-republic/mangu/",
      "https://en.wikipedia.org/wiki/Mang%C3%BA"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "do-mofongo",
    title: "Mofongo",
    cuisine: "Dominican",
    countryIso: "DO",
    summary:
      "Fried plantains mashed with garlic, pork cracklings, and olive oil in a mortar.",
    history:
      "African-influenced dish popular in Dominican Republic and Puerto Rico.",
    recipeUrl: "https://www.nationaldishes.org/dominican-republic/mofongo/",
    sources: [
      "https://www.nationaldishes.org/dominican-republic/mofongo/",
      "https://en.wikipedia.org/wiki/Mofongo"
    ],
    signals: ["main"]
  },
  {
    id: "do-tres-leches",
    title: "Bizcocho Dominicano",
    cuisine: "Dominican",
    countryIso: "DO",
    summary:
      "Moist vanilla cake soaked in three milks with pineapple filling and meringue frosting.",
    history:
      "Dominican celebration cake, essential for birthdays and special occasions.",
    recipeUrl: "https://www.nationaldishes.org/dominican-republic/bizcocho/",
    sources: [
      "https://www.nationaldishes.org/dominican-republic/bizcocho/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Puerto Rico (4 dishes)
  {
    id: "pr-mofongo",
    title: "Mofongo",
    cuisine: "Puerto Rican",
    countryIso: "PR",
    summary:
      "Mashed fried plantains with garlic and pork cracklings, often filled with seafood or meat.",
    history:
      "African-rooted dish brought by enslaved people, now Puerto Rico's unofficial national dish.",
    recipeUrl: "https://www.nationaldishes.org/puerto-rico/mofongo/",
    sources: [
      "https://www.nationaldishes.org/puerto-rico/mofongo/",
      "https://en.wikipedia.org/wiki/Mofongo"
    ],
    signals: ["main"]
  },
  {
    id: "pr-arroz-con-gandules",
    title: "Arroz con Gandules",
    cuisine: "Puerto Rican",
    countryIso: "PR",
    summary:
      "Rice with pigeon peas, pork, and sofrito, essential Christmas dish.",
    history:
      "Considered Puerto Rico's national dish, served at every major celebration.",
    recipeUrl: "https://www.nationaldishes.org/puerto-rico/arroz-con-gandules/",
    sources: [
      "https://www.nationaldishes.org/puerto-rico/arroz-con-gandules/",
      "https://en.wikipedia.org/wiki/Arroz_con_gandules"
    ],
    signals: ["main"]
  },
  {
    id: "pr-alcapurrias",
    title: "Alcapurrias",
    cuisine: "Puerto Rican",
    countryIso: "PR",
    summary:
      "Fried fritters made from yautía and green banana dough, filled with meat or crab.",
    history:
      "Popular street food and beach snack, crispy outside with savory filling.",
    recipeUrl: "https://www.nationaldishes.org/puerto-rico/alcapurrias/",
    sources: [
      "https://www.nationaldishes.org/puerto-rico/alcapurrias/",
      "https://en.wikipedia.org/wiki/Alcapurria"
    ],
    signals: ["snack"]
  },
  {
    id: "pr-tembleque",
    title: "Tembleque",
    cuisine: "Puerto Rican",
    countryIso: "PR",
    summary:
      "Coconut pudding thickened with cornstarch, topped with cinnamon, served chilled.",
    history:
      "Traditional Christmas dessert, name means 'wiggly' referring to its jiggly texture.",
    recipeUrl: "https://www.nationaldishes.org/puerto-rico/tembleque/",
    sources: [
      "https://www.nationaldishes.org/puerto-rico/tembleque/",
      "https://en.wikipedia.org/wiki/Tembleque"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Trinidad and Tobago (4 dishes)
  {
    id: "tt-doubles",
    title: "Doubles",
    cuisine: "Trinidadian",
    countryIso: "TT",
    summary:
      "Curried chickpeas sandwiched between two fried flatbreads with chutneys and pepper sauce.",
    history:
      "Created by Indian immigrants in the 1930s, now Trinidad's most popular street food.",
    recipeUrl: "https://www.nationaldishes.org/trinidad-and-tobago/doubles/",
    sources: [
      "https://www.nationaldishes.org/trinidad-and-tobago/doubles/",
      "https://en.wikipedia.org/wiki/Doubles_(food)"
    ],
    signals: ["snack", "vegetarian", "spicy"]
  },
  {
    id: "tt-roti",
    title: "Roti",
    cuisine: "Trinidadian",
    countryIso: "TT",
    summary:
      "Flatbread wrap filled with curried meat or vegetables, Indo-Caribbean specialty.",
    history:
      "Brought by Indian indentured laborers, adapted into unique Trinidadian style.",
    recipeUrl: "https://www.nationaldishes.org/trinidad-and-tobago/roti/",
    sources: [
      "https://www.nationaldishes.org/trinidad-and-tobago/roti/",
      "https://en.wikipedia.org/wiki/Roti"
    ],
    signals: ["main"]
  },
  {
    id: "tt-pelau",
    title: "Pelau",
    cuisine: "Trinidadian",
    countryIso: "TT",
    summary:
      "One-pot dish of rice, pigeon peas, and chicken caramelized with brown sugar.",
    history:
      "Sunday lunch tradition combining African, Indian, and Spanish influences.",
    recipeUrl: "https://www.nationaldishes.org/trinidad-and-tobago/pelau/",
    sources: [
      "https://www.nationaldishes.org/trinidad-and-tobago/pelau/",
      "https://en.wikipedia.org/wiki/Pelau"
    ],
    signals: ["main"]
  },
  {
    id: "tt-coconut-bake",
    title: "Coconut Bake",
    cuisine: "Trinidadian",
    countryIso: "TT",
    summary:
      "Sweet fried bread with coconut, traditionally served with saltfish or shark.",
    history:
      "Breakfast and beach food staple, often part of 'bake and shark' at Maracas Beach.",
    recipeUrl: "https://www.nationaldishes.org/trinidad-and-tobago/coconut-bake/",
    sources: [
      "https://www.nationaldishes.org/trinidad-and-tobago/coconut-bake/"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Bahamas (4 dishes)
  {
    id: "bs-conch-salad",
    title: "Conch Salad",
    cuisine: "Bahamian",
    countryIso: "BS",
    summary:
      "Fresh raw conch with diced vegetables, citrus juice, and hot peppers.",
    history:
      "National dish of the Bahamas, prepared fresh at beachside shacks throughout the islands.",
    recipeUrl: "https://www.nationaldishes.org/bahamas/conch-salad/",
    sources: [
      "https://www.nationaldishes.org/bahamas/conch-salad/",
      "https://en.wikipedia.org/wiki/Conch_salad"
    ],
    signals: ["appetizer", "spicy"]
  },
  {
    id: "bs-conch-fritters",
    title: "Conch Fritters",
    cuisine: "Bahamian",
    countryIso: "BS",
    summary:
      "Deep-fried balls of conch meat mixed with vegetables and spices in crispy batter.",
    history:
      "Popular appetizer and bar snack throughout the Bahamas, often served with spicy dipping sauce.",
    recipeUrl: "https://www.nationaldishes.org/bahamas/conch-fritters/",
    sources: [
      "https://www.nationaldishes.org/bahamas/conch-fritters/",
      "https://en.wikipedia.org/wiki/Conch_fritters"
    ],
    signals: ["appetizer"]
  },
  {
    id: "bs-peas-and-rice",
    title: "Peas and Rice",
    cuisine: "Bahamian",
    countryIso: "BS",
    summary:
      "Pigeon peas cooked with rice, tomato paste, and spices, traditional side dish.",
    history:
      "Staple accompaniment to most Bahamian meals, African-influenced dish.",
    recipeUrl: "https://www.nationaldishes.org/bahamas/peas-and-rice/",
    sources: [
      "https://www.nationaldishes.org/bahamas/peas-and-rice/"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bs-guava-duff",
    title: "Guava Duff",
    cuisine: "Bahamian",
    countryIso: "BS",
    summary:
      "Guava rolled in sweet dough, boiled and served with rum butter sauce.",
    history:
      "British-influenced dessert adapted with tropical guava, traditional Christmas treat.",
    recipeUrl: "https://www.nationaldishes.org/bahamas/guava-duff/",
    sources: [
      "https://www.nationaldishes.org/bahamas/guava-duff/",
      "https://en.wikipedia.org/wiki/Duff_(dessert)"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Barbados (4 dishes)
  {
    id: "bb-cou-cou",
    title: "Cou-Cou and Flying Fish",
    cuisine: "Barbadian",
    countryIso: "BB",
    summary:
      "Cornmeal and okra pudding served with steamed flying fish in tomato sauce.",
    history:
      "National dish of Barbados with West African roots, traditionally served on Fridays.",
    recipeUrl: "https://www.nationaldishes.org/barbados/cou-cou/",
    sources: [
      "https://www.nationaldishes.org/barbados/cou-cou/",
      "https://en.wikipedia.org/wiki/Cou-cou"
    ],
    signals: ["main"]
  },
  {
    id: "bb-fish-cakes",
    title: "Bajan Fish Cakes",
    cuisine: "Barbadian",
    countryIso: "BB",
    summary:
      "Deep-fried codfish fritters with herbs and scotch bonnet pepper, popular snack.",
    history:
      "Street food staple sold by vendors island-wide, often enjoyed with hot pepper sauce.",
    recipeUrl: "https://www.nationaldishes.org/barbados/fish-cakes/",
    sources: [
      "https://www.nationaldishes.org/barbados/fish-cakes/"
    ],
    signals: ["snack", "spicy"]
  },
  {
    id: "bb-macaroni-pie",
    title: "Bajan Macaroni Pie",
    cuisine: "Barbadian",
    countryIso: "BB",
    summary:
      "Baked macaroni and cheese with distinctive yellow color from mustard and ketchup.",
    history:
      "Sunday dinner essential, richer and firmer than American mac and cheese.",
    recipeUrl: "https://www.nationaldishes.org/barbados/macaroni-pie/",
    sources: [
      "https://www.nationaldishes.org/barbados/macaroni-pie/"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bb-coconut-bread",
    title: "Coconut Bread",
    cuisine: "Barbadian",
    countryIso: "BB",
    summary:
      "Sweet bread made with fresh coconut, cherries, and spices, pink color from food coloring.",
    history:
      "Traditional treat enjoyed year-round but especially popular during holidays.",
    recipeUrl: "https://www.nationaldishes.org/barbados/coconut-bread/",
    sources: [
      "https://www.nationaldishes.org/barbados/coconut-bread/"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Grenada (4 dishes)
  {
    id: "gd-oil-down",
    title: "Oil Down",
    cuisine: "Grenadian",
    countryIso: "GD",
    summary:
      "One-pot stew with breadfruit, salted meat, coconut milk, and spices cooked until 'dry.'",
    history:
      "Grenada's national dish, cooked until all liquid is absorbed, often for Sunday gatherings.",
    recipeUrl: "https://www.nationaldishes.org/grenada/oil-down/",
    sources: [
      "https://www.nationaldishes.org/grenada/oil-down/",
      "https://en.wikipedia.org/wiki/Oil_down"
    ],
    signals: ["main"]
  },
  {
    id: "gd-callaloo",
    title: "Callaloo Soup",
    cuisine: "Grenadian",
    countryIso: "GD",
    summary:
      "Thick soup made from dasheen leaves with okra, coconut milk, and crab or salt beef.",
    history:
      "Popular throughout the Caribbean, Grenadian version uses local dasheen leaves.",
    recipeUrl: "https://www.nationaldishes.org/grenada/callaloo/",
    sources: [
      "https://www.nationaldishes.org/grenada/callaloo/",
      "https://en.wikipedia.org/wiki/Callaloo"
    ],
    signals: ["appetizer"]
  },
  {
    id: "gd-pelau",
    title: "Grenadian Pelau",
    cuisine: "Grenadian",
    countryIso: "GD",
    summary:
      "Rice dish with chicken, pigeon peas, and vegetables cooked with coconut milk.",
    history:
      "One-pot meal popular for celebrations, combining multiple cultural influences.",
    recipeUrl: "https://www.nationaldishes.org/grenada/pelau/",
    sources: [
      "https://www.nationaldishes.org/grenada/pelau/"
    ],
    signals: ["main"]
  },
  {
    id: "gd-nutmeg-ice-cream",
    title: "Nutmeg Ice Cream",
    cuisine: "Grenadian",
    countryIso: "GD",
    summary:
      "Vanilla ice cream flavored with freshly grated nutmeg from local spice farms.",
    history:
      "Grenada is the 'Spice Isle' producing one-third of world's nutmeg, reflected in desserts.",
    recipeUrl: "https://www.nationaldishes.org/grenada/nutmeg-ice-cream/",
    sources: [
      "https://www.nationaldishes.org/grenada/nutmeg-ice-cream/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Saint Lucia (4 dishes)
  {
    id: "lc-green-fig-and-saltfish",
    title: "Green Fig and Saltfish",
    cuisine: "Saint Lucian",
    countryIso: "LC",
    summary:
      "Boiled green bananas with flaked salted cod in spiced tomato sauce.",
    history:
      "National dish of Saint Lucia, 'green fig' refers to unripe bananas, not actual figs.",
    recipeUrl: "https://www.nationaldishes.org/saint-lucia/green-fig-and-saltfish/",
    sources: [
      "https://www.nationaldishes.org/saint-lucia/green-fig-and-saltfish/"
    ],
    signals: ["main"]
  },
  {
    id: "lc-callaloo-soup",
    title: "Saint Lucian Callaloo",
    cuisine: "Saint Lucian",
    countryIso: "LC",
    summary:
      "Creamy soup of dasheen leaves, okra, coconut milk, and crab.",
    history:
      "Traditional soup served at Saturday markets and family gatherings.",
    recipeUrl: "https://www.nationaldishes.org/saint-lucia/callaloo/",
    sources: [
      "https://www.nationaldishes.org/saint-lucia/callaloo/"
    ],
    signals: ["appetizer"]
  },
  {
    id: "lc-accra",
    title: "Accra",
    cuisine: "Saint Lucian",
    countryIso: "LC",
    summary:
      "Saltfish fritters seasoned with herbs and scotch bonnet pepper, crispy and flavorful.",
    history:
      "West African-influenced street food, popular appetizer and snack.",
    recipeUrl: "https://www.nationaldishes.org/saint-lucia/accra/",
    sources: [
      "https://www.nationaldishes.org/saint-lucia/accra/"
    ],
    signals: ["snack", "spicy"]
  },
  {
    id: "lc-coconut-tart",
    title: "Coconut Tart",
    cuisine: "Saint Lucian",
    countryIso: "LC",
    summary:
      "Sweet pastry filled with spiced coconut, sugar, and sometimes ginger.",
    history:
      "Traditional dessert sold at local bakeries and markets throughout the island.",
    recipeUrl: "https://www.nationaldishes.org/saint-lucia/coconut-tart/",
    sources: [
      "https://www.nationaldishes.org/saint-lucia/coconut-tart/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Saint Vincent and the Grenadines (4 dishes)
  {
    id: "vc-roasted-breadfruit-and-jackfish",
    title: "Roasted Breadfruit and Jackfish",
    cuisine: "Vincentian",
    countryIso: "VC",
    summary:
      "Roasted breadfruit served with fried jackfish and spicy sauce.",
    history:
      "National dish using breadfruit introduced by Captain Bligh in 1793 from Tahiti.",
    recipeUrl: "https://www.nationaldishes.org/saint-vincent/roasted-breadfruit/",
    sources: [
      "https://www.nationaldishes.org/saint-vincent/roasted-breadfruit/"
    ],
    signals: ["main"]
  },
  {
    id: "vc-callaloo-soup",
    title: "SVG Callaloo Soup",
    cuisine: "Vincentian",
    countryIso: "VC",
    summary:
      "Thick green soup with dasheen leaves, okra, coconut milk, and seasonings.",
    history:
      "Traditional soup popular throughout Saint Vincent and the Grenadines.",
    recipeUrl: "https://www.nationaldishes.org/saint-vincent/callaloo/",
    sources: [
      "https://www.nationaldishes.org/saint-vincent/callaloo/"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "vc-conkie",
    title: "Conkie",
    cuisine: "Vincentian",
    countryIso: "VC",
    summary:
      "Sweet steamed dumpling made with cornmeal, coconut, pumpkin, wrapped in banana leaf.",
    history:
      "Traditional treat for Independence Day celebrations in October.",
    recipeUrl: "https://www.nationaldishes.org/saint-vincent/conkie/",
    sources: [
      "https://www.nationaldishes.org/saint-vincent/conkie/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "vc-arrowroot-porridge",
    title: "Arrowroot Porridge",
    cuisine: "Vincentian",
    countryIso: "VC",
    summary:
      "Smooth porridge made from arrowroot starch with milk, nutmeg, and cinnamon.",
    history:
      "SVG is world's largest arrowroot producer; porridge is traditional breakfast and health food.",
    recipeUrl: "https://www.nationaldishes.org/saint-vincent/arrowroot-porridge/",
    sources: [
      "https://www.nationaldishes.org/saint-vincent/arrowroot-porridge/"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Antigua and Barbuda (4 dishes)
  {
    id: "ag-fungee-and-pepperpot",
    title: "Fungee and Pepperpot",
    cuisine: "Antiguan",
    countryIso: "AG",
    summary:
      "Cornmeal pudding served with spicy vegetable and meat stew.",
    history:
      "National dish of Antigua and Barbuda with African roots, traditionally served on Sundays.",
    recipeUrl: "https://www.nationaldishes.org/antigua-and-barbuda/fungee-and-pepperpot/",
    sources: [
      "https://www.nationaldishes.org/antigua-and-barbuda/fungee-and-pepperpot/"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "ag-ducana",
    title: "Ducana",
    cuisine: "Antiguan",
    countryIso: "AG",
    summary:
      "Sweet potato dumpling with coconut, wrapped in banana leaf and steamed.",
    history:
      "Traditional side dish often served with saltfish and chop-up (similar to callaloo).",
    recipeUrl: "https://www.nationaldishes.org/antigua-and-barbuda/ducana/",
    sources: [
      "https://www.nationaldishes.org/antigua-and-barbuda/ducana/"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "ag-saltfish",
    title: "Antiguan Saltfish",
    cuisine: "Antiguan",
    countryIso: "AG",
    summary:
      "Salted cod cooked with tomatoes, onions, peppers, and spices.",
    history:
      "Popular breakfast dish often served with ducana and chop-up.",
    recipeUrl: "https://www.nationaldishes.org/antigua-and-barbuda/saltfish/",
    sources: [
      "https://www.nationaldishes.org/antigua-and-barbuda/saltfish/"
    ],
    signals: ["main"]
  },
  {
    id: "ag-pineapple-tart",
    title: "Pineapple Tart",
    cuisine: "Antiguan",
    countryIso: "AG",
    summary:
      "Flaky pastry filled with sweet pineapple jam, popular snack and dessert.",
    history:
      "Local bakery staple using Antigua's sweet pineapples, nicknamed 'Antigua Black.'",
    recipeUrl: "https://www.nationaldishes.org/antigua-and-barbuda/pineapple-tart/",
    sources: [
      "https://www.nationaldishes.org/antigua-and-barbuda/pineapple-tart/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Dominica (4 dishes)
  {
    id: "dm-mountain-chicken",
    title: "Mountain Chicken",
    cuisine: "Dominican",
    countryIso: "DM",
    summary:
      "Giant ditch frog legs fried or stewed with garlic and hot pepper.",
    history:
      "Traditional delicacy unique to Dominica, now endangered and rarely consumed.",
    recipeUrl: "https://www.nationaldishes.org/dominica/mountain-chicken/",
    sources: [
      "https://www.nationaldishes.org/dominica/mountain-chicken/",
      "https://en.wikipedia.org/wiki/Mountain_chicken"
    ],
    signals: ["main"]
  },
  {
    id: "dm-callaloo-soup",
    title: "Dominican Callaloo",
    cuisine: "Dominican",
    countryIso: "DM",
    summary:
      "Creamy soup with dasheen leaves, coconut milk, crab, and dumplings.",
    history:
      "Saturday tradition throughout Dominica, rich and hearty.",
    recipeUrl: "https://www.nationaldishes.org/dominica/callaloo/",
    sources: [
      "https://www.nationaldishes.org/dominica/callaloo/"
    ],
    signals: ["appetizer"]
  },
  {
    id: "dm-provision",
    title: "Provisions",
    cuisine: "Dominican",
    countryIso: "DM",
    summary:
      "Boiled root vegetables like dasheen, yam, and green banana with saltfish.",
    history:
      "Traditional staple using ground provisions (root vegetables) abundant in Dominica.",
    recipeUrl: "https://www.nationaldishes.org/dominica/provisions/",
    sources: [
      "https://www.nationaldishes.org/dominica/provisions/"
    ],
    signals: ["main"]
  },
  {
    id: "dm-cassava-bread",
    title: "Cassava Bread",
    cuisine: "Dominican",
    countryIso: "DM",
    summary:
      "Flatbread made from cassava flour, traditional Kalinago indigenous food.",
    history:
      "Ancient Kalinago recipe still made in Dominica's indigenous territory.",
    recipeUrl: "https://www.nationaldishes.org/dominica/cassava-bread/",
    sources: [
      "https://www.nationaldishes.org/dominica/cassava-bread/"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Brazil (4 dishes)
  {
    id: "br-feijoada",
    title: "Feijoada",
    cuisine: "Brazilian",
    countryIso: "BR",
    summary:
      "Black bean stew with pork, beef, and sausage, served with rice, farofa, and orange slices.",
    history:
      "Brazil's national dish with African roots, traditionally served on Wednesdays and Saturdays.",
    recipeUrl: "https://www.nationaldishes.org/brazil/feijoada/",
    sources: [
      "https://www.nationaldishes.org/brazil/feijoada/",
      "https://en.wikipedia.org/wiki/Feijoada"
    ],
    signals: ["main"]
  },
  {
    id: "br-pao-de-queijo",
    title: "Pão de Queijo",
    cuisine: "Brazilian",
    countryIso: "BR",
    summary:
      "Chewy cheese bread made with tapioca flour and parmesan, crispy outside and gooey inside.",
    history:
      "Originated in Minas Gerais in the 18th century, now popular throughout Brazil.",
    recipeUrl: "https://www.nationaldishes.org/brazil/pao-de-queijo/",
    sources: [
      "https://www.nationaldishes.org/brazil/pao-de-queijo/",
      "https://en.wikipedia.org/wiki/P%C3%A3o_de_queijo"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "br-moqueca",
    title: "Moqueca",
    cuisine: "Brazilian",
    countryIso: "BR",
    summary:
      "Fish stew with coconut milk, tomatoes, peppers, and dendê oil, cooked in clay pot.",
    history:
      "Coastal specialty from Bahia with indigenous and African influences.",
    recipeUrl: "https://www.nationaldishes.org/brazil/moqueca/",
    sources: [
      "https://www.nationaldishes.org/brazil/moqueca/",
      "https://en.wikipedia.org/wiki/Moqueca"
    ],
    signals: ["main"]
  },
  {
    id: "br-brigadeiro",
    title: "Brigadeiro",
    cuisine: "Brazilian",
    countryIso: "BR",
    summary:
      "Chocolate truffle made with condensed milk and cocoa, rolled in chocolate sprinkles.",
    history:
      "Created in the 1940s for political campaign, now essential at every Brazilian celebration.",
    recipeUrl: "https://www.nationaldishes.org/brazil/brigadeiro/",
    sources: [
      "https://www.nationaldishes.org/brazil/brigadeiro/",
      "https://en.wikipedia.org/wiki/Brigadeiro"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Argentina (4 dishes)
  {
    id: "ar-asado",
    title: "Asado",
    cuisine: "Argentinian",
    countryIso: "AR",
    summary:
      "Grilled beef cooked over wood fire, various cuts served with chimichurri sauce.",
    history:
      "Argentina's national dish and social ritual, reflecting gaucho culture and beef tradition.",
    recipeUrl: "https://www.nationaldishes.org/argentina/asado/",
    sources: [
      "https://www.nationaldishes.org/argentina/asado/",
      "https://en.wikipedia.org/wiki/Asado"
    ],
    signals: ["main"]
  },
  {
    id: "ar-empanadas",
    title: "Empanadas Argentinas",
    cuisine: "Argentinian",
    countryIso: "AR",
    summary:
      "Baked pastries filled with ground beef, olives, eggs, and spices, each region has variations.",
    history:
      "Spanish origin adapted in Argentina, different provinces have signature styles.",
    recipeUrl: "https://www.nationaldishes.org/argentina/empanadas/",
    sources: [
      "https://www.nationaldishes.org/argentina/empanadas/",
      "https://en.wikipedia.org/wiki/Empanada"
    ],
    signals: ["snack"]
  },
  {
    id: "ar-dulce-de-leche",
    title: "Dulce de Leche",
    cuisine: "Argentinian",
    countryIso: "AR",
    summary:
      "Sweet caramelized milk spread, used in desserts or eaten straight from the jar.",
    history:
      "Argentina claims invention in early 1800s, integral to many traditional desserts.",
    recipeUrl: "https://www.nationaldishes.org/argentina/dulce-de-leche/",
    sources: [
      "https://www.nationaldishes.org/argentina/dulce-de-leche/",
      "https://en.wikipedia.org/wiki/Dulce_de_leche"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "ar-mate",
    title: "Mate",
    cuisine: "Argentinian",
    countryIso: "AR",
    summary:
      "Traditional caffeine-rich infused drink served in gourd and sipped through metal straw.",
    history:
      "Guaraní indigenous tradition, now Argentina's most popular social beverage.",
    recipeUrl: "https://www.nationaldishes.org/argentina/mate/",
    sources: [
      "https://www.nationaldishes.org/argentina/mate/",
      "https://en.wikipedia.org/wiki/Mate_(drink)"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Colombia (4 dishes)
  {
    id: "co-bandeja-paisa",
    title: "Bandeja Paisa",
    cuisine: "Colombian",
    countryIso: "CO",
    summary:
      "Platter with beans, rice, ground beef, chicharrón, fried egg, plantain, and avocado.",
    history:
      "From Antioquia region, hearty meal originally for farm workers, now national symbol.",
    recipeUrl: "https://www.nationaldishes.org/colombia/bandeja-paisa/",
    sources: [
      "https://www.nationaldishes.org/colombia/bandeja-paisa/",
      "https://en.wikipedia.org/wiki/Bandeja_paisa"
    ],
    signals: ["main"]
  },
  {
    id: "co-arepas",
    title: "Arepas",
    cuisine: "Colombian",
    countryIso: "CO",
    summary:
      "Grilled or fried corn cakes, split and filled with cheese, eggs, or meat.",
    history:
      "Pre-Columbian staple found throughout Colombia and Venezuela, countless regional varieties.",
    recipeUrl: "https://www.nationaldishes.org/colombia/arepas/",
    sources: [
      "https://www.nationaldishes.org/colombia/arepas/",
      "https://en.wikipedia.org/wiki/Arepa"
    ],
    signals: ["snack"]
  },
  {
    id: "co-ajiaco",
    title: "Ajiaco",
    cuisine: "Colombian",
    countryIso: "CO",
    summary:
      "Chicken and potato soup with corn, guasca herb, and capers, served with avocado and cream.",
    history:
      "Bogotá specialty combining indigenous ingredients with Spanish cooking methods.",
    recipeUrl: "https://www.nationaldishes.org/colombia/ajiaco/",
    sources: [
      "https://www.nationaldishes.org/colombia/ajiaco/",
      "https://en.wikipedia.org/wiki/Ajiaco"
    ],
    signals: ["main"]
  },
  {
    id: "co-obleas",
    title: "Obleas",
    cuisine: "Colombian",
    countryIso: "CO",
    summary:
      "Two thin wafers sandwiched with arequipe (dulce de leche), cheese, and jam.",
    history:
      "Popular street dessert throughout Colombia, often sold by vendors at parks.",
    recipeUrl: "https://www.nationaldishes.org/colombia/obleas/",
    sources: [
      "https://www.nationaldishes.org/colombia/obleas/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Peru (4 dishes)
  {
    id: "pe-ceviche",
    title: "Ceviche",
    cuisine: "Peruvian",
    countryIso: "PE",
    summary:
      "Fresh raw fish marinated in lime juice with red onions, cilantro, and ají peppers.",
    history:
      "Peru's national dish with pre-Incan origins, traditional preparation perfected over millennia.",
    recipeUrl: "https://www.nationaldishes.org/peru/ceviche/",
    sources: [
      "https://www.nationaldishes.org/peru/ceviche/",
      "https://en.wikipedia.org/wiki/Ceviche"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "pe-lomo-saltado",
    title: "Lomo Saltado",
    cuisine: "Peruvian",
    countryIso: "PE",
    summary:
      "Stir-fried beef with tomatoes, onions, and peppers, served with rice and fries.",
    history:
      "Fusion dish combining Chinese stir-fry technique with Peruvian ingredients, from Chifa tradition.",
    recipeUrl: "https://www.nationaldishes.org/peru/lomo-saltado/",
    sources: [
      "https://www.nationaldishes.org/peru/lomo-saltado/",
      "https://en.wikipedia.org/wiki/Lomo_saltado"
    ],
    signals: ["main"]
  },
  {
    id: "pe-causa",
    title: "Causa Limeña",
    cuisine: "Peruvian",
    countryIso: "PE",
    summary:
      "Layered cold potato cake with lime, ají amarillo, filled with chicken or tuna salad.",
    history:
      "Lima specialty dating to colonial times, name may reference independence cause.",
    recipeUrl: "https://www.nationaldishes.org/peru/causa/",
    sources: [
      "https://www.nationaldishes.org/peru/causa/",
      "https://en.wikipedia.org/wiki/Causa_(food)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "pe-pisco-sour",
    title: "Pisco Sour",
    cuisine: "Peruvian",
    countryIso: "PE",
    summary:
      "Cocktail with pisco brandy, lime juice, syrup, egg white, and Angostura bitters.",
    history:
      "Created in Lima in the 1920s by American bartender, now Peru's national drink.",
    recipeUrl: "https://www.nationaldishes.org/peru/pisco-sour/",
    sources: [
      "https://www.nationaldishes.org/peru/pisco-sour/",
      "https://en.wikipedia.org/wiki/Pisco_sour"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Venezuela (4 dishes)
  {
    id: "ve-arepas",
    title: "Arepas Venezolanas",
    cuisine: "Venezuelan",
    countryIso: "VE",
    summary:
      "Thick corn cakes grilled and stuffed with cheese, shredded beef, chicken, or beans.",
    history:
      "Venezuelan national dish, eaten at any meal, each filling has a unique name.",
    recipeUrl: "https://www.nationaldishes.org/venezuela/arepas/",
    sources: [
      "https://www.nationaldishes.org/venezuela/arepas/",
      "https://en.wikipedia.org/wiki/Arepa"
    ],
    signals: ["main"]
  },
  {
    id: "ve-pabellon-criollo",
    title: "Pabellón Criollo",
    cuisine: "Venezuelan",
    countryIso: "VE",
    summary:
      "Rice, black beans, shredded beef, and fried plantain, representing Venezuela's ethnic mix.",
    history:
      "National dish symbolizing indigenous, African, and European influences in Venezuela.",
    recipeUrl: "https://www.nationaldishes.org/venezuela/pabellon-criollo/",
    sources: [
      "https://www.nationaldishes.org/venezuela/pabellon-criollo/",
      "https://en.wikipedia.org/wiki/Pabell%C3%B3n_criollo"
    ],
    signals: ["main"]
  },
  {
    id: "ve-tequeños",
    title: "Tequeños",
    cuisine: "Venezuelan",
    countryIso: "VE",
    summary:
      "Fried dough sticks filled with white cheese, crispy outside and melted inside.",
    history:
      "Popular party appetizer and street food, originated in Los Teques near Caracas.",
    recipeUrl: "https://www.nationaldishes.org/venezuela/tequenos/",
    sources: [
      "https://www.nationaldishes.org/venezuela/tequenos/",
      "https://en.wikipedia.org/wiki/Teque%C3%B1o"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "ve-quesillo",
    title: "Quesillo",
    cuisine: "Venezuelan",
    countryIso: "VE",
    summary:
      "Creamy flan with caramel sauce, Venezuelan version is denser than Spanish flan.",
    history:
      "Traditional dessert for celebrations, each family has their secret recipe.",
    recipeUrl: "https://www.nationaldishes.org/venezuela/quesillo/",
    sources: [
      "https://www.nationaldishes.org/venezuela/quesillo/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Chile (4 dishes)
  {
    id: "cl-pastel-de-choclo",
    title: "Pastel de Choclo",
    cuisine: "Chilean",
    countryIso: "CL",
    summary:
      "Corn casserole with ground beef, chicken, olives, and boiled egg, topped with sweet corn crust.",
    history:
      "Pre-Columbian origins, traditional Chilean comfort food especially popular in summer.",
    recipeUrl: "https://www.nationaldishes.org/chile/pastel-de-choclo/",
    sources: [
      "https://www.nationaldishes.org/chile/pastel-de-choclo/",
      "https://en.wikipedia.org/wiki/Pastel_de_choclo"
    ],
    signals: ["main"]
  },
  {
    id: "cl-empanadas",
    title: "Empanadas Chilenas",
    cuisine: "Chilean",
    countryIso: "CL",
    summary:
      "Baked pastries filled with pino (beef, onions, olives, raisins, and egg).",
    history:
      "Essential for Chilean Independence Day celebrations on September 18th.",
    recipeUrl: "https://www.nationaldishes.org/chile/empanadas/",
    sources: [
      "https://www.nationaldishes.org/chile/empanadas/",
      "https://en.wikipedia.org/wiki/Empanada"
    ],
    signals: ["snack"]
  },
  {
    id: "cl-completo",
    title: "Completo",
    cuisine: "Chilean",
    countryIso: "CL",
    summary:
      "Hot dog topped with mashed avocado, tomatoes, and mayonnaise, Chilean fast food staple.",
    history:
      "Popular street food since the 1920s, 'completo' means complete with all toppings.",
    recipeUrl: "https://www.nationaldishes.org/chile/completo/",
    sources: [
      "https://www.nationaldishes.org/chile/completo/",
      "https://en.wikipedia.org/wiki/Completo"
    ],
    signals: ["main"]
  },
  {
    id: "cl-mote-con-huesillo",
    title: "Mote con Huesillo",
    cuisine: "Chilean",
    countryIso: "CL",
    summary:
      "Refreshing drink with wheat kernels and dried peaches in sweet syrup.",
    history:
      "Traditional summer beverage sold by street vendors throughout Chile since colonial times.",
    recipeUrl: "https://www.nationaldishes.org/chile/mote-con-huesillo/",
    sources: [
      "https://www.nationaldishes.org/chile/mote-con-huesillo/",
      "https://en.wikipedia.org/wiki/Mote_con_huesillo"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Ecuador (4 dishes)
  {
    id: "ec-ceviche",
    title: "Ceviche Ecuatoriano",
    cuisine: "Ecuadorian",
    countryIso: "EC",
    summary:
      "Shrimp marinated in lime juice with tomato sauce, served with popcorn and plantain chips.",
    history:
      "Coastal specialty distinct from Peruvian version, served in tomato-based broth.",
    recipeUrl: "https://www.nationaldishes.org/ecuador/ceviche/",
    sources: [
      "https://www.nationaldishes.org/ecuador/ceviche/",
      "https://en.wikipedia.org/wiki/Ceviche"
    ],
    signals: ["main"]
  },
  {
    id: "ec-llapingachos",
    title: "Llapingachos",
    cuisine: "Ecuadorian",
    countryIso: "EC",
    summary:
      "Fried potato pancakes stuffed with cheese, served with peanut sauce and fried egg.",
    history:
      "Highland specialty from indigenous Kichwa cuisine, now popular throughout Ecuador.",
    recipeUrl: "https://www.nationaldishes.org/ecuador/llapingachos/",
    sources: [
      "https://www.nationaldishes.org/ecuador/llapingachos/",
      "https://en.wikipedia.org/wiki/Llapingacho"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ec-encebollado",
    title: "Encebollado",
    cuisine: "Ecuadorian",
    countryIso: "EC",
    summary:
      "Fish soup with yuca, pickled red onions, and tomatoes, known as hangover cure.",
    history:
      "Coastal breakfast dish considered Ecuador's national soup, especially popular in Guayaquil.",
    recipeUrl: "https://www.nationaldishes.org/ecuador/encebollado/",
    sources: [
      "https://www.nationaldishes.org/ecuador/encebollado/",
      "https://en.wikipedia.org/wiki/Encebollado"
    ],
    signals: ["main"]
  },
  {
    id: "ec-empanadas-de-viento",
    title: "Empanadas de Viento",
    cuisine: "Ecuadorian",
    countryIso: "EC",
    summary:
      "Fried cheese empanadas dusted with sugar, name means 'wind empanadas' as they puff up.",
    history:
      "Traditional Quito street food, sweet-savory combination unique to Ecuador.",
    recipeUrl: "https://www.nationaldishes.org/ecuador/empanadas-de-viento/",
    sources: [
      "https://www.nationaldishes.org/ecuador/empanadas-de-viento/"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Bolivia (4 dishes)
  {
    id: "bo-salteñas",
    title: "Salteñas",
    cuisine: "Bolivian",
    countryIso: "BO",
    summary:
      "Baked pastries with juicy meat filling, vegetables, and slightly sweet dough.",
    history:
      "Bolivia's most popular snack, traditionally eaten mid-morning, named after Salta, Argentina.",
    recipeUrl: "https://www.nationaldishes.org/bolivia/saltenas/",
    sources: [
      "https://www.nationaldishes.org/bolivia/saltenas/",
      "https://en.wikipedia.org/wiki/Salte%C3%B1a"
    ],
    signals: ["snack"]
  },
  {
    id: "bo-silpancho",
    title: "Silpancho",
    cuisine: "Bolivian",
    countryIso: "BO",
    summary:
      "Breaded beef cutlet over rice and potatoes, topped with fried egg and tomato sauce.",
    history:
      "Cochabamba specialty, hearty meal combining multiple influences in one plate.",
    recipeUrl: "https://www.nationaldishes.org/bolivia/silpancho/",
    sources: [
      "https://www.nationaldishes.org/bolivia/silpancho/",
      "https://en.wikipedia.org/wiki/Silpancho"
    ],
    signals: ["main"]
  },
  {
    id: "bo-anticuchos",
    title: "Anticuchos",
    cuisine: "Bolivian",
    countryIso: "BO",
    summary:
      "Grilled beef heart skewers marinated in spices and vinegar, served with potatoes.",
    history:
      "Pre-Columbian origin, adapted during colonial times, popular street food throughout Bolivia.",
    recipeUrl: "https://www.nationaldishes.org/bolivia/anticuchos/",
    sources: [
      "https://www.nationaldishes.org/bolivia/anticuchos/",
      "https://en.wikipedia.org/wiki/Anticucho"
    ],
    signals: ["main"]
  },
  {
    id: "bo-api",
    title: "Api",
    cuisine: "Bolivian",
    countryIso: "BO",
    summary:
      "Hot purple corn drink flavored with cinnamon and cloves, served with pastries.",
    history:
      "Traditional Andean breakfast beverage, often paired with cheese empanadas or buñuelos.",
    recipeUrl: "https://www.nationaldishes.org/bolivia/api/",
    sources: [
      "https://www.nationaldishes.org/bolivia/api/"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Paraguay (4 dishes)
  {
    id: "py-sopa-paraguaya",
    title: "Sopa Paraguaya",
    cuisine: "Paraguayan",
    countryIso: "PY",
    summary:
      "Cornbread with cheese, onions, and milk, despite name is solid not soup.",
    history:
      "Legend says created by accident when cook made soup too thick, became national dish.",
    recipeUrl: "https://www.nationaldishes.org/paraguay/sopa-paraguaya/",
    sources: [
      "https://www.nationaldishes.org/paraguay/sopa-paraguaya/",
      "https://en.wikipedia.org/wiki/Sopa_paraguaya"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "py-chipa",
    title: "Chipa",
    cuisine: "Paraguayan",
    countryIso: "PY",
    summary:
      "Cheese bread made with cassava flour, eggs, and cheese, crispy outside and chewy inside.",
    history:
      "Guaraní origin, essential for Holy Week and sold by street vendors throughout Paraguay.",
    recipeUrl: "https://www.nationaldishes.org/paraguay/chipa/",
    sources: [
      "https://www.nationaldishes.org/paraguay/chipa/",
      "https://en.wikipedia.org/wiki/Chipa"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "py-asado",
    title: "Asado Paraguayo",
    cuisine: "Paraguayan",
    countryIso: "PY",
    summary:
      "Grilled beef ribs and sausages cooked over open fire, social gathering centerpiece.",
    history:
      "Gaucho tradition shared with Argentina and Uruguay, central to Paraguayan culture.",
    recipeUrl: "https://www.nationaldishes.org/paraguay/asado/",
    sources: [
      "https://www.nationaldishes.org/paraguay/asado/"
    ],
    signals: ["main"]
  },
  {
    id: "py-terere",
    title: "Tereré",
    cuisine: "Paraguayan",
    countryIso: "PY",
    summary:
      "Cold yerba mate drink with ice water and herbs, Paraguay's national beverage.",
    history:
      "Guaraní tradition, cold version of mate perfect for Paraguay's hot climate.",
    recipeUrl: "https://www.nationaldishes.org/paraguay/terere/",
    sources: [
      "https://www.nationaldishes.org/paraguay/terere/",
      "https://en.wikipedia.org/wiki/Terer%C3%A9"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Uruguay (4 dishes)
  {
    id: "uy-asado",
    title: "Asado Uruguayo",
    cuisine: "Uruguayan",
    countryIso: "UY",
    summary:
      "Grilled beef over wood fire, Uruguay has highest beef consumption per capita worldwide.",
    history:
      "National dish and social ritual, Uruguayans take asado very seriously.",
    recipeUrl: "https://www.nationaldishes.org/uruguay/asado/",
    sources: [
      "https://www.nationaldishes.org/uruguay/asado/",
      "https://en.wikipedia.org/wiki/Asado"
    ],
    signals: ["main"]
  },
  {
    id: "uy-chivito",
    title: "Chivito",
    cuisine: "Uruguayan",
    countryIso: "UY",
    summary:
      "Steak sandwich with ham, cheese, egg, bacon, lettuce, tomato, and mayonnaise.",
    history:
      "Created in Punta del Este in 1960s, now Uruguay's iconic sandwich.",
    recipeUrl: "https://www.nationaldishes.org/uruguay/chivito/",
    sources: [
      "https://www.nationaldishes.org/uruguay/chivito/",
      "https://en.wikipedia.org/wiki/Chivito_(sandwich)"
    ],
    signals: ["main"]
  },
  {
    id: "uy-empanadas",
    title: "Empanadas Uruguayas",
    cuisine: "Uruguayan",
    countryIso: "UY",
    summary:
      "Baked or fried pastries with beef, ham and cheese, or caprese fillings.",
    history:
      "Popular snack at social gatherings, each filling combination has a traditional name.",
    recipeUrl: "https://www.nationaldishes.org/uruguay/empanadas/",
    sources: [
      "https://www.nationaldishes.org/uruguay/empanadas/"
    ],
    signals: ["snack"]
  },
  {
    id: "uy-dulce-de-leche",
    title: "Dulce de Leche Uruguayo",
    cuisine: "Uruguayan",
    countryIso: "UY",
    summary:
      "Caramelized milk spread, Uruguay and Argentina both claim to have invented it.",
    history:
      "National obsession in Uruguay, used in countless desserts and eaten by the spoonful.",
    recipeUrl: "https://www.nationaldishes.org/uruguay/dulce-de-leche/",
    sources: [
      "https://www.nationaldishes.org/uruguay/dulce-de-leche/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Guyana (4 dishes)
  {
    id: "gy-pepperpot",
    title: "Guyanese Pepperpot",
    cuisine: "Guyanese",
    countryIso: "GY",
    summary:
      "Slow-cooked meat stew with cassareep (cassava sauce), cinnamon, and hot peppers.",
    history:
      "Indigenous Amerindian dish, Guyana's national dish served at Christmas and special occasions.",
    recipeUrl: "https://www.nationaldishes.org/guyana/pepperpot/",
    sources: [
      "https://www.nationaldishes.org/guyana/pepperpot/",
      "https://en.wikipedia.org/wiki/Pepperpot_(stew)"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "gy-roti",
    title: "Guyanese Roti",
    cuisine: "Guyanese",
    countryIso: "GY",
    summary:
      "Flatbread with curried potato and chickpea filling, Indo-Guyanese specialty.",
    history:
      "Brought by Indian indentured laborers in 1800s, integral to Guyanese culture.",
    recipeUrl: "https://www.nationaldishes.org/guyana/roti/",
    sources: [
      "https://www.nationaldishes.org/guyana/roti/"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "gy-cook-up-rice",
    title: "Cook-Up Rice",
    cuisine: "Guyanese",
    countryIso: "GY",
    summary:
      "One-pot rice dish with beans, coconut milk, and meat, Afro-Guyanese tradition.",
    history:
      "Descended from West African Jollof rice, cooked for Saturday gatherings.",
    recipeUrl: "https://www.nationaldishes.org/guyana/cook-up-rice/",
    sources: [
      "https://www.nationaldishes.org/guyana/cook-up-rice/"
    ],
    signals: ["main"]
  },
  {
    id: "gy-cassava-pone",
    title: "Cassava Pone",
    cuisine: "Guyanese",
    countryIso: "GY",
    summary:
      "Dense sweet cake made from grated cassava, coconut, and spices, baked until caramelized.",
    history:
      "Traditional dessert with indigenous roots, popular throughout Guyana.",
    recipeUrl: "https://www.nationaldishes.org/guyana/cassava-pone/",
    sources: [
      "https://www.nationaldishes.org/guyana/cassava-pone/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Suriname (4 dishes)
  {
    id: "sr-pom",
    title: "Pom",
    cuisine: "Surinamese",
    countryIso: "SR",
    summary:
      "Casserole made with root vegetable pomtajer, chicken, and citrus, Jewish-Creole fusion.",
    history:
      "Created by Surinamese Jews, now national dish served at celebrations.",
    recipeUrl: "https://www.nationaldishes.org/suriname/pom/",
    sources: [
      "https://www.nationaldishes.org/suriname/pom/",
      "https://en.wikipedia.org/wiki/Pom_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "sr-roti",
    title: "Surinamese Roti",
    cuisine: "Surinamese",
    countryIso: "SR",
    summary:
      "Thin flatbread with curried chicken, potatoes, and long beans, Indo-Surinamese dish.",
    history:
      "Brought by Hindustani immigrants, now beloved throughout Suriname and Netherlands.",
    recipeUrl: "https://www.nationaldishes.org/suriname/roti/",
    sources: [
      "https://www.nationaldishes.org/suriname/roti/"
    ],
    signals: ["main"]
  },
  {
    id: "sr-peanut-soup",
    title: "Pinda Soup",
    cuisine: "Surinamese",
    countryIso: "SR",
    summary:
      "Creamy peanut soup with chicken, tomatoes, and vegetables, African-influenced.",
    history:
      "Brought by enslaved Africans, peanut (pinda) soup is Sunday tradition.",
    recipeUrl: "https://www.nationaldishes.org/suriname/peanut-soup/",
    sources: [
      "https://www.nationaldishes.org/suriname/peanut-soup/"
    ],
    signals: ["appetizer"]
  },
  {
    id: "sr-bojo",
    title: "Bojo Cake",
    cuisine: "Surinamese",
    countryIso: "SR",
    summary:
      "Dense coconut cassava cake with rum and cinnamon, dark brown and moist.",
    history:
      "Traditional Creole dessert for special occasions, each family has their own recipe.",
    recipeUrl: "https://www.nationaldishes.org/suriname/bojo/",
    sources: [
      "https://www.nationaldishes.org/suriname/bojo/"
    ],
    signals: ["dessert", "vegetarian"]
  }
] as const;
