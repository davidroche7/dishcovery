/**
 * National Dishes Database
 * Now organized by region for scalability
 * Regional files: src/data/dishes/[region].ts
 */
import { recipeSuggestionSchema, type RecipeSuggestion } from "@/agents/types";
import { allRegionalDishes } from "./dishes";

// Legacy dishes (will be migrated to regional files)
const legacyDishes = [
  {
    id: "it-pizza-margherita",
    title: "Pizza Margherita",
    cuisine: "Italian",
    countryIso: "IT",
    summary:
      "Wood-fired flatbread topped with San Marzano tomatoes, buffalo mozzarella, and basil representing the Italian flag colours.",
    history:
      "Named after Queen Margherita of Savoy in 1889, the pizza reflects the unification of Italy with ingredients from Naples.",
    recipeUrl: "https://www.nationaldishes.org/italy/pizza-margherita/",
    sources: [
      "https://www.nationaldishes.org/italy/pizza-margherita/",
      "https://en.wikipedia.org/wiki/Pizza_Margherita"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "it-risotto-alla-milanese",
    title: "Risotto alla Milanese",
    cuisine: "Italian",
    countryIso: "IT",
    summary:
      "Creamy risotto perfumed with saffron, cooked slowly with broth, butter, and Parmigiano-Reggiano.",
    history:
      "Legend credits a 15th-century glassworker who coloured rice with saffron during the construction of Milan Cathedral.",
    recipeUrl: "https://worldfood.guide/dish/risotto-alla-milanese/",
    sources: [
      "https://worldfood.guide/dish/risotto-alla-milanese/",
      "https://en.wikipedia.org/wiki/Risotto_alla_Milanese"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "it-tiramisu",
    title: "Tiramisù",
    cuisine: "Italian",
    countryIso: "IT",
    summary:
      "Layered espresso-soaked savoiardi with mascarpone cream, cocoa, and a dusting of dark chocolate.",
    history:
      "Popularised in Treviso in the 1960s, tiramisù translates to “pick me up,” referencing its coffee and cocoa energising qualities.",
    recipeUrl: "https://www.nationaldishes.org/italy/tiramisu/",
    sources: [
      "https://www.nationaldishes.org/italy/tiramisu/",
      "https://en.wikipedia.org/wiki/Tiramisu"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "in-hyderabadi-biryani",
    title: "Hyderabadi Biryani",
    cuisine: "Indian",
    countryIso: "IN",
    summary:
      "Layered basmati rice with marinated meat or vegetables, fried onions, saffron, and fragrant spices steamed together.",
    history:
      "Originated in the royal kitchens of the Nizam of Hyderabad, blending Mughlai and local Andhra culinary traditions.",
    recipeUrl: "https://worldfood.guide/dish/hyderabadi-biryani/",
    sources: [
      "https://worldfood.guide/dish/hyderabadi-biryani/",
      "https://en.wikipedia.org/wiki/Hyderabadi_biryani"
    ],
    signals: ["main"]
  },
  {
    id: "in-chole-bhature",
    title: "Chole Bhature",
    cuisine: "Indian",
    countryIso: "IN",
    summary:
      "Tangy chickpea curry paired with deep-fried fermented bread, often served with pickles and onions.",
    history:
      "Became popular across North India in the 1940s as Punjabi refugees settled in Delhi and introduced the hearty combination.",
    recipeUrl: "https://www.nationaldishes.org/india/chole-bhature/",
    sources: [
      "https://www.nationaldishes.org/india/chole-bhature/",
      "https://en.wikipedia.org/wiki/Chole_bhature"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "in-mango-lassi",
    title: "Mango Lassi",
    cuisine: "Indian",
    countryIso: "IN",
    summary:
      "Yogurt-based mango smoothie blended with cardamom and saffron, chilled for hot-weather refreshment.",
    history:
      "Rooted in Punjab’s lassi culture, the mango variation spread across India as Alphonso mangoes became widely exported.",
    recipeUrl: "https://worldfood.guide/dish/mango-lassi/",
    sources: [
      "https://worldfood.guide/dish/mango-lassi/",
      "https://en.wikipedia.org/wiki/Lassi"
    ],
    signals: ["drink", "vegetarian"]
  },
  {
    id: "jp-sushi",
    title: "Nigiri Sushi",
    cuisine: "Japanese",
    countryIso: "JP",
    summary:
      "Hand-pressed vinegared rice topped with fresh seafood, brushed with soy or citrus for balance.",
    history:
      "Edo-era street food pioneered by chef Hanaya Yohei, evolving into a refined culinary art featuring regional fish.",
    recipeUrl: "https://www.nationaldishes.org/japan/sushi/",
    sources: [
      "https://www.nationaldishes.org/japan/sushi/",
      "https://en.wikipedia.org/wiki/Sushi"
    ],
    signals: ["main"]
  },
  {
    id: "jp-ramen",
    title: "Shoyu Ramen",
    cuisine: "Japanese",
    countryIso: "JP",
    summary:
      "Springy noodles in soy-seasoned chicken broth topped with chashu pork, menma, scallions, and nori.",
    history:
      "Introduced via Chinese immigrants in Yokohama; post-war Japan adapted ramen with regional broths and toppings.",
    recipeUrl: "https://worldfood.guide/dish/ramen/",
    sources: [
      "https://worldfood.guide/dish/ramen/",
      "https://en.wikipedia.org/wiki/Ramen"
    ],
    signals: ["main"]
  },
  {
    id: "jp-matcha",
    title: "Matcha Wagashi Set",
    cuisine: "Japanese",
    countryIso: "JP",
    summary:
      "Ceremonial-grade powdered green tea served with seasonal wagashi sweets to balance the tea’s umami.",
    history:
      "Matcha tea ceremony (chanoyu) evolved in the 15th century under tea master Sen no Rikyū, symbolising harmony and respect.",
    recipeUrl: "https://en.wikipedia.org/wiki/Matcha",
    sources: [
      "https://en.wikipedia.org/wiki/Matcha",
      "https://www.nationaldishes.org/japan/matcha-green-tea/"
    ],
    signals: ["drink", "dessert", "vegetarian"]
  },
  {
    id: "mx-mole-poblano",
    title: "Mole Poblano",
    cuisine: "Mexican",
    countryIso: "MX",
    summary:
      "Rich sauce of chilies, chocolate, nuts, and spices served over turkey or chicken with sesame seeds.",
    history:
      "Associated with Puebla convent kitchens, combining Indigenous ingredients and Colonial-era spices for ceremonial feasts.",
    recipeUrl: "https://www.nationaldishes.org/mexico/mole-poblano/",
    sources: [
      "https://www.nationaldishes.org/mexico/mole-poblano/",
      "https://en.wikipedia.org/wiki/Mole_sauce"
    ],
    signals: ["main"]
  },
  {
    id: "mx-pozole",
    title: "Pozole Rojo",
    cuisine: "Mexican",
    countryIso: "MX",
    summary:
      "Hominy stew simmered with pork, guajillo chilies, and aromatics, garnished with radish, lettuce, and lime.",
    history:
      "A pre-Hispanic dish offered during rituals; later adapted with pork and regional garnishes after Spanish colonisation.",
    recipeUrl: "https://worldfood.guide/dish/pozole/",
    sources: [
      "https://worldfood.guide/dish/pozole/",
      "https://en.wikipedia.org/wiki/Pozole"
    ],
    signals: ["main"]
  },
  {
    id: "mx-horchata",
    title: "Horchata de Arroz",
    cuisine: "Mexican",
    countryIso: "MX",
    summary:
      "Cinnamon-infused rice milk sweetened with sugar and vanilla, served cold as a refreshment.",
    history:
      "Derived from Valencian horchata, adapted with rice during colonial times; now a staple beverage across Mexico.",
    recipeUrl: "https://worldfood.guide/dish/horchata/",
    sources: [
      "https://worldfood.guide/dish/horchata/",
      "https://en.wikipedia.org/wiki/Horchata"
    ],
    signals: ["drink", "vegetarian"]
  },
  {
    id: "ng-jollof-rice",
    title: "Jollof Rice",
    cuisine: "Nigerian",
    countryIso: "NG",
    summary:
      "Smoky rice cooked in tomato, pepper, and spice base, often paired with fried plantain and grilled proteins.",
    history:
      "Traces back to the Wolof people; Nigerian variations emphasise firewood cooking for depth of flavour.",
    recipeUrl: "https://www.nationaldishes.org/nigeria/jollof-rice/",
    sources: [
      "https://www.nationaldishes.org/nigeria/jollof-rice/",
      "https://en.wikipedia.org/wiki/Jollof_rice"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ng-suya",
    title: "Suya",
    cuisine: "Nigerian",
    countryIso: "NG",
    summary:
      "Spiced grilled meat skewers coated with peanut-based yaji spice blend, served with onions and tomatoes.",
    history:
      "Originated with Hausa street vendors; suya stalls are central to night markets across northern Nigeria.",
    recipeUrl: "https://worldfood.guide/dish/suya/",
    sources: [
      "https://worldfood.guide/dish/suya/",
      "https://en.wikipedia.org/wiki/Suya"
    ],
    signals: ["main"]
  },
  {
    id: "ng-zobo",
    title: "Zobo Drink",
    cuisine: "Nigerian",
    countryIso: "NG",
    summary:
      "Hibiscus infusion steeped with ginger, cloves, and citrus, chilled for a tart, ruby-red drink.",
    history:
      "Hibiscus beverages are common across West Africa; Nigerian zobo adds spices for wellness and festive gatherings.",
    recipeUrl: "https://worldfood.guide/dish/zobo/",
    sources: [
      "https://worldfood.guide/dish/zobo/",
      "https://en.wikipedia.org/wiki/Hibiscus_tea"
    ],
    signals: ["drink", "vegetarian"]
  },
  {
    id: "et-doro-wat",
    title: "Doro Wat with Injera",
    cuisine: "Ethiopian",
    countryIso: "ET",
    summary:
      "Berbere-spiced chicken stew simmered with onions, niter kibbeh, and eggs, served with sour injera flatbread.",
    history:
      "Staple of Ethiopian feasts, prepared slowly for holidays like Meskel and Timkat, symbolising communal dining.",
    recipeUrl: "https://www.nationaldishes.org/ethiopia/doro-wat/",
    sources: [
      "https://www.nationaldishes.org/ethiopia/doro-wat/",
      "https://en.wikipedia.org/wiki/Doro_wat"
    ],
    signals: ["main"]
  },
  {
    id: "et-shiro",
    title: "Shiro Wat",
    cuisine: "Ethiopian",
    countryIso: "ET",
    summary:
      "Silky roasted chickpea stew cooked with garlic, onions, and berbere, scooped with injera.",
    history:
      "A fasting-friendly dish eaten during Orthodox fasting periods, offering protein-rich comfort without meat.",
    recipeUrl: "https://worldfood.guide/dish/shiro/",
    sources: [
      "https://worldfood.guide/dish/shiro/",
      "https://en.wikipedia.org/wiki/Shiro_(food)"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "et-tej",
    title: "Tej Honey Wine",
    cuisine: "Ethiopian",
    countryIso: "ET",
    summary:
      "Home-fermented honey wine infused with gesho leaves, poured from a rounded berele flask.",
    history:
      "Ethiopia’s traditional mead dating back centuries, consumed during celebrations and served in tej houses called messob.",
    recipeUrl: "https://en.wikipedia.org/wiki/Tej_(drink)",
    sources: [
      "https://en.wikipedia.org/wiki/Tej_(drink)",
      "https://www.nationaldishes.org/ethiopia/tej/"
    ],
    signals: ["drink"]
  },
  {
    id: "pe-ceviche",
    title: "Peruvian Ceviche",
    cuisine: "Peruvian",
    countryIso: "PE",
    summary:
      "Fresh fish cured in lime juice with ají limo, red onions, cilantro, and served with choclo and sweet potato.",
    history:
      "Declared part of Peru’s national heritage; combines Indigenous preparations with citrus introduced by Spanish settlers.",
    recipeUrl: "https://www.nationaldishes.org/peru/ceviche/",
    sources: [
      "https://www.nationaldishes.org/peru/ceviche/",
      "https://en.wikipedia.org/wiki/Ceviche"
    ],
    signals: ["main", "gluten-free"]
  },
  {
    id: "pe-lomo-saltado",
    title: "Lomo Saltado",
    cuisine: "Peruvian",
    countryIso: "PE",
    summary:
      "Wok-seared beef with onions, tomatoes, soy, and vinegar, served over fries with rice reflecting Chinese-Peruvian fusion.",
    history:
      "Arises from chifa cuisine; Cantonese immigrants blended stir-fry technique with local ingredients in the late 19th century.",
    recipeUrl: "https://worldfood.guide/dish/lomo-saltado/",
    sources: [
      "https://worldfood.guide/dish/lomo-saltado/",
      "https://en.wikipedia.org/wiki/Lomo_saltado"
    ],
    signals: ["main"]
  },
  {
    id: "pe-pisco-sour",
    title: "Pisco Sour",
    cuisine: "Peruvian",
    countryIso: "PE",
    summary:
      "Pisco brandy shaken with lime juice, simple syrup, egg white, and bitters for a frothy aperitif.",
    history:
      "Created in Lima’s Morris Bar in the 1910s, the cocktail now symbolises Peru’s national spirit.",
    recipeUrl: "https://www.nationaldishes.org/peru/pisco-sour/",
    sources: [
      "https://www.nationaldishes.org/peru/pisco-sour/",
      "https://en.wikipedia.org/wiki/Pisco_Sour"
    ],
    signals: ["drink"]
  },
  {
    id: "fr-cassoulet",
    title: "Cassoulet",
    cuisine: "French",
    countryIso: "FR",
    summary:
      "Slow-cooked white beans with duck confit, pork, and garlic sausage baked with a crackling crust.",
    history:
      "Originated in the town of Castelnaudary; legend links it to communal cooking during the Hundred Years’ War.",
    recipeUrl: "https://worldfood.guide/dish/cassoulet/",
    sources: [
      "https://worldfood.guide/dish/cassoulet/",
      "https://en.wikipedia.org/wiki/Cassoulet"
    ],
    signals: ["main"]
  },
  {
    id: "fr-ratatouille",
    title: "Ratatouille",
    cuisine: "French",
    countryIso: "FR",
    summary:
      "Provencal stew of eggplant, zucchini, peppers, and tomatoes simmered with herbs de Provence.",
    history:
      "Hails from Nice as a rural summer vegetable dish; modern presentations layer finely sliced produce for elegance.",
    recipeUrl: "https://www.nationaldishes.org/france/ratatouille/",
    sources: [
      "https://www.nationaldishes.org/france/ratatouille/",
      "https://en.wikipedia.org/wiki/Ratatouille"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "fr-creme-brulee",
    title: "Crème Brûlée",
    cuisine: "French",
    countryIso: "FR",
    summary:
      "Silky vanilla custard topped with caramelised sugar glass served in a shallow ramekin.",
    history:
      "First recorded in a 1691 French cookbook; popularised in Parisian cafés as a show-stopping dessert.",
    recipeUrl: "https://www.nationaldishes.org/france/creme-brulee/",
    sources: [
      "https://www.nationaldishes.org/france/creme-brulee/",
      "https://en.wikipedia.org/wiki/Crème_brûlée"
    ],
    signals: ["dessert"]
  },
  {
    id: "ma-tagine",
    title: "Lamb Tagine",
    cuisine: "Moroccan",
    countryIso: "MA",
    summary:
      "Slow-braised lamb with preserved lemons, olives, and saffron cooked in a conical clay pot.",
    history:
      "Tagines trace to Berber cooking; flavours evolved with Moorish, Andalusian, and spice-route influences.",
    recipeUrl: "https://www.nationaldishes.org/morocco/lamb-tagine/",
    sources: [
      "https://www.nationaldishes.org/morocco/lamb-tagine/",
      "https://en.wikipedia.org/wiki/Tagine"
    ],
    signals: ["main"]
  },
  {
    id: "ma-pastilla",
    title: "Chicken Pastilla",
    cuisine: "Moroccan",
    countryIso: "MA",
    summary:
      "Flaky warqa pastry layered with spiced chicken, almonds, and cinnamon sugar dusted on top.",
    history:
      "A festive Fassi dish once made with squab; now a centrepiece for weddings and celebrations.",
    recipeUrl: "https://worldfood.guide/dish/bastilla/",
    sources: [
      "https://worldfood.guide/dish/bastilla/",
      "https://en.wikipedia.org/wiki/Bastilla"
    ],
    signals: ["main"]
  },
  {
    id: "ma-mint-tea",
    title: "Maghrebi Mint Tea",
    cuisine: "Moroccan",
    countryIso: "MA",
    summary:
      "Gunpowder green tea brewed with fresh spearmint and sugar, poured from height to aerate.",
    history:
      "Introduced by British merchants in the 19th century; ritual tea service symbolises hospitality across Morocco.",
    recipeUrl: "https://worldfood.guide/dish/moroccan-mint-tea/",
    sources: [
      "https://worldfood.guide/dish/moroccan-mint-tea/",
      "https://en.wikipedia.org/wiki/Maghrebi_mint_tea"
    ],
    signals: ["drink", "vegetarian"]
  },
  {
    id: "us-clam-chowder",
    title: "New England Clam Chowder",
    cuisine: "American",
    countryIso: "US",
    summary:
      "Creamy soup with clams, potatoes, onions, and salt pork served with oyster crackers.",
    history:
      "Cod fishermen and coastal communities refined chowder in the 18th century; Boston popularised the cream-based style.",
    recipeUrl: "https://www.nationaldishes.org/united-states/new-england-clam-chowder/",
    sources: [
      "https://www.nationaldishes.org/united-states/new-england-clam-chowder/",
      "https://en.wikipedia.org/wiki/Clam_chowder"
    ],
    signals: ["main"]
  },
  {
    id: "us-buffalo-wings",
    title: "Buffalo Wings",
    cuisine: "American",
    countryIso: "US",
    summary:
      "Deep-fried chicken wings tossed in cayenne vinegar sauce, served with celery and blue cheese dressing.",
    history:
      "Created at Anchor Bar in Buffalo, New York in 1964; became a staple bar snack across the United States.",
    recipeUrl: "https://worldfood.guide/dish/buffalo_wings/",
    sources: [
      "https://worldfood.guide/dish/buffalo_wings/",
      "https://en.wikipedia.org/wiki/Buffalo_wing"
    ],
    signals: ["main"]
  },
  {
    id: "us-key-lime-pie",
    title: "Key Lime Pie",
    cuisine: "American",
    countryIso: "US",
    summary:
      "Tangy custard pie made with Key lime juice, condensed milk, and graham cracker crust topped with cream.",
    history:
      "Originated in the Florida Keys in the late 1800s where refrigeration was rare and condensed milk was common.",
    recipeUrl: "https://www.nationaldishes.org/united-states/key-lime-pie/",
    sources: [
      "https://www.nationaldishes.org/united-states/key-lime-pie/",
      "https://en.wikipedia.org/wiki/Key_lime_pie"
    ],
    signals: ["dessert"]
  },
  // Batch 1: Europe - United Kingdom (4 dishes)
  {
    id: "gb-fish-and-chips",
    title: "Fish and Chips",
    cuisine: "British",
    countryIso: "GB",
    summary:
      "Battered cod or haddock fried crisp, served with thick-cut chips, mushy peas, and malt vinegar.",
    history:
      "Became a working-class staple in Victorian England, combining fried fish from Jewish immigrants with potato chips.",
    recipeUrl: "https://www.nationaldishes.org/united-kingdom/fish-and-chips/",
    sources: [
      "https://www.nationaldishes.org/united-kingdom/fish-and-chips/",
      "https://en.wikipedia.org/wiki/Fish_and_chips"
    ],
    signals: ["main"]
  },
  {
    id: "gb-sunday-roast",
    title: "Sunday Roast",
    cuisine: "British",
    countryIso: "GB",
    summary:
      "Roasted beef or lamb with Yorkshire pudding, roast potatoes, seasonal veg, and rich gravy.",
    history:
      "Rooted in medieval tradition of families gathering after church for a hearty communal meal.",
    recipeUrl: "https://www.nationaldishes.org/united-kingdom/sunday-roast/",
    sources: [
      "https://www.nationaldishes.org/united-kingdom/sunday-roast/",
      "https://en.wikipedia.org/wiki/Sunday_roast"
    ],
    signals: ["main"]
  },
  {
    id: "gb-afternoon-tea",
    title: "Afternoon Tea",
    cuisine: "British",
    countryIso: "GB",
    summary:
      "Tiered service of finger sandwiches, scones with clotted cream and jam, and pastries with tea.",
    history:
      "Popularised by the Duchess of Bedford in the 1840s as a light meal to bridge lunch and dinner.",
    recipeUrl: "https://www.nationaldishes.org/united-kingdom/afternoon-tea/",
    sources: [
      "https://www.nationaldishes.org/united-kingdom/afternoon-tea/",
      "https://en.wikipedia.org/wiki/Tea_(meal)"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "gb-shepherds-pie",
    title: "Shepherd's Pie",
    cuisine: "British",
    countryIso: "GB",
    summary:
      "Ground lamb cooked with onions and carrots, topped with creamy mashed potatoes and baked golden.",
    history:
      "Thrifty cottage cooking from the 18th century, using leftover roast meat beneath a potato crust.",
    recipeUrl: "https://www.nationaldishes.org/united-kingdom/shepherds-pie/",
    sources: [
      "https://www.nationaldishes.org/united-kingdom/shepherds-pie/",
      "https://en.wikipedia.org/wiki/Shepherd%27s_pie"
    ],
    signals: ["main"]
  },
  // Germany (4 dishes)
  {
    id: "de-bratwurst",
    title: "Bratwurst",
    cuisine: "German",
    countryIso: "DE",
    summary:
      "Grilled pork sausage seasoned with marjoram, served in a roll with mustard or sauerkraut.",
    history:
      "Dating back to 14th-century Franconia, each region developed its own bratwurst style and spice blend.",
    recipeUrl: "https://www.nationaldishes.org/germany/bratwurst/",
    sources: [
      "https://www.nationaldishes.org/germany/bratwurst/",
      "https://en.wikipedia.org/wiki/Bratwurst"
    ],
    signals: ["main"]
  },
  {
    id: "de-schnitzel",
    title: "Wiener Schnitzel",
    cuisine: "German",
    countryIso: "DE",
    summary:
      "Breaded veal cutlet fried until golden, traditionally served with lemon wedges and potato salad.",
    history:
      "Popularised in Vienna and adopted across Germany; the classic version uses veal pounded thin.",
    recipeUrl: "https://www.nationaldishes.org/germany/schnitzel/",
    sources: [
      "https://www.nationaldishes.org/germany/schnitzel/",
      "https://en.wikipedia.org/wiki/Schnitzel"
    ],
    signals: ["main"]
  },
  {
    id: "de-pretzel",
    title: "Pretzel (Brezel)",
    cuisine: "German",
    countryIso: "DE",
    summary:
      "Twisted bread with chewy crust, sprinkled with coarse salt and often dipped in lye before baking.",
    history:
      "Medieval monks created the twisted shape to resemble arms crossed in prayer; became a Bavarian icon.",
    recipeUrl: "https://www.nationaldishes.org/germany/pretzel/",
    sources: [
      "https://www.nationaldishes.org/germany/pretzel/",
      "https://en.wikipedia.org/wiki/Pretzel"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "de-black-forest-cake",
    title: "Black Forest Cake",
    cuisine: "German",
    countryIso: "DE",
    summary:
      "Chocolate sponge layered with cherries and whipped cream, finished with chocolate shavings.",
    history:
      "Named after the Black Forest region known for sour cherries and kirsch liqueur used in the cake.",
    recipeUrl: "https://www.nationaldishes.org/germany/black-forest-cake/",
    sources: [
      "https://www.nationaldishes.org/germany/black-forest-cake/",
      "https://en.wikipedia.org/wiki/Black_Forest_gateau"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Greece (5 dishes)
  {
    id: "gr-moussaka",
    title: "Moussaka",
    cuisine: "Greek",
    countryIso: "GR",
    summary:
      "Layered eggplant, spiced ground meat, and béchamel sauce baked until golden and bubbling.",
    history:
      "Modern form created in the 1920s by chef Nikolas Tselementes, blending Ottoman and French techniques.",
    recipeUrl: "https://www.nationaldishes.org/greece/moussaka/",
    sources: [
      "https://www.nationaldishes.org/greece/moussaka/",
      "https://en.wikipedia.org/wiki/Moussaka"
    ],
    signals: ["main"]
  },
  {
    id: "gr-souvlaki",
    title: "Souvlaki",
    cuisine: "Greek",
    countryIso: "GR",
    summary:
      "Marinated pork or chicken skewers grilled over charcoal, served with pita, tomato, and tzatziki.",
    history:
      "Ancient Greeks enjoyed spit-roasted meat; modern souvlaki emerged in Athens in the 1950s.",
    recipeUrl: "https://www.nationaldishes.org/greece/souvlaki/",
    sources: [
      "https://www.nationaldishes.org/greece/souvlaki/",
      "https://en.wikipedia.org/wiki/Souvlaki"
    ],
    signals: ["main"]
  },
  {
    id: "gr-greek-salad",
    title: "Greek Salad (Horiatiki)",
    cuisine: "Greek",
    countryIso: "GR",
    summary:
      "Tomatoes, cucumbers, onions, olives, and feta drizzled with olive oil and oregano—no lettuce.",
    history:
      "Village salad showcasing fresh summer produce; feta and olive oil reflect Greece's agricultural heritage.",
    recipeUrl: "https://www.nationaldishes.org/greece/greek-salad/",
    sources: [
      "https://www.nationaldishes.org/greece/greek-salad/",
      "https://en.wikipedia.org/wiki/Greek_salad"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "gr-spanakopita",
    title: "Spanakopita",
    cuisine: "Greek",
    countryIso: "GR",
    summary:
      "Spinach and feta wrapped in crispy phyllo pastry, seasoned with dill and nutmeg.",
    history:
      "A staple of Greek tavernas, combining Ottoman-era phyllo techniques with local greens.",
    recipeUrl: "https://www.nationaldishes.org/greece/spanakopita/",
    sources: [
      "https://www.nationaldishes.org/greece/spanakopita/",
      "https://en.wikipedia.org/wiki/Spanakopita"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "gr-baklava",
    title: "Baklava",
    cuisine: "Greek",
    countryIso: "GR",
    summary:
      "Layers of phyllo with chopped nuts, soaked in honey syrup flavoured with cinnamon and clove.",
    history:
      "Ottoman dessert adapted across Greece, each region adding local nuts and honey styles.",
    recipeUrl: "https://www.nationaldishes.org/greece/baklava/",
    sources: [
      "https://www.nationaldishes.org/greece/baklava/",
      "https://en.wikipedia.org/wiki/Baklava"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Portugal (4 dishes)
  {
    id: "pt-bacalhau",
    title: "Bacalhau à Brás",
    cuisine: "Portuguese",
    countryIso: "PT",
    summary:
      "Shredded salt cod mixed with fried potatoes, onions, and scrambled eggs, topped with parsley.",
    history:
      "Cod preserved with salt enabled long ocean voyages; this Lisbon dish became a national comfort food.",
    recipeUrl: "https://www.nationaldishes.org/portugal/bacalhau-a-bras/",
    sources: [
      "https://www.nationaldishes.org/portugal/bacalhau-a-bras/",
      "https://en.wikipedia.org/wiki/Bacalhau_%C3%A0_Br%C3%A1s"
    ],
    signals: ["main"]
  },
  {
    id: "pt-pasteis-de-nata",
    title: "Pastéis de Nata",
    cuisine: "Portuguese",
    countryIso: "PT",
    summary:
      "Custard tarts with flaky pastry and caramelised tops, dusted with cinnamon.",
    history:
      "Created by monks at Jerónimos Monastery in Belém before the 1820s; recipe remains closely guarded.",
    recipeUrl: "https://www.nationaldishes.org/portugal/pasteis-de-nata/",
    sources: [
      "https://www.nationaldishes.org/portugal/pasteis-de-nata/",
      "https://en.wikipedia.org/wiki/Pastel_de_nata"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "pt-caldo-verde",
    title: "Caldo Verde",
    cuisine: "Portuguese",
    countryIso: "PT",
    summary:
      "Kale and potato soup with chorizo slices, drizzled with olive oil and served with rustic bread.",
    history:
      "Originated in northern Minho province; a peasant soup now celebrated at festivals nationwide.",
    recipeUrl: "https://www.nationaldishes.org/portugal/caldo-verde/",
    sources: [
      "https://www.nationaldishes.org/portugal/caldo-verde/",
      "https://en.wikipedia.org/wiki/Caldo_verde"
    ],
    signals: ["main"]
  },
  {
    id: "pt-piri-piri-chicken",
    title: "Piri Piri Chicken",
    cuisine: "Portuguese",
    countryIso: "PT",
    summary:
      "Grilled chicken basted with fiery piri piri chilli marinade, served with rice or fries.",
    history:
      "African bird's eye chillies brought from Mozambique became a Portuguese grilling tradition.",
    recipeUrl: "https://www.nationaldishes.org/portugal/piri-piri-chicken/",
    sources: [
      "https://www.nationaldishes.org/portugal/piri-piri-chicken/",
      "https://en.wikipedia.org/wiki/Piri_piri"
    ],
    signals: ["main", "spicy"]
  },
  // Poland (4 dishes)
  {
    id: "pl-pierogi",
    title: "Pierogi",
    cuisine: "Polish",
    countryIso: "PL",
    summary:
      "Dumplings filled with potato, cheese, meat, or fruit, boiled and optionally pan-fried.",
    history:
      "Brought to Poland via trade routes in the 13th century; fillings vary by region and season.",
    recipeUrl: "https://www.nationaldishes.org/poland/pierogi/",
    sources: [
      "https://www.nationaldishes.org/poland/pierogi/",
      "https://en.wikipedia.org/wiki/Pierogi"
    ],
    signals: ["main"]
  },
  {
    id: "pl-bigos",
    title: "Bigos (Hunter's Stew)",
    cuisine: "Polish",
    countryIso: "PL",
    summary:
      "Sauerkraut and cabbage stewed with chunks of pork, sausage, mushrooms, and prunes.",
    history:
      "Poland's national dish, slow-cooked over days; improved flavour made it ideal for hunting expeditions.",
    recipeUrl: "https://www.nationaldishes.org/poland/bigos/",
    sources: [
      "https://www.nationaldishes.org/poland/bigos/",
      "https://en.wikipedia.org/wiki/Bigos"
    ],
    signals: ["main"]
  },
  {
    id: "pl-zurek",
    title: "Żurek (Sour Rye Soup)",
    cuisine: "Polish",
    countryIso: "PL",
    summary:
      "Fermented rye soup with sausage, hard-boiled eggs, and potatoes, often served in a bread bowl.",
    history:
      "Traditional Easter dish; sour starter reflects medieval preservation techniques.",
    recipeUrl: "https://www.nationaldishes.org/poland/zurek/",
    sources: [
      "https://www.nationaldishes.org/poland/zurek/",
      "https://en.wikipedia.org/wiki/%C5%BBurek"
    ],
    signals: ["main"]
  },
  {
    id: "pl-paczki",
    title: "Pączki",
    cuisine: "Polish",
    countryIso: "PL",
    summary:
      "Deep-fried doughnuts filled with rose hip jam or custard, dusted with powdered sugar.",
    history:
      "Eaten on Fat Thursday before Lent; tradition dates back to the Middle Ages.",
    recipeUrl: "https://www.nationaldishes.org/poland/paczki/",
    sources: [
      "https://www.nationaldishes.org/poland/paczki/",
      "https://en.wikipedia.org/wiki/P%C4%85czki"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Netherlands (4 dishes)
  {
    id: "nl-stroopwafel",
    title: "Stroopwafel",
    cuisine: "Dutch",
    countryIso: "NL",
    summary:
      "Two thin waffle cookies sandwiching caramel syrup, warmed over a coffee cup for softness.",
    history:
      "Created in Gouda in the late 18th century, using leftover dough and syrup from bakeries.",
    recipeUrl: "https://www.nationaldishes.org/netherlands/stroopwafel/",
    sources: [
      "https://www.nationaldishes.org/netherlands/stroopwafel/",
      "https://en.wikipedia.org/wiki/Stroopwafel"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "nl-bitterballen",
    title: "Bitterballen",
    cuisine: "Dutch",
    countryIso: "NL",
    summary:
      "Fried meatballs with creamy beef ragout centre, served with mustard in brown pubs.",
    history:
      "Traditional bar snack dating to the 17th century; pair perfectly with Dutch beer.",
    recipeUrl: "https://www.nationaldishes.org/netherlands/bitterballen/",
    sources: [
      "https://www.nationaldishes.org/netherlands/bitterballen/",
      "https://en.wikipedia.org/wiki/Bitterballen"
    ],
    signals: ["appetizer"]
  },
  {
    id: "nl-stamppot",
    title: "Stamppot",
    cuisine: "Dutch",
    countryIso: "NL",
    summary:
      "Mashed potatoes mixed with kale or sauerkraut, served with smoked sausage and gravy.",
    history:
      "Hearty winter dish tied to the Eighty Years' War; celebrated on October 3rd in Leiden.",
    recipeUrl: "https://www.nationaldishes.org/netherlands/stamppot/",
    sources: [
      "https://www.nationaldishes.org/netherlands/stamppot/",
      "https://en.wikipedia.org/wiki/Stamppot"
    ],
    signals: ["main"]
  },
  {
    id: "nl-poffertjes",
    title: "Poffertjes",
    cuisine: "Dutch",
    countryIso: "NL",
    summary:
      "Mini fluffy pancakes cooked in a special pan, served with butter and powdered sugar.",
    history:
      "Buckwheat-based treat from Catholic monasteries, now a beloved market and fair snack.",
    recipeUrl: "https://www.nationaldishes.org/netherlands/poffertjes/",
    sources: [
      "https://www.nationaldishes.org/netherlands/poffertjes/",
      "https://en.wikipedia.org/wiki/Poffertjes"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Belgium (4 dishes)
  {
    id: "be-moules-frites",
    title: "Moules-Frites",
    cuisine: "Belgian",
    countryIso: "BE",
    summary:
      "Steamed mussels in white wine, garlic, and herbs, served with crispy Belgian fries.",
    history:
      "Originated in coastal taverns; became Belgium's unofficial national dish by the 20th century.",
    recipeUrl: "https://www.nationaldishes.org/belgium/moules-frites/",
    sources: [
      "https://www.nationaldishes.org/belgium/moules-frites/",
      "https://en.wikipedia.org/wiki/Moules-frites"
    ],
    signals: ["main"]
  },
  {
    id: "be-belgian-waffles",
    title: "Belgian Waffles (Gaufres)",
    cuisine: "Belgian",
    countryIso: "BE",
    summary:
      "Light, crispy waffles with deep pockets, topped with whipped cream, fruit, or chocolate.",
    history:
      "Brussels waffle gained fame at the 1958 World's Fair; Liège variant is denser with pearl sugar.",
    recipeUrl: "https://www.nationaldishes.org/belgium/belgian-waffles/",
    sources: [
      "https://www.nationaldishes.org/belgium/belgian-waffles/",
      "https://en.wikipedia.org/wiki/Belgian_waffle"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "be-carbonnade-flamande",
    title: "Carbonnade Flamande",
    cuisine: "Belgian",
    countryIso: "BE",
    summary:
      "Beef stewed in Belgian dark beer with onions and mustard, served with bread or fries.",
    history:
      "Flemish tavern staple since medieval times; beer adds depth instead of wine.",
    recipeUrl: "https://www.nationaldishes.org/belgium/carbonnade-flamande/",
    sources: [
      "https://www.nationaldishes.org/belgium/carbonnade-flamande/",
      "https://en.wikipedia.org/wiki/Carbonnade_flamande"
    ],
    signals: ["main"]
  },
  {
    id: "be-speculoos",
    title: "Speculoos Cookies",
    cuisine: "Belgian",
    countryIso: "BE",
    summary:
      "Spiced shortbread cookies with cinnamon and nutmeg, traditionally baked for St. Nicholas Day.",
    history:
      "Dates to the 17th century; moulded designs depict religious or folk motifs.",
    recipeUrl: "https://www.nationaldishes.org/belgium/speculoos/",
    sources: [
      "https://www.nationaldishes.org/belgium/speculoos/",
      "https://en.wikipedia.org/wiki/Speculaas"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Sweden (4 dishes)
  {
    id: "se-swedish-meatballs",
    title: "Swedish Meatballs (Köttbullar)",
    cuisine: "Swedish",
    countryIso: "SE",
    summary:
      "Small pork and beef meatballs in creamy gravy, served with lingonberry jam and potatoes.",
    history:
      "Introduced from Turkey by King Charles XII in the 1700s; now a Swedish icon.",
    recipeUrl: "https://www.nationaldishes.org/sweden/swedish-meatballs/",
    sources: [
      "https://www.nationaldishes.org/sweden/swedish-meatballs/",
      "https://en.wikipedia.org/wiki/Swedish_meatballs"
    ],
    signals: ["main"]
  },
  {
    id: "se-gravlax",
    title: "Gravlax",
    cuisine: "Swedish",
    countryIso: "SE",
    summary:
      "Cured salmon with dill, sugar, and salt, sliced thin and served with mustard-dill sauce.",
    history:
      "Vikings buried salmon in sand to ferment; modern version uses refrigeration and fresh dill.",
    recipeUrl: "https://www.nationaldishes.org/sweden/gravlax/",
    sources: [
      "https://www.nationaldishes.org/sweden/gravlax/",
      "https://en.wikipedia.org/wiki/Gravlax"
    ],
    signals: ["appetizer"]
  },
  {
    id: "se-cinnamon-buns",
    title: "Cinnamon Buns (Kanelbullar)",
    cuisine: "Swedish",
    countryIso: "SE",
    summary:
      "Soft cardamom-spiced buns rolled with cinnamon sugar, central to Swedish fika culture.",
    history:
      "Became popular in the 1920s; Sweden celebrates Cinnamon Bun Day every October 4th.",
    recipeUrl: "https://www.nationaldishes.org/sweden/cinnamon-buns/",
    sources: [
      "https://www.nationaldishes.org/sweden/cinnamon-buns/",
      "https://en.wikipedia.org/wiki/Cinnamon_roll#Sweden"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "se-pickled-herring",
    title: "Pickled Herring (Inlagd Sill)",
    cuisine: "Swedish",
    countryIso: "SE",
    summary:
      "Herring marinated in vinegar with onions, spices, and dill, a staple of smörgåsbord spreads.",
    history:
      "Preservation method from coastal traditions; essential for Midsummer and Christmas feasts.",
    recipeUrl: "https://www.nationaldishes.org/sweden/pickled-herring/",
    sources: [
      "https://www.nationaldishes.org/sweden/pickled-herring/",
      "https://en.wikipedia.org/wiki/Pickled_herring"
    ],
    signals: ["appetizer"]
  },
  // Norway (4 dishes)
  {
    id: "no-salmon",
    title: "Norwegian Salmon",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Atlantic salmon grilled, smoked, or cured, showcasing Norway's fjord aquaculture heritage.",
    history:
      "Norway pioneered salmon farming in the 1960s; wild Atlantic salmon has been prized for centuries.",
    recipeUrl: "https://www.nationaldishes.org/norway/salmon/",
    sources: [
      "https://www.nationaldishes.org/norway/salmon/",
      "https://en.wikipedia.org/wiki/Salmon_as_food"
    ],
    signals: ["main"]
  },
  {
    id: "no-brunost",
    title: "Brunost (Brown Cheese)",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Caramelised whey cheese with sweet, fudgy flavour, sliced thin on bread or waffles.",
    history:
      "Created in the 1860s by Anne Hov; became a Norwegian breakfast staple and cultural icon.",
    recipeUrl: "https://www.nationaldishes.org/norway/brunost/",
    sources: [
      "https://www.nationaldishes.org/norway/brunost/",
      "https://en.wikipedia.org/wiki/Brunost"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "no-farikal",
    title: "Fårikål (Lamb and Cabbage Stew)",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Mutton and cabbage slow-cooked with peppercorns, served with potatoes and autumn tradition.",
    history:
      "Norway's national dish, tied to September harvest; simple ingredients reflect rural thrift.",
    recipeUrl: "https://www.nationaldishes.org/norway/farikal/",
    sources: [
      "https://www.nationaldishes.org/norway/farikal/",
      "https://en.wikipedia.org/wiki/F%C3%A5rik%C3%A5l"
    ],
    signals: ["main"]
  },
  {
    id: "no-krumkake",
    title: "Krumkake",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Delicate cone-shaped waffle cookies, often filled with whipped cream for Christmas celebrations.",
    history:
      "Traditional Christmas treat dating to the 16th century; patterns pressed into the waffle hold family significance.",
    recipeUrl: "https://www.nationaldishes.org/norway/krumkake/",
    sources: [
      "https://www.nationaldishes.org/norway/krumkake/",
      "https://en.wikipedia.org/wiki/Krumkake"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Denmark (4 dishes)
  {
    id: "dk-smorrebrod",
    title: "Smørrebrød",
    cuisine: "Danish",
    countryIso: "DK",
    summary:
      "Open-faced rye bread sandwiches topped with pickled herring, roast beef, or shrimp salad.",
    history:
      "Workmen's lunch in the 1800s evolved into gourmet art; Copenhagen restaurants showcase elaborate versions.",
    recipeUrl: "https://www.nationaldishes.org/denmark/smorrebrod/",
    sources: [
      "https://www.nationaldishes.org/denmark/smorrebrod/",
      "https://en.wikipedia.org/wiki/Sm%C3%B8rrebr%C3%B8d"
    ],
    signals: ["main"]
  },
  {
    id: "dk-danish-pastry",
    title: "Danish Pastry (Wienerbrød)",
    cuisine: "Danish",
    countryIso: "DK",
    summary:
      "Flaky laminated pastry filled with custard, fruit, or marzipan, twisted into spirals.",
    history:
      "Viennese bakers brought the technique during a strike in 1850; Danes perfected it.",
    recipeUrl: "https://www.nationaldishes.org/denmark/danish-pastry/",
    sources: [
      "https://www.nationaldishes.org/denmark/danish-pastry/",
      "https://en.wikipedia.org/wiki/Danish_pastry"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "dk-frikadeller",
    title: "Frikadeller",
    cuisine: "Danish",
    countryIso: "DK",
    summary:
      "Pan-fried pork meatballs with onions and herbs, served with potatoes and red cabbage.",
    history:
      "Borrowed from German cuisine in the 19th century; became a Danish comfort food staple.",
    recipeUrl: "https://www.nationaldishes.org/denmark/frikadeller/",
    sources: [
      "https://www.nationaldishes.org/denmark/frikadeller/",
      "https://en.wikipedia.org/wiki/Frikadeller"
    ],
    signals: ["main"]
  },
  {
    id: "dk-aebleskiver",
    title: "Æbleskiver",
    cuisine: "Danish",
    countryIso: "DK",
    summary:
      "Spherical pancakes cooked in a special pan, dusted with powdered sugar and served with jam.",
    history:
      "Traditional Christmas treat; name means 'apple slices' though modern versions rarely include apples.",
    recipeUrl: "https://www.nationaldishes.org/denmark/aebleskiver/",
    sources: [
      "https://www.nationaldishes.org/denmark/aebleskiver/",
      "https://en.wikipedia.org/wiki/%C3%86bleskiver"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Finland (4 dishes)
  {
    id: "fi-karjalanpiirakka",
    title: "Karjalanpiirakka (Karelian Pastry)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Rye crust filled with rice porridge, topped with egg butter spread.",
    history:
      "Originated in Karelia region; refugees spread the recipe across Finland in the 20th century.",
    recipeUrl: "https://www.nationaldishes.org/finland/karjalanpiirakka/",
    sources: [
      "https://www.nationaldishes.org/finland/karjalanpiirakka/",
      "https://en.wikipedia.org/wiki/Karelian_pasty"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "fi-reindeer-stew",
    title: "Reindeer Stew (Poronkäristys)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Sautéed reindeer meat in creamy sauce, served with mashed potatoes and lingonberries.",
    history:
      "Traditional Sami dish from Lapland; reindeer herding remains central to northern culture.",
    recipeUrl: "https://www.nationaldishes.org/finland/reindeer-stew/",
    sources: [
      "https://www.nationaldishes.org/finland/reindeer-stew/",
      "https://en.wikipedia.org/wiki/Saut%C3%A9ed_reindeer"
    ],
    signals: ["main"]
  },
  {
    id: "fi-salmon-soup",
    title: "Salmon Soup (Lohikeitto)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Creamy soup with salmon, potatoes, leeks, and dill, a coastal comfort classic.",
    history:
      "Reflects Finland's lake and Baltic traditions; simple ingredients emphasise fresh fish.",
    recipeUrl: "https://www.nationaldishes.org/finland/salmon-soup/",
    sources: [
      "https://www.nationaldishes.org/finland/salmon-soup/",
      "https://en.wikipedia.org/wiki/Lohikeitto"
    ],
    signals: ["main"]
  },
  {
    id: "fi-korvapuusti",
    title: "Korvapuusti (Cinnamon Bun)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Cardamom-spiced bun with cinnamon filling, folded into a distinctive ear shape.",
    history:
      "Name means 'slap on the ear'; became popular in Finnish coffee culture in the 20th century.",
    recipeUrl: "https://www.nationaldishes.org/finland/korvapuusti/",
    sources: [
      "https://www.nationaldishes.org/finland/korvapuusti/",
      "https://en.wikipedia.org/wiki/Cinnamon_roll#Finland"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Austria (4 dishes)
  {
    id: "at-wiener-schnitzel",
    title: "Wiener Schnitzel",
    cuisine: "Austrian",
    countryIso: "AT",
    summary:
      "Thin veal cutlet breaded and fried golden, served with lemon and potato salad.",
    history:
      "Documented in Vienna in 1831; possibly inspired by Milanese cotoletta brought by Field Marshal Radetzky.",
    recipeUrl: "https://www.nationaldishes.org/austria/wiener-schnitzel/",
    sources: [
      "https://www.nationaldishes.org/austria/wiener-schnitzel/",
      "https://en.wikipedia.org/wiki/Wiener_schnitzel"
    ],
    signals: ["main"]
  },
  {
    id: "at-sachertorte",
    title: "Sachertorte",
    cuisine: "Austrian",
    countryIso: "AT",
    summary:
      "Dense chocolate cake with apricot jam layer, coated in dark chocolate glaze.",
    history:
      "Created by Franz Sacher for Prince Metternich in 1832; recipe dispute led to famous lawsuit.",
    recipeUrl: "https://www.nationaldishes.org/austria/sachertorte/",
    sources: [
      "https://www.nationaldishes.org/austria/sachertorte/",
      "https://en.wikipedia.org/wiki/Sachertorte"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "at-apfelstrudel",
    title: "Apfelstrudel (Apple Strudel)",
    cuisine: "Austrian",
    countryIso: "AT",
    summary:
      "Spiced apple filling wrapped in paper-thin pastry, dusted with powdered sugar.",
    history:
      "Habsburg adaptation of Turkish baklava techniques; became Vienna's signature dessert.",
    recipeUrl: "https://www.nationaldishes.org/austria/apfelstrudel/",
    sources: [
      "https://www.nationaldishes.org/austria/apfelstrudel/",
      "https://en.wikipedia.org/wiki/Apple_strudel"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "at-tafelspitz",
    title: "Tafelspitz",
    cuisine: "Austrian",
    countryIso: "AT",
    summary:
      "Boiled beef with root vegetables, served with horseradish and apple-horseradish sauce.",
    history:
      "Emperor Franz Joseph's favourite dish; defines Viennese boiled beef tradition.",
    recipeUrl: "https://www.nationaldishes.org/austria/tafelspitz/",
    sources: [
      "https://www.nationaldishes.org/austria/tafelspitz/",
      "https://en.wikipedia.org/wiki/Tafelspitz"
    ],
    signals: ["main"]
  },
  // Switzerland (4 dishes)
  {
    id: "ch-fondue",
    title: "Cheese Fondue",
    cuisine: "Swiss",
    countryIso: "CH",
    summary:
      "Melted Gruyère and Emmental cheese with white wine and kirsch, served with bread cubes.",
    history:
      "Alpine peasant dish from the 18th century; became Switzerland's national symbol in the 1930s.",
    recipeUrl: "https://www.nationaldishes.org/switzerland/cheese-fondue/",
    sources: [
      "https://www.nationaldishes.org/switzerland/cheese-fondue/",
      "https://en.wikipedia.org/wiki/Fondue"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ch-rosti",
    title: "Rösti",
    cuisine: "Swiss",
    countryIso: "CH",
    summary:
      "Grated potatoes fried into a crispy golden pancake, served as a side or main dish.",
    history:
      "Originated as Bernese farmer breakfast; now eaten across Switzerland with regional variations.",
    recipeUrl: "https://www.nationaldishes.org/switzerland/rosti/",
    sources: [
      "https://www.nationaldishes.org/switzerland/rosti/",
      "https://en.wikipedia.org/wiki/R%C3%B6sti"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ch-raclette",
    title: "Raclette",
    cuisine: "Swiss",
    countryIso: "CH",
    summary:
      "Melted cheese scraped over boiled potatoes, pickles, and onions.",
    history:
      "Valais shepherds melted cheese over open fires; modern raclette grills popularised the tradition.",
    recipeUrl: "https://www.nationaldishes.org/switzerland/raclette/",
    sources: [
      "https://www.nationaldishes.org/switzerland/raclette/",
      "https://en.wikipedia.org/wiki/Raclette"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ch-chocolate",
    title: "Swiss Chocolate",
    cuisine: "Swiss",
    countryIso: "CH",
    summary:
      "Smooth milk chocolate bars and pralines showcasing Swiss conching and tempering mastery.",
    history:
      "Daniel Peter invented milk chocolate in 1875; Swiss techniques set global standards.",
    recipeUrl: "https://www.nationaldishes.org/switzerland/chocolate/",
    sources: [
      "https://www.nationaldishes.org/switzerland/chocolate/",
      "https://en.wikipedia.org/wiki/Swiss_chocolate"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Czech Republic (4 dishes)
  {
    id: "cz-svickova",
    title: "Svíčková",
    cuisine: "Czech",
    countryIso: "CZ",
    summary:
      "Beef sirloin in creamy vegetable sauce with cranberries, lemon, and bread dumplings.",
    history:
      "Czech Sunday classic; sauce combines root vegetables puréed with cream for silky texture.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/svickova/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/svickova/",
      "https://en.wikipedia.org/wiki/Sv%C3%AD%C4%8Dkov%C3%A1"
    ],
    signals: ["main"]
  },
  {
    id: "cz-goulash",
    title: "Czech Goulash (Guláš)",
    cuisine: "Czech",
    countryIso: "CZ",
    summary:
      "Beef stewed with paprika, onions, and caraway, served with bread dumplings.",
    history:
      "Borrowed from Hungary in the 19th century; Czech version is brothier and less spicy.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/goulash/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/goulash/",
      "https://en.wikipedia.org/wiki/Goulash"
    ],
    signals: ["main"]
  },
  {
    id: "cz-pilsner",
    title: "Pilsner Beer",
    cuisine: "Czech",
    countryIso: "CZ",
    summary:
      "Golden lager with crisp hop bitterness, brewed in Pilsen since 1842.",
    history:
      "Invented when Bavarian brewer Josef Groll used soft water and Saaz hops to create pale lager.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/pilsner/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/pilsner/",
      "https://en.wikipedia.org/wiki/Pilsner"
    ],
    signals: ["drink"]
  },
  {
    id: "cz-trdelnik",
    title: "Trdelník",
    cuisine: "Czech",
    countryIso: "CZ",
    summary:
      "Spiral pastry rolled in cinnamon sugar, grilled over charcoal at markets.",
    history:
      "Originated in Transylvania; became popular tourist treat in Prague's Old Town.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/trdelnik/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/trdelnik/",
      "https://en.wikipedia.org/wiki/Trdeln%C3%ADk"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Hungary (4 dishes)
  {
    id: "hu-goulash",
    title: "Hungarian Goulash (Gulyás)",
    cuisine: "Hungarian",
    countryIso: "HU",
    summary:
      "Beef and vegetable soup rich with paprika, served as a hearty main course.",
    history:
      "Cowherd stew from the 9th century; paprika was added in the 18th century after Ottoman influence.",
    recipeUrl: "https://www.nationaldishes.org/hungary/goulash/",
    sources: [
      "https://www.nationaldishes.org/hungary/goulash/",
      "https://en.wikipedia.org/wiki/Goulash"
    ],
    signals: ["main"]
  },
  {
    id: "hu-langos",
    title: "Lángos",
    cuisine: "Hungarian",
    countryIso: "HU",
    summary:
      "Deep-fried flatbread topped with sour cream, cheese, and garlic.",
    history:
      "Originally baked in bread ovens; modern fried version became popular in the 20th century.",
    recipeUrl: "https://www.nationaldishes.org/hungary/langos/",
    sources: [
      "https://www.nationaldishes.org/hungary/langos/",
      "https://en.wikipedia.org/wiki/L%C3%A1ngos"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "hu-chimney-cake",
    title: "Chimney Cake (Kürtőskalács)",
    cuisine: "Hungarian",
    countryIso: "HU",
    summary:
      "Sweet spiral pastry roasted on a spit, coated with cinnamon sugar or nuts.",
    history:
      "Transylvanian specialty dating to medieval times; name refers to chimney-like shape.",
    recipeUrl: "https://www.nationaldishes.org/hungary/chimney-cake/",
    sources: [
      "https://www.nationaldishes.org/hungary/chimney-cake/",
      "https://en.wikipedia.org/wiki/K%C3%BCrt%C5%91skal%C3%A1cs"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "hu-chicken-paprikash",
    title: "Chicken Paprikash (Paprikás Csirke)",
    cuisine: "Hungarian",
    countryIso: "HU",
    summary:
      "Chicken braised in paprika sauce with sour cream, served over egg noodles.",
    history:
      "Classic Hungarian comfort food; paprika became central after Turks introduced peppers.",
    recipeUrl: "https://www.nationaldishes.org/hungary/chicken-paprikash/",
    sources: [
      "https://www.nationaldishes.org/hungary/chicken-paprikash/",
      "https://en.wikipedia.org/wiki/Chicken_paprikash"
    ],
    signals: ["main"]
  },
  // Romania (4 dishes)
  {
    id: "ro-sarmale",
    title: "Sarmale",
    cuisine: "Romanian",
    countryIso: "RO",
    summary:
      "Cabbage rolls stuffed with pork, rice, and herbs, simmered in tomato sauce.",
    history:
      "Ottoman influence; Romanian version uses pickled cabbage and smoked meat for depth.",
    recipeUrl: "https://www.nationaldishes.org/romania/sarmale/",
    sources: [
      "https://www.nationaldishes.org/romania/sarmale/",
      "https://en.wikipedia.org/wiki/Sarmale"
    ],
    signals: ["main"]
  },
  {
    id: "ro-mamaliga",
    title: "Mămăligă",
    cuisine: "Romanian",
    countryIso: "RO",
    summary:
      "Cornmeal porridge served with cheese, sour cream, or stews as a bread substitute.",
    history:
      "Became peasant staple in the 18th century when corn replaced millet; now served at celebrations.",
    recipeUrl: "https://www.nationaldishes.org/romania/mamaliga/",
    sources: [
      "https://www.nationaldishes.org/romania/mamaliga/",
      "https://en.wikipedia.org/wiki/M%C4%83m%C4%83lig%C4%83"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ro-mici",
    title: "Mici (Mititei)",
    cuisine: "Romanian",
    countryIso: "RO",
    summary:
      "Grilled skinless sausages seasoned with garlic, paprika, and black pepper.",
    history:
      "Created in 19th-century Bucharest when a tavern ran out of casings; became street food icon.",
    recipeUrl: "https://www.nationaldishes.org/romania/mici/",
    sources: [
      "https://www.nationaldishes.org/romania/mici/",
      "https://en.wikipedia.org/wiki/Mititei"
    ],
    signals: ["main"]
  },
  {
    id: "ro-cozonac",
    title: "Cozonac",
    cuisine: "Romanian",
    countryIso: "RO",
    summary:
      "Sweet yeast bread with walnut or cocoa swirl, baked for Easter and Christmas.",
    history:
      "Byzantine influence; Romanian version features intricate braiding and rich fillings.",
    recipeUrl: "https://www.nationaldishes.org/romania/cozonac/",
    sources: [
      "https://www.nationaldishes.org/romania/cozonac/",
      "https://en.wikipedia.org/wiki/Cozonac"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Ireland (4 dishes)
  {
    id: "ie-irish-stew",
    title: "Irish Stew",
    cuisine: "Irish",
    countryIso: "IE",
    summary:
      "Lamb or mutton braised with potatoes, onions, and carrots in a thick broth.",
    history:
      "Peasant dish using cheap cuts of mutton; evolved into national comfort food.",
    recipeUrl: "https://www.nationaldishes.org/ireland/irish-stew/",
    sources: [
      "https://www.nationaldishes.org/ireland/irish-stew/",
      "https://en.wikipedia.org/wiki/Irish_stew"
    ],
    signals: ["main"]
  },
  {
    id: "ie-soda-bread",
    title: "Irish Soda Bread",
    cuisine: "Irish",
    countryIso: "IE",
    summary:
      "Quick bread leavened with baking soda instead of yeast, marked with a cross on top.",
    history:
      "Invented when baking soda arrived in 1840s; became daily staple in Irish homes.",
    recipeUrl: "https://www.nationaldishes.org/ireland/soda-bread/",
    sources: [
      "https://www.nationaldishes.org/ireland/soda-bread/",
      "https://en.wikipedia.org/wiki/Soda_bread"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "ie-colcannon",
    title: "Colcannon",
    cuisine: "Irish",
    countryIso: "IE",
    summary:
      "Mashed potatoes with kale or cabbage, mixed with butter, milk, and scallions.",
    history:
      "Traditional Halloween dish; coins or rings were hidden inside for fortune-telling.",
    recipeUrl: "https://www.nationaldishes.org/ireland/colcannon/",
    sources: [
      "https://www.nationaldishes.org/ireland/colcannon/",
      "https://en.wikipedia.org/wiki/Colcannon"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ie-guinness",
    title: "Guinness Stout",
    cuisine: "Irish",
    countryIso: "IE",
    summary:
      "Dark, creamy stout with roasted barley notes, poured with a thick foamy head.",
    history:
      "Arthur Guinness signed a 9,000-year lease in 1759; became Ireland's most famous export.",
    recipeUrl: "https://www.nationaldishes.org/ireland/guinness/",
    sources: [
      "https://www.nationaldishes.org/ireland/guinness/",
      "https://en.wikipedia.org/wiki/Guinness"
    ],
    signals: ["drink"]
  },
  // Croatia (4 dishes)
  {
    id: "hr-peka",
    title: "Peka (Lamb or Octopus)",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Meat or seafood slow-cooked under a bell-shaped dome covered with embers.",
    history:
      "Dalmatian cooking technique from shepherds; peka method concentrates flavours through steam.",
    recipeUrl: "https://www.nationaldishes.org/croatia/peka/",
    sources: [
      "https://www.nationaldishes.org/croatia/peka/",
      "https://en.wikipedia.org/wiki/Peka_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "hr-black-risotto",
    title: "Black Risotto (Crni Rižot)",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Squid ink risotto with garlic, white wine, and Adriatic seafood.",
    history:
      "Venetian influence on Dalmatian coast; squid ink creates dramatic colour and briny taste.",
    recipeUrl: "https://www.nationaldishes.org/croatia/black-risotto/",
    sources: [
      "https://www.nationaldishes.org/croatia/black-risotto/",
      "https://en.wikipedia.org/wiki/Squid_as_food"
    ],
    signals: ["main"]
  },
  {
    id: "hr-pasticada",
    title: "Pašticada",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Beef marinated in vinegar and spices, braised in sweet wine sauce with prunes.",
    history:
      "Dalmatian speciality from Split; requires days of marinating and hours of slow cooking.",
    recipeUrl: "https://www.nationaldishes.org/croatia/pasticada/",
    sources: [
      "https://www.nationaldishes.org/croatia/pasticada/",
      "https://en.wikipedia.org/wiki/Pa%C5%A1ticada"
    ],
    signals: ["main"]
  },
  {
    id: "hr-strukli",
    title: "Štrukli",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Pastry rolls filled with cottage cheese, baked or boiled and topped with cream.",
    history:
      "Traditional Zagorje dish; became Zagreb's signature comfort food and UNESCO heritage.",
    recipeUrl: "https://www.nationaldishes.org/croatia/strukli/",
    sources: [
      "https://www.nationaldishes.org/croatia/strukli/",
      "https://en.wikipedia.org/wiki/%C5%A0trukli"
    ],
    signals: ["main", "vegetarian"]
  },
  // Serbia (4 dishes)
  {
    id: "rs-cevapi",
    title: "Ćevapi",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Grilled minced meat sausages served in flatbread with onions and ajvar pepper spread.",
    history:
      "Ottoman kebab tradition adapted in the Balkans; Serbia's most popular street food.",
    recipeUrl: "https://www.nationaldishes.org/serbia/cevapi/",
    sources: [
      "https://www.nationaldishes.org/serbia/cevapi/",
      "https://en.wikipedia.org/wiki/%C4%86evapi"
    ],
    signals: ["main"]
  },
  {
    id: "rs-sarma",
    title: "Sarma",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Minced pork and rice wrapped in pickled cabbage leaves, simmered with smoked meat.",
    history:
      "Ottoman influence; Serbian version uses sauerkraut for tangy depth during winter months.",
    recipeUrl: "https://www.nationaldishes.org/serbia/sarma/",
    sources: [
      "https://www.nationaldishes.org/serbia/sarma/",
      "https://en.wikipedia.org/wiki/Sarma_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "rs-ajvar",
    title: "Ajvar",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Roasted red pepper and eggplant spread with garlic, served as condiment or dip.",
    history:
      "Autumn preservation tradition; families gather to roast peppers and prepare jars for winter.",
    recipeUrl: "https://www.nationaldishes.org/serbia/ajvar/",
    sources: [
      "https://www.nationaldishes.org/serbia/ajvar/",
      "https://en.wikipedia.org/wiki/Ajvar"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "rs-rakija",
    title: "Rakija",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Fruit brandy distilled from plums or grapes, served as welcome drink.",
    history:
      "Balkan tradition for centuries; homemade rakija is a point of pride and hospitality.",
    recipeUrl: "https://www.nationaldishes.org/serbia/rakija/",
    sources: [
      "https://www.nationaldishes.org/serbia/rakija/",
      "https://en.wikipedia.org/wiki/Rakia"
    ],
    signals: ["drink"]
  },
  // Bulgaria (4 dishes)
  {
    id: "bg-shopska-salad",
    title: "Shopska Salad",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Tomatoes, cucumbers, peppers, and onions topped with grated white cheese.",
    history:
      "Created in the 1960s to promote tourism; became Bulgaria's signature salad.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/shopska-salad/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/shopska-salad/",
      "https://en.wikipedia.org/wiki/Shopska_salad"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "bg-banitsa",
    title: "Banitsa",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Layered phyllo pastry with cheese and eggs, baked golden and flaky.",
    history:
      "Traditional breakfast and holiday food; fortunes are baked into New Year's banitsa.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/banitsa/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/banitsa/",
      "https://en.wikipedia.org/wiki/Banitsa"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "bg-kavarma",
    title: "Kavarma",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Slow-cooked pork or chicken with onions, peppers, and mushrooms in clay pot.",
    history:
      "Traditional clay pot cooking preserves moisture and flavour; regional variations abound.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/kavarma/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/kavarma/",
      "https://en.wikipedia.org/wiki/Kavarma"
    ],
    signals: ["main"]
  },
  {
    id: "bg-yogurt",
    title: "Bulgarian Yogurt",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Thick, tangy yogurt made with Lactobacillus bulgaricus, eaten plain or with fruit.",
    history:
      "Bulgaria's probiotic yogurt culture is world-famous; linked to longevity in the Rhodope region.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/yogurt/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/yogurt/",
      "https://en.wikipedia.org/wiki/Strained_yogurt"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Batch 2: Asia - China (5 dishes)
  {
    id: "cn-kung-pao-chicken",
    title: "Kung Pao Chicken",
    cuisine: "Chinese",
    countryIso: "CN",
    summary: "Spicy Sichuan stir-fry with chicken, peanuts, vegetables, and dried chili peppers",
    history: "Named after Ding Baozhen, a Qing Dynasty official whose title was Gongbao, this dish originates from Sichuan province and exemplifies the numbing-spicy málà flavor profile that defines the region's cuisine.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kung_Pao_chicken",
    sources: [
      "https://en.wikipedia.org/wiki/Kung_Pao_chicken",
      "https://www.nationaldishes.org/china/kung-pao-chicken/"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "cn-peking-duck",
    title: "Peking Duck",
    cuisine: "Chinese",
    countryIso: "CN",
    summary: "Crispy-skinned roasted duck served with thin pancakes, scallions, and sweet bean sauce",
    history: "Dating back to the Yuan Dynasty (1271-1368), Peking Duck was perfected during the Ming and Qing dynasties as an imperial dish. The meticulous preparation involves air-drying and roasting to achieve its signature lacquered skin.",
    recipeUrl: "https://en.wikipedia.org/wiki/Peking_duck",
    sources: [
      "https://en.wikipedia.org/wiki/Peking_duck",
      "https://www.nationaldishes.org/china/peking-duck/"
    ],
    signals: ["main"]
  },
  {
    id: "cn-xiaolongbao",
    title: "Xiaolongbao",
    cuisine: "Chinese",
    countryIso: "CN",
    summary: "Delicate soup dumplings filled with pork and hot broth, steamed in bamboo baskets",
    history: "Originating in 19th-century Shanghai, xiaolongbao were created by Huang Mingxian at his Nanxiang Steamed Bun Restaurant. The technique of sealing rich broth inside the dumpling represents Jiangnan culinary refinement.",
    recipeUrl: "https://en.wikipedia.org/wiki/Xiaolongbao",
    sources: [
      "https://en.wikipedia.org/wiki/Xiaolongbao",
      "https://www.seriouseats.com/soup-dumplings-xiaolongbao"
    ],
    signals: ["appetizer"]
  },
  {
    id: "cn-mapo-tofu",
    title: "Mapo Tofu",
    cuisine: "Chinese",
    countryIso: "CN",
    summary: "Silken tofu in spicy Sichuan sauce with ground pork, fermented beans, and numbing peppercorns",
    history: "Created in 1862 by Chen Liu, a pockmarked (má) woman who ran a restaurant in Chengdu. The dish showcases Sichuan's málà flavor with its combination of chili heat and numbing Sichuan peppercorns.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mapo_tofu",
    sources: [
      "https://en.wikipedia.org/wiki/Mapo_tofu",
      "https://thewoksoflife.com/mapo-tofu-real-deal/"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "cn-mooncake",
    title: "Mooncake",
    cuisine: "Chinese",
    countryIso: "CN",
    summary: "Round pastry filled with lotus seed paste or red bean, traditionally eaten during Mid-Autumn Festival",
    history: "Dating back over 1,000 years to the Tang Dynasty, mooncakes became symbolic during the Yuan Dynasty when they allegedly concealed messages coordinating the Han Chinese rebellion. They represent family reunion and harvest celebration.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mooncake",
    sources: [
      "https://en.wikipedia.org/wiki/Mooncake",
      "https://www.chinahighlights.com/travelguide/festivals/mooncake.htm"
    ],
    signals: ["dessert"]
  }
] as const;

// Combine legacy dishes with new regional dishes
const allDishes = [
  ...legacyDishes,
  ...allRegionalDishes
] as const;

export const nationalDishes: RecipeSuggestion[] = allDishes.map((dish) =>
  recipeSuggestionSchema.parse(dish)
);
