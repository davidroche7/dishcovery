/**
 * European dishes - Comprehensive collection
 * ~200 dishes across 46 European countries
 */

export const europeDishes = [
  // United Kingdom (4 dishes)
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
    id: "pt-bacalhau-bras",
    title: "Bacalhau à Brás",
    cuisine: "Portuguese",
    countryIso: "PT",
    summary:
      "Shredded salt cod mixed with matchstick potatoes, scrambled eggs, onions, and black olives.",
    history:
      "One of 365 ways to prepare bacalhau; named after its Lisbon creator in the 19th century.",
    recipeUrl: "https://www.nationaldishes.org/portugal/bacalhau-a-bras/",
    sources: [
      "https://www.nationaldishes.org/portugal/bacalhau-a-bras/",
      "https://en.wikipedia.org/wiki/Bacalhau_%C3%A0_Br%C3%A1s"
    ],
    signals: ["main"]
  },
  {
    id: "pt-pastel-de-nata",
    title: "Pastel de Nata",
    cuisine: "Portuguese",
    countryIso: "PT",
    summary:
      "Custard tart with flaky puff pastry shell and caramelised top, dusted with cinnamon.",
    history:
      "Created by monks at Jerónimos Monastery in Belém before the 18th century; recipe still secret.",
    recipeUrl: "https://www.nationaldishes.org/portugal/pastel-de-nata/",
    sources: [
      "https://www.nationaldishes.org/portugal/pastel-de-nata/",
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
      "Hearty soup of collard greens, potatoes, and chorizo in a rich olive oil broth.",
    history:
      "Traditional in the Minho region, often served at celebrations and festivals across Portugal.",
    recipeUrl: "https://www.nationaldishes.org/portugal/caldo-verde/",
    sources: [
      "https://www.nationaldishes.org/portugal/caldo-verde/",
      "https://en.wikipedia.org/wiki/Caldo_verde"
    ],
    signals: ["appetizer"]
  },
  {
    id: "pt-francesinha",
    title: "Francesinha",
    cuisine: "Portuguese",
    countryIso: "PT",
    summary:
      "Porto sandwich of ham, linguiça, and steak covered in melted cheese and beer-tomato sauce.",
    history:
      "Invented in the 1960s as Portugal's answer to the French croque-monsieur, with local flair.",
    recipeUrl: "https://www.nationaldishes.org/portugal/francesinha/",
    sources: [
      "https://www.nationaldishes.org/portugal/francesinha/",
      "https://en.wikipedia.org/wiki/Francesinha"
    ],
    signals: ["main"]
  },
  // Poland (4 dishes)
  {
    id: "pl-pierogi",
    title: "Pierogi",
    cuisine: "Polish",
    countryIso: "PL",
    summary:
      "Dumplings stuffed with potato-cheese, meat, mushrooms, or fruit, boiled and pan-fried.",
    history:
      "Medieval dish with regional variations; each filling reflects local ingredients and traditions.",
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
      "Rich stew of sauerkraut, fresh cabbage, pork, sausage, and mushrooms, slow-cooked.",
    history:
      "Poland's national dish since the Middle Ages, traditionally prepared during hunting expeditions.",
    recipeUrl: "https://www.nationaldishes.org/poland/bigos/",
    sources: [
      "https://www.nationaldishes.org/poland/bigos/",
      "https://en.wikipedia.org/wiki/Bigos"
    ],
    signals: ["main"]
  },
  {
    id: "pl-zurek",
    title: "Żurek",
    cuisine: "Polish",
    countryIso: "PL",
    summary:
      "Sour rye soup with sausage, potatoes, and hard-boiled egg, served in a bread bowl.",
    history:
      "Easter tradition dating back centuries; the sour base is fermented rye flour.",
    recipeUrl: "https://www.nationaldishes.org/poland/zurek/",
    sources: [
      "https://www.nationaldishes.org/poland/zurek/",
      "https://en.wikipedia.org/wiki/%C5%BBurek"
    ],
    signals: ["appetizer"]
  },
  {
    id: "pl-sernik",
    title: "Sernik (Cheesecake)",
    cuisine: "Polish",
    countryIso: "PL",
    summary:
      "Baked cheesecake made with twaróg (farmer's cheese), eggs, and vanilla on a biscuit base.",
    history:
      "Polish cheesecake tradition dates back to the 17th century, distinct from American versions.",
    recipeUrl: "https://www.nationaldishes.org/poland/sernik/",
    sources: [
      "https://www.nationaldishes.org/poland/sernik/",
      "https://en.wikipedia.org/wiki/Sernik"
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
      "Two thin waffle cookies sandwiched with caramel syrup, best enjoyed warm over hot coffee.",
    history:
      "Created in Gouda in the late 18th century by a baker using leftover cookie crumbs and syrup.",
    recipeUrl: "https://www.nationaldishes.org/netherlands/stroopwafel/",
    sources: [
      "https://www.nationaldishes.org/netherlands/stroopwafel/",
      "https://en.wikipedia.org/wiki/Stroopwafel"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "nl-bitterballen",
    title: "Bitterballen",
    cuisine: "Dutch",
    countryIso: "NL",
    summary:
      "Deep-fried balls with creamy meat ragout center, crispy breadcrumb coating, served with mustard.",
    history:
      "Amsterdam pub staple since the 19th century, perfect with beer at borrel (drinks) time.",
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
      "Mashed potato dish mixed with vegetables like kale or endive, served with smoked sausage.",
    history:
      "Hearty winter dish dating back centuries, each region has its own vegetable variation.",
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
      "Tiny fluffy pancakes made with yeast and buckwheat flour, topped with powdered sugar and butter.",
    history:
      "Street food tradition since the 1700s, cooked in special poffertjes pans at markets and fairs.",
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
      "Steamed mussels in white wine, garlic, and herbs served with crispy twice-fried frites.",
    history:
      "Belgian national dish combining coastal mussels with the country's famous frites tradition.",
    recipeUrl: "https://www.nationaldishes.org/belgium/moules-frites/",
    sources: [
      "https://www.nationaldishes.org/belgium/moules-frites/",
      "https://en.wikipedia.org/wiki/Moules-frites"
    ],
    signals: ["main"]
  },
  {
    id: "be-waffles",
    title: "Belgian Waffles",
    cuisine: "Belgian",
    countryIso: "BE",
    summary:
      "Light, crispy waffles with deep pockets, served with powdered sugar, whipped cream, or fruit.",
    history:
      "Brussels and Liège waffles each have distinct recipes; popularised at 1958 World's Fair.",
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
      "Flemish beef stew braised in Belgian beer with onions, mustard, and brown sugar.",
    history:
      "Traditional Flemish dish dating back centuries, using local dark beer for rich flavor.",
    recipeUrl: "https://www.nationaldishes.org/belgium/carbonnade-flamande/",
    sources: [
      "https://www.nationaldishes.org/belgium/carbonnade-flamande/",
      "https://en.wikipedia.org/wiki/Carbonnade_flamande"
    ],
    signals: ["main"]
  },
  {
    id: "be-speculoos",
    title: "Speculoos",
    cuisine: "Belgian",
    countryIso: "BE",
    summary:
      "Spiced shortcrust biscuits with cinnamon, nutmeg, and cloves, traditionally for St. Nicholas.",
    history:
      "Medieval cookie associated with Saint Nicholas Day, pressed into wooden molds with images.",
    recipeUrl: "https://www.nationaldishes.org/belgium/speculoos/",
    sources: [
      "https://www.nationaldishes.org/belgium/speculoos/",
      "https://en.wikipedia.org/wiki/Speculaas"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Sweden (4 dishes)
  {
    id: "se-meatballs",
    title: "Swedish Meatballs",
    cuisine: "Swedish",
    countryIso: "SE",
    summary:
      "Spiced pork-beef meatballs in creamy gravy, served with lingonberry jam and potatoes.",
    history:
      "National icon since the 18th century, influenced by Turkish köfte via King Charles XII.",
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
      "Cured salmon marinated in salt, sugar, and dill, sliced thin and served with mustard sauce.",
    history:
      "Medieval preservation method, originally buried (gravad) to ferment; modern version is milder.",
    recipeUrl: "https://www.nationaldishes.org/sweden/gravlax/",
    sources: [
      "https://www.nationaldishes.org/sweden/gravlax/",
      "https://en.wikipedia.org/wiki/Gravlax"
    ],
    signals: ["appetizer"]
  },
  {
    id: "se-kanelbullar",
    title: "Kanelbullar (Cinnamon Buns)",
    cuisine: "Swedish",
    countryIso: "SE",
    summary:
      "Soft cardamom-spiced buns rolled with cinnamon-sugar butter, topped with pearl sugar.",
    history:
      "Fika tradition staple since the 1920s; October 4 is official Cinnamon Bun Day in Sweden.",
    recipeUrl: "https://www.nationaldishes.org/sweden/kanelbullar/",
    sources: [
      "https://www.nationaldishes.org/sweden/kanelbullar/",
      "https://en.wikipedia.org/wiki/Cinnamon_roll"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "se-smorgastarta",
    title: "Smörgåstårta",
    cuisine: "Swedish",
    countryIso: "SE",
    summary:
      "Layered sandwich cake with bread, fillings like shrimp or salmon, and cream cheese frosting.",
    history:
      "Invented in the 1960s as a festive party dish, decorated to resemble a fancy layer cake.",
    recipeUrl: "https://www.nationaldishes.org/sweden/smorgastarta/",
    sources: [
      "https://www.nationaldishes.org/sweden/smorgastarta/",
      "https://en.wikipedia.org/wiki/Sm%C3%B6rg%C3%A5st%C3%A5rta"
    ],
    signals: ["main"]
  },
  // Norway (4 dishes)
  {
    id: "no-rakfisk",
    title: "Rakfisk",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Fermented trout served with flatbread, sour cream, onions, and potatoes.",
    history:
      "Ancient preservation method from inland Norway, fermented for months before eating.",
    recipeUrl: "https://www.nationaldishes.org/norway/rakfisk/",
    sources: [
      "https://www.nationaldishes.org/norway/rakfisk/",
      "https://en.wikipedia.org/wiki/Rakfisk"
    ],
    signals: ["main"]
  },
  {
    id: "no-farikal",
    title: "Fårikål",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Lamb and cabbage stew with whole black peppercorns, slow-cooked until tender.",
    history:
      "Norway's national dish, traditionally made in autumn with fresh lamb and cabbage harvest.",
    recipeUrl: "https://www.nationaldishes.org/norway/farikal/",
    sources: [
      "https://www.nationaldishes.org/norway/farikal/",
      "https://en.wikipedia.org/wiki/F%C3%A5rik%C3%A5l"
    ],
    signals: ["main"]
  },
  {
    id: "no-brunost",
    title: "Brunost (Brown Cheese)",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Sweet caramelised whey cheese with fudge-like texture, sliced thin on bread or waffles.",
    history:
      "Created in 1863 by Anne Hov, using leftover whey to make affordable cheese for farmers.",
    recipeUrl: "https://www.nationaldishes.org/norway/brunost/",
    sources: [
      "https://www.nationaldishes.org/norway/brunost/",
      "https://en.wikipedia.org/wiki/Brunost"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "no-krumkake",
    title: "Krumkake",
    cuisine: "Norwegian",
    countryIso: "NO",
    summary:
      "Delicate waffle cookie rolled into cone shape, flavoured with cardamom and vanilla.",
    history:
      "Traditional Christmas cookie dating back to medieval times, made with special patterned iron.",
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
      "Open-faced rye bread sandwich with toppings like herring, roast beef, or shrimp.",
    history:
      "Evolved from workers' packed lunches into elaborate lunch cuisine in Copenhagen restaurants.",
    recipeUrl: "https://www.nationaldishes.org/denmark/smorrebrod/",
    sources: [
      "https://www.nationaldishes.org/denmark/smorrebrod/",
      "https://en.wikipedia.org/wiki/Sm%C3%B8rrebr%C3%B8d"
    ],
    signals: ["main"]
  },
  {
    id: "dk-frikadeller",
    title: "Frikadeller",
    cuisine: "Danish",
    countryIso: "DK",
    summary:
      "Pan-fried meatballs of pork and veal with onions, served with potatoes and gravy.",
    history:
      "Traditional family dinner staple since the 1800s, each household has its own recipe.",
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
      "Spherical pancakes cooked in special pan, dusted with powdered sugar and served with jam.",
    history:
      "Christmas tradition since the 1700s, originally filled with apple pieces (æble means apple).",
    recipeUrl: "https://www.nationaldishes.org/denmark/aebleskiver/",
    sources: [
      "https://www.nationaldishes.org/denmark/aebleskiver/",
      "https://en.wikipedia.org/wiki/%C3%86bleskiver"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "dk-danish-pastry",
    title: "Danish Pastry (Wienerbrød)",
    cuisine: "Danish",
    countryIso: "DK",
    summary:
      "Flaky laminated pastry with custard, fruit, or almond filling, topped with icing.",
    history:
      "Ironically called Vienna bread in Denmark; created by Austrian bakers during 1850s strike.",
    recipeUrl: "https://www.nationaldishes.org/denmark/danish-pastry/",
    sources: [
      "https://www.nationaldishes.org/denmark/danish-pastry/",
      "https://en.wikipedia.org/wiki/Danish_pastry"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Finland (4 dishes)
  {
    id: "fi-karjalanpiirakka",
    title: "Karjalanpiirakka (Karelian Pie)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Thin rye crust filled with rice porridge, topped with egg butter (munavoi).",
    history:
      "Originated in Karelia region, traditional food for centuries, now Finnish breakfast staple.",
    recipeUrl: "https://www.nationaldishes.org/finland/karjalanpiirakka/",
    sources: [
      "https://www.nationaldishes.org/finland/karjalanpiirakka/",
      "https://en.wikipedia.org/wiki/Karelian_pasty"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "fi-lohikeitto",
    title: "Lohikeitto (Salmon Soup)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Creamy soup with salmon, potatoes, leeks, and dill in milk and fish stock.",
    history:
      "Coastal Finnish staple using abundant local salmon, comfort food for cold weather.",
    recipeUrl: "https://www.nationaldishes.org/finland/lohikeitto/",
    sources: [
      "https://www.nationaldishes.org/finland/lohikeitto/",
      "https://en.wikipedia.org/wiki/Lohikeitto"
    ],
    signals: ["appetizer"]
  },
  {
    id: "fi-poronkaristys",
    title: "Poronkäristys (Sautéed Reindeer)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Thinly sliced reindeer meat sautéed with butter, served with mashed potatoes and lingonberries.",
    history:
      "Lapland specialty using indigenous reindeer, traditional Sami dish now popular nationwide.",
    recipeUrl: "https://www.nationaldishes.org/finland/poronkaristys/",
    sources: [
      "https://www.nationaldishes.org/finland/poronkaristys/",
      "https://en.wikipedia.org/wiki/Poronk%C3%A4ristys"
    ],
    signals: ["main"]
  },
  {
    id: "fi-korvapuusti",
    title: "Korvapuusti (Cinnamon Bun)",
    cuisine: "Finnish",
    countryIso: "FI",
    summary:
      "Cardamom-spiced sweet bun with cinnamon-sugar filling, topped with pearl sugar.",
    history:
      "Essential for Finnish coffee culture (kahvitauko), similar to Swedish kanelbullar.",
    recipeUrl: "https://www.nationaldishes.org/finland/korvapuusti/",
    sources: [
      "https://www.nationaldishes.org/finland/korvapuusti/",
      "https://en.wikipedia.org/wiki/Korvapuusti"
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
      "Breaded veal cutlet pounded thin and fried golden, served with lemon and parsley potatoes.",
    history:
      "Vienna's signature dish since the 19th century, traditionally made only with veal.",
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
      "Dense chocolate cake with apricot jam filling and glossy dark chocolate glaze.",
    history:
      "Created in 1832 by Franz Sacher for Prince Metternich; original recipe is closely guarded.",
    recipeUrl: "https://www.nationaldishes.org/austria/sachertorte/",
    sources: [
      "https://www.nationaldishes.org/austria/sachertorte/",
      "https://en.wikipedia.org/wiki/Sachertorte"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "at-tafelspitz",
    title: "Tafelspitz",
    cuisine: "Austrian",
    countryIso: "AT",
    summary:
      "Boiled beef in vegetable broth, served with apple-horseradish sauce and rösti.",
    history:
      "Emperor Franz Joseph's favorite dish, symbol of Viennese cuisine's imperial heritage.",
    recipeUrl: "https://www.nationaldishes.org/austria/tafelspitz/",
    sources: [
      "https://www.nationaldishes.org/austria/tafelspitz/",
      "https://en.wikipedia.org/wiki/Tafelspitz"
    ],
    signals: ["main"]
  },
  {
    id: "at-apfelstrudel",
    title: "Apfelstrudel",
    cuisine: "Austrian",
    countryIso: "AT",
    summary:
      "Paper-thin pastry rolled with spiced apple filling, raisins, and breadcrumbs.",
    history:
      "Adapted from Ottoman baklava techniques in 18th-century Vienna, became café staple.",
    recipeUrl: "https://www.nationaldishes.org/austria/apfelstrudel/",
    sources: [
      "https://www.nationaldishes.org/austria/apfelstrudel/",
      "https://en.wikipedia.org/wiki/Apple_strudel"
    ],
    signals: ["dessert", "vegetarian"]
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
      "Alpine tradition of using up hardened cheese, became Swiss national dish in the 1930s.",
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
      "Crispy potato pancake made from grated potatoes, pan-fried in butter until golden.",
    history:
      "Originally farmers' breakfast in Bern canton, now served throughout Switzerland.",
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
      "Melted cheese scraped onto potatoes, pickles, and onions, from half-wheel heated tableside.",
    history:
      "Valais shepherds' meal since medieval times, traditionally melted over open fire.",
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
      "Smooth milk chocolate with conching technique, producing velvety texture and rich flavor.",
    history:
      "Revolutionised by Lindt's conching in 1879 and Nestlé's milk chocolate in 1875.",
    recipeUrl: "https://www.nationaldishes.org/switzerland/swiss-chocolate/",
    sources: [
      "https://www.nationaldishes.org/switzerland/swiss-chocolate/",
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
      "Beef sirloin in creamy vegetable sauce with bread dumplings, cranberries, and whipped cream.",
    history:
      "Czech national dish since the 19th century, traditional Sunday lunch centerpiece.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/svickova/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/svickova/",
      "https://en.wikipedia.org/wiki/Sv%C3%AD%C4%8Dkov%C3%A1"
    ],
    signals: ["main"]
  },
  {
    id: "cz-gulas",
    title: "Guláš (Czech Goulash)",
    cuisine: "Czech",
    countryIso: "CZ",
    summary:
      "Rich beef stew with paprika, onions, and caraway seeds, served with bread dumplings.",
    history:
      "Adapted from Hungarian gulyás, became Czech pub staple in the 19th century.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/gulas/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/gulas/",
      "https://en.wikipedia.org/wiki/Goulash"
    ],
    signals: ["main"]
  },
  {
    id: "cz-trdlo",
    title: "Trdelník",
    cuisine: "Czech",
    countryIso: "CZ",
    summary:
      "Sweet dough wrapped around stick, grilled and coated with cinnamon sugar and walnuts.",
    history:
      "Traditional Slovak-Hungarian pastry, popularised in Prague as tourist street food.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/trdlo/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/trdlo/",
      "https://en.wikipedia.org/wiki/Trdeln%C3%ADk"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "cz-kulajda",
    title: "Kulajda",
    cuisine: "Czech",
    countryIso: "CZ",
    summary:
      "Creamy mushroom soup with potatoes, dill, and poached egg, slightly sour from vinegar.",
    history:
      "Traditional South Bohemian soup, forest mushroom harvest celebration dish.",
    recipeUrl: "https://www.nationaldishes.org/czech-republic/kulajda/",
    sources: [
      "https://www.nationaldishes.org/czech-republic/kulajda/",
      "https://en.wikipedia.org/wiki/Kulajda"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  // Hungary (4 dishes)
  {
    id: "hu-goulash",
    title: "Gulyás (Goulash)",
    cuisine: "Hungarian",
    countryIso: "HU",
    summary:
      "Hearty soup of beef, vegetables, and paprika with potatoes, the national dish of Hungary.",
    history:
      "Originated with 9th-century Magyar shepherds cooking over open fires on the plains.",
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
      "Deep-fried flatbread topped with sour cream, cheese, and garlic, crispy outside and soft inside.",
    history:
      "Originally baked in bread ovens' flames (láng), became popular fried street food.",
    recipeUrl: "https://www.nationaldishes.org/hungary/langos/",
    sources: [
      "https://www.nationaldishes.org/hungary/langos/",
      "https://en.wikipedia.org/wiki/L%C3%A1ngos"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "hu-chicken-paprikash",
    title: "Chicken Paprikash",
    cuisine: "Hungarian",
    countryIso: "HU",
    summary:
      "Chicken in rich paprika sauce with sour cream, served over egg noodles or dumplings.",
    history:
      "Classic Hungarian dish showcasing the country's famous paprika spice from Szeged region.",
    recipeUrl: "https://www.nationaldishes.org/hungary/chicken-paprikash/",
    sources: [
      "https://www.nationaldishes.org/hungary/chicken-paprikash/",
      "https://en.wikipedia.org/wiki/Paprikash"
    ],
    signals: ["main"]
  },
  {
    id: "hu-dobos-torte",
    title: "Dobos Torte",
    cuisine: "Hungarian",
    countryIso: "HU",
    summary:
      "Five-layer sponge cake with chocolate buttercream and caramel top, created in Budapest.",
    history:
      "Invented by József Dobos in 1885, revolutionary for its shelf-stable buttercream.",
    recipeUrl: "https://www.nationaldishes.org/hungary/dobos-torte/",
    sources: [
      "https://www.nationaldishes.org/hungary/dobos-torte/",
      "https://en.wikipedia.org/wiki/Dobos_torte"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Romania (4 dishes)
  {
    id: "ro-sarmale",
    title: "Sarmale",
    cuisine: "Romanian",
    countryIso: "RO",
    summary:
      "Cabbage rolls stuffed with pork, rice, and herbs, slow-cooked in tomato sauce.",
    history:
      "Christmas and Easter tradition with Ottoman roots, each region has variations.",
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
      "Cornmeal porridge similar to polenta, served with cheese, sour cream, or stew.",
    history:
      "Peasant staple since corn arrived from Americas, eaten daily in rural Romania.",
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
      "Grilled skinless sausages of beef, lamb, and pork with garlic, served with mustard and bread.",
    history:
      "Legend says created in late 1800s Bucharest when a restaurant ran out of sausage casings.",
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
      "Sweet bread loaf with walnut or cocoa swirl, soft texture from milk and eggs.",
    history:
      "Traditional Easter and Christmas bread, influenced by Turkish çörek during Ottoman era.",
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
      "Lamb or mutton stewed with potatoes, onions, and carrots until tender and flavorful.",
    history:
      "Peasant dish dating back centuries, using cheap cuts and abundant potatoes.",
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
      "Dense wholemeal bread leavened with baking soda instead of yeast, with characteristic cross on top.",
    history:
      "Created in 1840s when baking soda became available; cross helps heat penetrate.",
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
      "Mashed potatoes with kale or cabbage, butter, milk, and scallions, traditional at Halloween.",
    history:
      "Ancient dish associated with Samhain celebrations, coins hidden inside for fortune.",
    recipeUrl: "https://www.nationaldishes.org/ireland/colcannon/",
    sources: [
      "https://www.nationaldishes.org/ireland/colcannon/",
      "https://en.wikipedia.org/wiki/Colcannon"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ie-baileys-cheesecake",
    title: "Baileys Cheesecake",
    cuisine: "Irish",
    countryIso: "IE",
    summary:
      "No-bake cheesecake flavoured with Baileys Irish Cream, chocolate base and ganache topping.",
    history:
      "Modern dessert using Ireland's famous cream liqueur, created in 1974.",
    recipeUrl: "https://www.nationaldishes.org/ireland/baileys-cheesecake/",
    sources: [
      "https://en.wikipedia.org/wiki/Baileys_Irish_Cream"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Croatia (4 dishes)
  {
    id: "hr-peka",
    title: "Peka",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Meat and vegetables slow-cooked under a bell-shaped lid covered with hot coals.",
    history:
      "Dalmatian method dating back centuries, requiring patience and traditional equipment.",
    recipeUrl: "https://www.nationaldishes.org/croatia/peka/",
    sources: [
      "https://www.nationaldishes.org/croatia/peka/",
      "https://en.wikipedia.org/wiki/Peka"
    ],
    signals: ["main"]
  },
  {
    id: "hr-crni-rizot",
    title: "Crni Rižot (Black Risotto)",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Squid ink risotto with cuttlefish or squid, white wine, and garlic, dramatic black color.",
    history:
      "Coastal Dalmatian specialty, Italian-influenced dish using abundant Adriatic seafood.",
    recipeUrl: "https://www.nationaldishes.org/croatia/crni-rizot/",
    sources: [
      "https://www.nationaldishes.org/croatia/crni-rizot/",
      "https://en.wikipedia.org/wiki/Squid_ink#Cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "hr-strukli",
    title: "Štrukli",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Rolled dough filled with cottage cheese, baked or boiled, served sweet or savory.",
    history:
      "Traditional in Zagorje region since 16th century, granted EU protected status in 2007.",
    recipeUrl: "https://www.nationaldishes.org/croatia/strukli/",
    sources: [
      "https://www.nationaldishes.org/croatia/strukli/",
      "https://en.wikipedia.org/wiki/%C5%A0trukli"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "hr-fritule",
    title: "Fritule",
    cuisine: "Croatian",
    countryIso: "HR",
    summary:
      "Small fried doughnuts with rum and citrus zest, dusted with powdered sugar.",
    history:
      "Christmas tradition along the coast, especially popular in Dubrovnik and Split.",
    recipeUrl: "https://www.nationaldishes.org/croatia/fritule/",
    sources: [
      "https://www.nationaldishes.org/croatia/fritule/",
      "https://en.wikipedia.org/wiki/Fritule"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Serbia (4 dishes)
  {
    id: "rs-cevapi",
    title: "Ćevapi",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Grilled minced meat sausages served in flatbread with onions, kajmak, and ajvar.",
    history:
      "Balkan staple with Ottoman origins, each region claims the best recipe.",
    recipeUrl: "https://www.nationaldishes.org/serbia/cevapi/",
    sources: [
      "https://www.nationaldishes.org/serbia/cevapi/",
      "https://en.wikipedia.org/wiki/%C4%86evapi"
    ],
    signals: ["main"]
  },
  {
    id: "rs-pljeskavica",
    title: "Pljeskavica",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Spiced meat patty of beef, pork, and lamb, grilled and served in flatbread with toppings.",
    history:
      "Serbian national dish, Balkan burger traditionally much larger than Western versions.",
    recipeUrl: "https://www.nationaldishes.org/serbia/pljeskavica/",
    sources: [
      "https://www.nationaldishes.org/serbia/pljeskavica/",
      "https://en.wikipedia.org/wiki/Pljeskavica"
    ],
    signals: ["main"]
  },
  {
    id: "rs-sarma",
    title: "Sarma",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Sour cabbage rolls stuffed with minced meat and rice, slow-cooked with smoked meat.",
    history:
      "Ottoman-era dish meaning wrapped, traditional for Christmas and slava celebrations.",
    recipeUrl: "https://www.nationaldishes.org/serbia/sarma/",
    sources: [
      "https://www.nationaldishes.org/serbia/sarma/",
      "https://en.wikipedia.org/wiki/Sarma_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "rs-gibanica",
    title: "Gibanica",
    cuisine: "Serbian",
    countryIso: "RS",
    summary:
      "Layered cheese pie with phyllo dough, eggs, and kajmak, can be savory or sweet.",
    history:
      "Traditional Serbian pastry for celebrations, layers represent abundance and prosperity.",
    recipeUrl: "https://www.nationaldishes.org/serbia/gibanica/",
    sources: [
      "https://www.nationaldishes.org/serbia/gibanica/",
      "https://en.wikipedia.org/wiki/Gibanica"
    ],
    signals: ["main", "vegetarian"]
  },
  // Bulgaria (4 dishes)
  {
    id: "bg-banitsa",
    title: "Banitsa",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Flaky phyllo pastry filled with eggs and white cheese, traditional breakfast or snack.",
    history:
      "Ancient dish with regional variations, lucky charms hidden inside for New Year's.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/banitsa/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/banitsa/",
      "https://en.wikipedia.org/wiki/Banitsa"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "bg-shopska-salad",
    title: "Shopska Salad",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Fresh tomatoes, cucumbers, onions, and peppers topped with grated white cheese.",
    history:
      "Created in the 1950s to promote tourism, colors represent Bulgarian flag.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/shopska-salad/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/shopska-salad/",
      "https://en.wikipedia.org/wiki/Shopska_salad"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "bg-kavarma",
    title: "Kavarma",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Slow-cooked stew of pork or chicken with onions, peppers, and tomatoes in clay pot.",
    history:
      "Traditional dish cooked in earthenware, each region adds different vegetables and spices.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/kavarma/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/kavarma/",
      "https://en.wikipedia.org/wiki/Kavarma"
    ],
    signals: ["main"]
  },
  {
    id: "bg-tarator",
    title: "Tarator",
    cuisine: "Bulgarian",
    countryIso: "BG",
    summary:
      "Cold yogurt soup with cucumbers, garlic, dill, walnuts, and water, served chilled.",
    history:
      "Refreshing summer soup with Thracian origins, Bulgaria's answer to gazpacho.",
    recipeUrl: "https://www.nationaldishes.org/bulgaria/tarator/",
    sources: [
      "https://www.nationaldishes.org/bulgaria/tarator/",
      "https://en.wikipedia.org/wiki/Tarator"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  // Spain (4 dishes)
  {
    id: "es-paella",
    title: "Paella",
    cuisine: "Spanish",
    countryIso: "ES",
    summary:
      "Saffron rice with chicken, rabbit, and vegetables cooked in wide pan, Valencian specialty.",
    history:
      "Originated in Valencia in 18th century, cooked by farmers over open fire using local ingredients.",
    recipeUrl: "https://www.nationaldishes.org/spain/paella/",
    sources: [
      "https://www.nationaldishes.org/spain/paella/",
      "https://en.wikipedia.org/wiki/Paella"
    ],
    signals: ["main"]
  },
  {
    id: "es-tapas",
    title: "Tapas",
    cuisine: "Spanish",
    countryIso: "ES",
    summary:
      "Small plates including patatas bravas, croquetas, jamón, and tortilla española.",
    history:
      "Social eating tradition, originally free bar snacks to cover drinks and prevent dust.",
    recipeUrl: "https://www.nationaldishes.org/spain/tapas/",
    sources: [
      "https://www.nationaldishes.org/spain/tapas/",
      "https://en.wikipedia.org/wiki/Tapas"
    ],
    signals: ["appetizer"]
  },
  {
    id: "es-gazpacho",
    title: "Gazpacho",
    cuisine: "Spanish",
    countryIso: "ES",
    summary:
      "Chilled tomato soup with peppers, cucumber, garlic, and olive oil, Andalusian summer dish.",
    history:
      "Ancient Andalusian peasant food, tomatoes added after Americas discovery in 16th century.",
    recipeUrl: "https://www.nationaldishes.org/spain/gazpacho/",
    sources: [
      "https://www.nationaldishes.org/spain/gazpacho/",
      "https://en.wikipedia.org/wiki/Gazpacho"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "es-churros",
    title: "Churros con Chocolate",
    cuisine: "Spanish",
    countryIso: "ES",
    summary:
      "Fried dough pastry dusted with sugar, dipped in thick hot chocolate.",
    history:
      "Breakfast tradition dating to 16th century, possibly inspired by Chinese youtiao via Portuguese traders.",
    recipeUrl: "https://www.nationaldishes.org/spain/churros/",
    sources: [
      "https://www.nationaldishes.org/spain/churros/",
      "https://en.wikipedia.org/wiki/Churro"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // France (4 dishes)
  {
    id: "fr-coq-au-vin",
    title: "Coq au Vin",
    cuisine: "French",
    countryIso: "FR",
    summary:
      "Chicken braised in red wine with mushrooms, bacon, and pearl onions.",
    history:
      "Burgundy classic dating to Roman times, popularised by Julia Child in America.",
    recipeUrl: "https://www.nationaldishes.org/france/coq-au-vin/",
    sources: [
      "https://www.nationaldishes.org/france/coq-au-vin/",
      "https://en.wikipedia.org/wiki/Coq_au_vin"
    ],
    signals: ["main"]
  },
  {
    id: "fr-croissant",
    title: "Croissant",
    cuisine: "French",
    countryIso: "FR",
    summary:
      "Buttery, flaky crescent-shaped pastry with layers, quintessential French breakfast.",
    history:
      "Adapted from Austrian kipferl in 1830s Paris, perfected by French bakers using lamination.",
    recipeUrl: "https://www.nationaldishes.org/france/croissant/",
    sources: [
      "https://www.nationaldishes.org/france/croissant/",
      "https://en.wikipedia.org/wiki/Croissant"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "fr-ratatouille",
    title: "Ratatouille",
    cuisine: "French",
    countryIso: "FR",
    summary:
      "Provençal vegetable stew with eggplant, zucchini, peppers, tomatoes, and herbs.",
    history:
      "Nice peasant dish from 18th century, showcases summer vegetables of southern France.",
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
      "Rich custard base with caramelized sugar top, cracked with a spoon.",
    history:
      "First appeared in 1691 French cookbook, signature dessert of French cuisine.",
    recipeUrl: "https://www.nationaldishes.org/france/creme-brulee/",
    sources: [
      "https://www.nationaldishes.org/france/creme-brulee/",
      "https://en.wikipedia.org/wiki/Cr%C3%A8me_br%C3%BBl%C3%A9e"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Italy (4 dishes)
  {
    id: "it-pizza-margherita",
    title: "Pizza Margherita",
    cuisine: "Italian",
    countryIso: "IT",
    summary:
      "Neapolitan pizza with tomato sauce, mozzarella, and fresh basil on thin crust.",
    history:
      "Created in 1889 for Queen Margherita, colors represent Italian flag.",
    recipeUrl: "https://www.nationaldishes.org/italy/pizza-margherita/",
    sources: [
      "https://www.nationaldishes.org/italy/pizza-margherita/",
      "https://en.wikipedia.org/wiki/Pizza_Margherita"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "it-carbonara",
    title: "Pasta alla Carbonara",
    cuisine: "Italian",
    countryIso: "IT",
    summary:
      "Roman pasta with eggs, pecorino cheese, guanciale, and black pepper.",
    history:
      "Post-WWII Roman dish, possibly from Apennine charcoal workers (carbonari).",
    recipeUrl: "https://www.nationaldishes.org/italy/carbonara/",
    sources: [
      "https://www.nationaldishes.org/italy/carbonara/",
      "https://en.wikipedia.org/wiki/Carbonara"
    ],
    signals: ["main"]
  },
  {
    id: "it-risotto",
    title: "Risotto alla Milanese",
    cuisine: "Italian",
    countryIso: "IT",
    summary:
      "Creamy rice cooked with saffron, butter, and Parmesan, golden color.",
    history:
      "Milan specialty from 16th century, saffron added by glassmaker's apprentice at wedding.",
    recipeUrl: "https://www.nationaldishes.org/italy/risotto-milanese/",
    sources: [
      "https://www.nationaldishes.org/italy/risotto-milanese/",
      "https://en.wikipedia.org/wiki/Risotto"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "it-tiramisu",
    title: "Tiramisu",
    cuisine: "Italian",
    countryIso: "IT",
    summary:
      "Layered dessert with coffee-soaked ladyfingers, mascarpone cream, and cocoa powder.",
    history:
      "Created in 1960s Treviso, name means pick me up referring to coffee and sugar energy.",
    recipeUrl: "https://www.nationaldishes.org/italy/tiramisu/",
    sources: [
      "https://www.nationaldishes.org/italy/tiramisu/",
      "https://en.wikipedia.org/wiki/Tiramisu"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Slovakia (4 dishes)
  {
    id: "sk-bryndzove-halusky",
    title: "Bryndzové Halušky",
    cuisine: "Slovak",
    countryIso: "SK",
    summary:
      "Potato dumplings with sheep cheese and bacon, Slovakia's national dish.",
    history:
      "Traditional shepherd food from mountain regions, using local bryndza cheese.",
    recipeUrl: "https://www.nationaldishes.org/slovakia/bryndzove-halusky/",
    sources: [
      "https://www.nationaldishes.org/slovakia/bryndzove-halusky/",
      "https://en.wikipedia.org/wiki/Bryndzov%C3%A9_halu%C5%A1ky"
    ],
    signals: ["main"]
  },
  {
    id: "sk-kapustnica",
    title: "Kapustnica",
    cuisine: "Slovak",
    countryIso: "SK",
    summary:
      "Sour cabbage soup with sausage, mushrooms, and sauerkraut, Christmas tradition.",
    history:
      "Traditional Christmas Eve dish, each family has secret recipe passed down generations.",
    recipeUrl: "https://www.nationaldishes.org/slovakia/kapustnica/",
    sources: [
      "https://www.nationaldishes.org/slovakia/kapustnica/",
      "https://en.wikipedia.org/wiki/Kapustnica"
    ],
    signals: ["appetizer"]
  },
  {
    id: "sk-lokse",
    title: "Lokše",
    cuisine: "Slovak",
    countryIso: "SK",
    summary:
      "Thin potato flatbread served with goose fat, poppy seeds, or sweet fillings.",
    history:
      "Traditional harvest and Christmas food, versatile potato pancake from rural Slovakia.",
    recipeUrl: "https://www.nationaldishes.org/slovakia/lokse/",
    sources: [
      "https://www.nationaldishes.org/slovakia/lokse/",
      "https://en.wikipedia.org/wiki/Lok%C5%A1a"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "sk-trdelnik",
    title: "Trdelník",
    cuisine: "Slovak",
    countryIso: "SK",
    summary:
      "Sweet dough wrapped on stick, grilled and rolled in cinnamon sugar.",
    history:
      "Traditional cake from Skalica region since 18th century, originally wedding food.",
    recipeUrl: "https://www.nationaldishes.org/slovakia/trdelnik/",
    sources: [
      "https://www.nationaldishes.org/slovakia/trdelnik/",
      "https://en.wikipedia.org/wiki/Trdeln%C3%ADk"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Slovenia (4 dishes)
  {
    id: "si-potica",
    title: "Potica",
    cuisine: "Slovenian",
    countryIso: "SI",
    summary:
      "Rolled yeast dough with walnut filling, traditional holiday bread.",
    history:
      "Slovenian national sweet for Easter and Christmas since Middle Ages, over 80 filling varieties.",
    recipeUrl: "https://www.nationaldishes.org/slovenia/potica/",
    sources: [
      "https://www.nationaldishes.org/slovenia/potica/",
      "https://en.wikipedia.org/wiki/Potica"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "si-kranjska-klobasa",
    title: "Kranjska Klobasa",
    cuisine: "Slovenian",
    countryIso: "SI",
    summary:
      "Carniolan sausage with pork, bacon, and garlic, protected designation of origin.",
    history:
      "Traditional sausage from Carniola region since 1600s, EU protected since 2015.",
    recipeUrl: "https://www.nationaldishes.org/slovenia/kranjska-klobasa/",
    sources: [
      "https://www.nationaldishes.org/slovenia/kranjska-klobasa/",
      "https://en.wikipedia.org/wiki/Carniolan_sausage"
    ],
    signals: ["main"]
  },
  {
    id: "si-struklji",
    title: "Štruklji",
    cuisine: "Slovenian",
    countryIso: "SI",
    summary:
      "Rolled dough with various fillings, boiled or baked, sweet or savory.",
    history:
      "Traditional Slovene dish with over 70 varieties, dates back to 16th century.",
    recipeUrl: "https://www.nationaldishes.org/slovenia/struklji/",
    sources: [
      "https://www.nationaldishes.org/slovenia/struklji/",
      "https://en.wikipedia.org/wiki/%C5%A0truklji"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "si-jota",
    title: "Jota",
    cuisine: "Slovenian",
    countryIso: "SI",
    summary:
      "Hearty soup with sauerkraut, beans, potatoes, and smoked pork.",
    history:
      "Traditional peasant soup from Karst region, sustaining farmers through winter.",
    recipeUrl: "https://www.nationaldishes.org/slovenia/jota/",
    sources: [
      "https://www.nationaldishes.org/slovenia/jota/",
      "https://en.wikipedia.org/wiki/Jota_(dish)"
    ],
    signals: ["appetizer"]
  },
  // Bosnia and Herzegovina (4 dishes)
  {
    id: "ba-cevapi",
    title: "Ćevapi",
    cuisine: "Bosnian",
    countryIso: "BA",
    summary:
      "Grilled minced meat sausages in somun bread with onions and kajmak.",
    history:
      "National dish with Ottoman origins, Sarajevo claims the best ćevapi in Balkans.",
    recipeUrl: "https://www.nationaldishes.org/bosnia/cevapi/",
    sources: [
      "https://www.nationaldishes.org/bosnia/cevapi/",
      "https://en.wikipedia.org/wiki/%C4%86evapi"
    ],
    signals: ["main"]
  },
  {
    id: "ba-burek",
    title: "Burek",
    cuisine: "Bosnian",
    countryIso: "BA",
    summary:
      "Flaky phyllo pastry filled with meat, cheese, or spinach, baked in coil.",
    history:
      "Ottoman dish brought in 15th century, traditionally only meat-filled in Bosnia.",
    recipeUrl: "https://www.nationaldishes.org/bosnia/burek/",
    sources: [
      "https://www.nationaldishes.org/bosnia/burek/",
      "https://en.wikipedia.org/wiki/Burek"
    ],
    signals: ["main"]
  },
  {
    id: "ba-bosanski-lonac",
    title: "Bosanski Lonac",
    cuisine: "Bosnian",
    countryIso: "BA",
    summary:
      "Layered meat and vegetable stew slow-cooked in traditional pot.",
    history:
      "National dish symbolizing diversity, layers represent multicultural Bosnia.",
    recipeUrl: "https://www.nationaldishes.org/bosnia/bosanski-lonac/",
    sources: [
      "https://www.nationaldishes.org/bosnia/bosanski-lonac/",
      "https://en.wikipedia.org/wiki/Bosanski_lonac"
    ],
    signals: ["main"]
  },
  {
    id: "ba-tufahija",
    title: "Tufahija",
    cuisine: "Bosnian",
    countryIso: "BA",
    summary:
      "Poached apples stuffed with walnuts, served in sweet syrup with whipped cream.",
    history:
      "Ottoman dessert adapted in Bosnia, traditionally served with Bosnian coffee.",
    recipeUrl: "https://www.nationaldishes.org/bosnia/tufahija/",
    sources: [
      "https://www.nationaldishes.org/bosnia/tufahija/",
      "https://en.wikipedia.org/wiki/Tufahije"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Albania (4 dishes)
  {
    id: "al-tavë-kosi",
    title: "Tavë Kosi",
    cuisine: "Albanian",
    countryIso: "AL",
    summary:
      "Baked lamb with rice in tangy yogurt sauce, Albania's national dish.",
    history:
      "Traditional dish from Elbasan region, often served at weddings and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/albania/tave-kosi/",
    sources: [
      "https://www.nationaldishes.org/albania/tave-kosi/",
      "https://en.wikipedia.org/wiki/Tav%C3%AB_kosi"
    ],
    signals: ["main"]
  },
  {
    id: "al-byrek",
    title: "Byrek",
    cuisine: "Albanian",
    countryIso: "AL",
    summary:
      "Layered phyllo pie with meat, cheese, or vegetables, breakfast staple.",
    history:
      "Ottoman legacy, every Albanian household has own recipe and filling preference.",
    recipeUrl: "https://www.nationaldishes.org/albania/byrek/",
    sources: [
      "https://www.nationaldishes.org/albania/byrek/",
      "https://en.wikipedia.org/wiki/B%C3%B6rek"
    ],
    signals: ["main"]
  },
  {
    id: "al-fërgesë",
    title: "Fërgesë",
    cuisine: "Albanian",
    countryIso: "AL",
    summary:
      "Baked peppers and tomatoes with cheese or liver, traditional summer dish.",
    history:
      "Regional specialty from Tirana, two main versions: with cottage cheese or liver.",
    recipeUrl: "https://www.nationaldishes.org/albania/fergese/",
    sources: [
      "https://www.nationaldishes.org/albania/fergese/",
      "https://en.wikipedia.org/wiki/F%C3%ABrges%C3%AB"
    ],
    signals: ["main"]
  },
  {
    id: "al-bakllava",
    title: "Bakllava",
    cuisine: "Albanian",
    countryIso: "AL",
    summary:
      "Layered phyllo with walnuts and syrup, traditional holiday dessert.",
    history:
      "Ottoman dessert adapted with Albanian touches, essential for Ramadan and weddings.",
    recipeUrl: "https://www.nationaldishes.org/albania/bakllava/",
    sources: [
      "https://www.nationaldishes.org/albania/bakllava/",
      "https://en.wikipedia.org/wiki/Baklava"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // North Macedonia (4 dishes)
  {
    id: "mk-tavče-gravče",
    title: "Tavče Gravče",
    cuisine: "Macedonian",
    countryIso: "MK",
    summary:
      "Baked beans with paprika and herbs in traditional earthenware, national dish.",
    history:
      "Traditional recipe dating back centuries, each region has slight variations.",
    recipeUrl: "https://www.nationaldishes.org/north-macedonia/tavce-gravce/",
    sources: [
      "https://www.nationaldishes.org/north-macedonia/tavce-gravce/",
      "https://en.wikipedia.org/wiki/Tav%C4%8De_grav%C4%8De"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "mk-ajvar",
    title: "Ajvar",
    cuisine: "Macedonian",
    countryIso: "MK",
    summary:
      "Roasted red pepper and eggplant spread, autumn preparation ritual.",
    history:
      "Traditional relish made in large batches, preserved for winter months.",
    recipeUrl: "https://www.nationaldishes.org/north-macedonia/ajvar/",
    sources: [
      "https://www.nationaldishes.org/north-macedonia/ajvar/",
      "https://en.wikipedia.org/wiki/Ajvar"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "mk-shopska",
    title: "Šopska Salad",
    cuisine: "Macedonian",
    countryIso: "MK",
    summary:
      "Fresh tomato, cucumber, onion, and pepper salad with white cheese.",
    history:
      "Balkan summer salad, served as starter with every meal in Macedonia.",
    recipeUrl: "https://www.nationaldishes.org/north-macedonia/shopska/",
    sources: [
      "https://www.nationaldishes.org/north-macedonia/shopska/",
      "https://en.wikipedia.org/wiki/Shopska_salad"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "mk-tulumba",
    title: "Tulumba",
    cuisine: "Macedonian",
    countryIso: "MK",
    summary:
      "Fried dough pastry soaked in sweet syrup, crispy outside and soft inside.",
    history:
      "Ottoman dessert popular throughout Balkans, served at celebrations.",
    recipeUrl: "https://www.nationaldishes.org/north-macedonia/tulumba/",
    sources: [
      "https://www.nationaldishes.org/north-macedonia/tulumba/",
      "https://en.wikipedia.org/wiki/Tulumba"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Montenegro (4 dishes)
  {
    id: "me-njeguški-pršut",
    title: "Njeguški Pršut",
    cuisine: "Montenegrin",
    countryIso: "ME",
    summary:
      "Dry-cured smoked ham from Njeguši village, served thinly sliced.",
    history:
      "Traditional mountain village specialty, cured in specific climate of Lovćen region.",
    recipeUrl: "https://www.nationaldishes.org/montenegro/njeguski-prsut/",
    sources: [
      "https://www.nationaldishes.org/montenegro/njeguski-prsut/",
      "https://en.wikipedia.org/wiki/Njegu%C5%A1ki_pr%C5%A1ut"
    ],
    signals: ["appetizer"]
  },
  {
    id: "me-kačamak",
    title: "Kačamak",
    cuisine: "Montenegrin",
    countryIso: "ME",
    summary:
      "Cornmeal porridge with cheese and cream, traditional mountain food.",
    history:
      "Northern Montenegro staple, sustained shepherds and mountain villagers for centuries.",
    recipeUrl: "https://www.nationaldishes.org/montenegro/kacamak/",
    sources: [
      "https://www.nationaldishes.org/montenegro/kacamak/",
      "https://en.wikipedia.org/wiki/Ka%C4%8Damak"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "me-riblja-čorba",
    title: "Riblja Čorba",
    cuisine: "Montenegrin",
    countryIso: "ME",
    summary:
      "Fish soup from coastal region with tomatoes, herbs, and local catch.",
    history:
      "Coastal Montenegro tradition using fresh Adriatic fish and Mediterranean flavors.",
    recipeUrl: "https://www.nationaldishes.org/montenegro/riblja-corba/",
    sources: [
      "https://www.nationaldishes.org/montenegro/riblja-corba/"
    ],
    signals: ["appetizer"]
  },
  {
    id: "me-priganice",
    title: "Priganice",
    cuisine: "Montenegrin",
    countryIso: "ME",
    summary:
      "Fried dough balls served with cheese, honey, or jam, breakfast treat.",
    history:
      "Traditional breakfast or dessert, served throughout Montenegro with various toppings.",
    recipeUrl: "https://www.nationaldishes.org/montenegro/priganice/",
    sources: [
      "https://en.wikipedia.org/wiki/Priganice"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Kosovo (4 dishes)
  {
    id: "xk-flia",
    title: "Flia",
    cuisine: "Kosovar",
    countryIso: "XK",
    summary:
      "Layered pancake pie with cream between layers, cooked under metal lid with coals.",
    history:
      "Traditional celebratory dish requiring skill and patience, symbol of hospitality.",
    recipeUrl: "https://www.nationaldishes.org/kosovo/flia/",
    sources: [
      "https://www.nationaldishes.org/kosovo/flia/",
      "https://en.wikipedia.org/wiki/Flia"
    ],
    signals: ["main"]
  },
  {
    id: "xk-pite",
    title: "Pite",
    cuisine: "Kosovar",
    countryIso: "XK",
    summary:
      "Phyllo pie filled with cheese, meat, or vegetables, everyday food.",
    history:
      "Ottoman legacy adapted to Kosovo, every household makes their own version.",
    recipeUrl: "https://www.nationaldishes.org/kosovo/pite/",
    sources: [
      "https://www.nationaldishes.org/kosovo/pite/"
    ],
    signals: ["main"]
  },
  {
    id: "xk-qebapa",
    title: "Qebapa",
    cuisine: "Kosovar",
    countryIso: "XK",
    summary:
      "Grilled minced meat sausages with onions and bread, street food favorite.",
    history:
      "Balkan staple from Ottoman times, essential at gatherings and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/kosovo/qebapa/",
    sources: [
      "https://en.wikipedia.org/wiki/%C4%86evapi"
    ],
    signals: ["main"]
  },
  {
    id: "xk-baklava",
    title: "Baklava",
    cuisine: "Kosovar",
    countryIso: "XK",
    summary:
      "Sweet phyllo pastry with walnuts and syrup, holiday dessert.",
    history:
      "Ottoman dessert tradition, made for Ramadan and special occasions.",
    recipeUrl: "https://www.nationaldishes.org/kosovo/baklava/",
    sources: [
      "https://en.wikipedia.org/wiki/Baklava"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Iceland (4 dishes)
  {
    id: "is-hakarl",
    title: "Hákarl",
    cuisine: "Icelandic",
    countryIso: "IS",
    summary:
      "Fermented shark meat, cured for months, strong smell and ammonia taste.",
    history:
      "Viking-era preservation method, traditional Christmas food now mainly tourist curiosity.",
    recipeUrl: "https://www.nationaldishes.org/iceland/hakarl/",
    sources: [
      "https://www.nationaldishes.org/iceland/hakarl/",
      "https://en.wikipedia.org/wiki/H%C3%A1karl"
    ],
    signals: ["main"]
  },
  {
    id: "is-pylsur",
    title: "Pylsur (Hot Dog)",
    cuisine: "Icelandic",
    countryIso: "IS",
    summary:
      "Lamb-based hot dog with remoulade, mustard, ketchup, fried onions, and raw onions.",
    history:
      "National favorite since 1937, Bill Clinton made Bæjarins Beztu famous in 2004.",
    recipeUrl: "https://www.nationaldishes.org/iceland/pylsur/",
    sources: [
      "https://www.nationaldishes.org/iceland/pylsur/",
      "https://en.wikipedia.org/wiki/Hot_dog_variations#Iceland"
    ],
    signals: ["main"]
  },
  {
    id: "is-skyr",
    title: "Skyr",
    cuisine: "Icelandic",
    countryIso: "IS",
    summary:
      "Thick cultured dairy product similar to yogurt, high protein and mild taste.",
    history:
      "Viking-era food dating back 1000 years, recently gained international popularity.",
    recipeUrl: "https://www.nationaldishes.org/iceland/skyr/",
    sources: [
      "https://www.nationaldishes.org/iceland/skyr/",
      "https://en.wikipedia.org/wiki/Skyr"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "is-kleinur",
    title: "Kleinur",
    cuisine: "Icelandic",
    countryIso: "IS",
    summary:
      "Twisted fried dough flavored with cardamom, traditional Christmas pastry.",
    history:
      "Scandinavian-style doughnut, essential for coffee time and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/iceland/kleinur/",
    sources: [
      "https://www.nationaldishes.org/iceland/kleinur/",
      "https://en.wikipedia.org/wiki/Kleinur"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Estonia (4 dishes)
  {
    id: "ee-verivorst",
    title: "Verivorst",
    cuisine: "Estonian",
    countryIso: "EE",
    summary:
      "Blood sausage with barley and onions, Christmas tradition served with lingonberry jam.",
    history:
      "Ancient Nordic dish, essential part of Estonian Christmas Eve dinner.",
    recipeUrl: "https://www.nationaldishes.org/estonia/verivorst/",
    sources: [
      "https://www.nationaldishes.org/estonia/verivorst/",
      "https://en.wikipedia.org/wiki/Verivorst"
    ],
    signals: ["main"]
  },
  {
    id: "ee-black-bread",
    title: "Black Bread (Leib)",
    cuisine: "Estonian",
    countryIso: "EE",
    summary:
      "Dense rye bread with malty sweetness, cultural symbol of Estonian identity.",
    history:
      "Rye cultivation dates back 2000 years, black bread represents Estonian resilience.",
    recipeUrl: "https://www.nationaldishes.org/estonia/black-bread/",
    sources: [
      "https://www.nationaldishes.org/estonia/black-bread/",
      "https://en.wikipedia.org/wiki/Estonian_cuisine#Bread"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "ee-kama",
    title: "Kama",
    cuisine: "Estonian",
    countryIso: "EE",
    summary:
      "Roasted grain flour mixed with buttermilk or kefir, traditional breakfast.",
    history:
      "Ancient Baltic staple, nutritious peasant food now considered health food.",
    recipeUrl: "https://www.nationaldishes.org/estonia/kama/",
    sources: [
      "https://www.nationaldishes.org/estonia/kama/",
      "https://en.wikipedia.org/wiki/Kama_(food)"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "ee-kohuke",
    title: "Kohuke",
    cuisine: "Estonian",
    countryIso: "EE",
    summary:
      "Curd snack coated in chocolate, popular Soviet-era treat still beloved.",
    history:
      "Created in Soviet times, became nostalgic comfort food for Baltic states.",
    recipeUrl: "https://www.nationaldishes.org/estonia/kohuke/",
    sources: [
      "https://www.nationaldishes.org/estonia/kohuke/",
      "https://en.wikipedia.org/wiki/Curd_snack"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Latvia (4 dishes)
  {
    id: "lv-grey-peas-bacon",
    title: "Grey Peas with Bacon",
    cuisine: "Latvian",
    countryIso: "LV",
    summary:
      "Small grey peas slow-cooked with bacon, onions, and sour cream.",
    history:
      "Traditional Latvian comfort food, especially popular during winter months.",
    recipeUrl: "https://www.nationaldishes.org/latvia/grey-peas/",
    sources: [
      "https://www.nationaldishes.org/latvia/grey-peas/",
      "https://en.wikipedia.org/wiki/Latvian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "lv-rupjmaize",
    title: "Rupjmaize",
    cuisine: "Latvian",
    countryIso: "LV",
    summary:
      "Dark rye bread with caraway seeds, slightly sweet from malt.",
    history:
      "Latvian cultural symbol, protected traditional specialty, eaten daily for centuries.",
    recipeUrl: "https://www.nationaldishes.org/latvia/rupjmaize/",
    sources: [
      "https://www.nationaldishes.org/latvia/rupjmaize/",
      "https://en.wikipedia.org/wiki/R%C5%ABpjmaize"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "lv-sklandrausis",
    title: "Sklandrausis",
    cuisine: "Latvian",
    countryIso: "LV",
    summary:
      "Sweet potato and carrot tart with rye crust, traditional harvest dessert.",
    history:
      "Ancient Latvian pastry with EU protected status, associated with autumn harvest.",
    recipeUrl: "https://www.nationaldishes.org/latvia/sklandrausis/",
    sources: [
      "https://www.nationaldishes.org/latvia/sklandrausis/",
      "https://en.wikipedia.org/wiki/Sklandrausis"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "lv-balsam",
    title: "Rīgas Melnais Balzams",
    cuisine: "Latvian",
    countryIso: "LV",
    summary:
      "Herbal bitters liqueur with 24 ingredients, dark and medicinal.",
    history:
      "Created in 1752 by Riga pharmacist, traditional remedy now cultural icon.",
    recipeUrl: "https://www.nationaldishes.org/latvia/riga-black-balsam/",
    sources: [
      "https://www.nationaldishes.org/latvia/riga-black-balsam/",
      "https://en.wikipedia.org/wiki/R%C4%ABgas_Melnais_Balzams"
    ],
    signals: ["drink"]
  },
  // Lithuania (4 dishes)
  {
    id: "lt-cepelinai",
    title: "Cepelinai",
    cuisine: "Lithuanian",
    countryIso: "LT",
    summary:
      "Zeppelin-shaped potato dumplings stuffed with meat, served with bacon and sour cream.",
    history:
      "National dish named after airships, combines potato tradition with hearty filling.",
    recipeUrl: "https://www.nationaldishes.org/lithuania/cepelinai/",
    sources: [
      "https://www.nationaldishes.org/lithuania/cepelinai/",
      "https://en.wikipedia.org/wiki/Cepelinai"
    ],
    signals: ["main"]
  },
  {
    id: "lt-saltibarsciai",
    title: "Šaltibarščiai",
    cuisine: "Lithuanian",
    countryIso: "LT",
    summary:
      "Cold beet soup with kefir, cucumbers, and eggs, vibrant pink summer dish.",
    history:
      "Lithuanian summer tradition, refreshing soup served cold with hot potatoes.",
    recipeUrl: "https://www.nationaldishes.org/lithuania/saltibarsciai/",
    sources: [
      "https://www.nationaldishes.org/lithuania/saltibarsciai/",
      "https://en.wikipedia.org/wiki/%C5%A0altibar%C5%A1%C4%8Diai"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "lt-kugelis",
    title: "Kugelis",
    cuisine: "Lithuanian",
    countryIso: "LT",
    summary:
      "Baked potato pudding with bacon, onions, and eggs, crispy outside and soft inside.",
    history:
      "Traditional Lithuanian casserole, comfort food served at family gatherings.",
    recipeUrl: "https://www.nationaldishes.org/lithuania/kugelis/",
    sources: [
      "https://www.nationaldishes.org/lithuania/kugelis/",
      "https://en.wikipedia.org/wiki/Kugelis"
    ],
    signals: ["main"]
  },
  {
    id: "lt-sakotis",
    title: "Šakotis",
    cuisine: "Lithuanian",
    countryIso: "LT",
    summary:
      "Tree cake with spiked branches, cooked on rotating spit, wedding dessert.",
    history:
      "Traditional celebration cake dating to 18th century, labor-intensive preparation.",
    recipeUrl: "https://www.nationaldishes.org/lithuania/sakotis/",
    sources: [
      "https://www.nationaldishes.org/lithuania/sakotis/",
      "https://en.wikipedia.org/wiki/%C5%A0akotis"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Ukraine (4 dishes)
  {
    id: "ua-borscht",
    title: "Borscht",
    cuisine: "Ukrainian",
    countryIso: "UA",
    summary:
      "Beetroot soup with cabbage, potatoes, and meat, served with sour cream.",
    history:
      "Ukrainian national dish with UNESCO heritage status, symbol of Ukrainian identity.",
    recipeUrl: "https://www.nationaldishes.org/ukraine/borscht/",
    sources: [
      "https://www.nationaldishes.org/ukraine/borscht/",
      "https://en.wikipedia.org/wiki/Borscht"
    ],
    signals: ["main"]
  },
  {
    id: "ua-varenyky",
    title: "Varenyky",
    cuisine: "Ukrainian",
    countryIso: "UA",
    summary:
      "Boiled dumplings with potato, cheese, cabbage, or fruit fillings.",
    history:
      "Traditional Ukrainian comfort food, each region has preferred fillings and traditions.",
    recipeUrl: "https://www.nationaldishes.org/ukraine/varenyky/",
    sources: [
      "https://www.nationaldishes.org/ukraine/varenyky/",
      "https://en.wikipedia.org/wiki/Varenyky"
    ],
    signals: ["main"]
  },
  {
    id: "ua-salo",
    title: "Salo",
    cuisine: "Ukrainian",
    countryIso: "UA",
    summary:
      "Cured pork fat, sliced thin and eaten with bread, garlic, and pickles.",
    history:
      "Traditional peasant food providing energy for hard labor, cultural symbol of Ukraine.",
    recipeUrl: "https://www.nationaldishes.org/ukraine/salo/",
    sources: [
      "https://www.nationaldishes.org/ukraine/salo/",
      "https://en.wikipedia.org/wiki/Salo_(food)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "ua-kyiv-cake",
    title: "Kyiv Cake",
    cuisine: "Ukrainian",
    countryIso: "UA",
    summary:
      "Layered meringue cake with hazelnuts and buttercream, capital city's signature dessert.",
    history:
      "Created in 1956 by Kyiv confectionery factory, became symbol of Ukrainian capital.",
    recipeUrl: "https://www.nationaldishes.org/ukraine/kyiv-cake/",
    sources: [
      "https://www.nationaldishes.org/ukraine/kyiv-cake/",
      "https://en.wikipedia.org/wiki/Kyiv_cake"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Belarus (4 dishes)
  {
    id: "by-draniki",
    title: "Draniki",
    cuisine: "Belarusian",
    countryIso: "BY",
    summary:
      "Potato pancakes fried crispy, served with sour cream, national dish.",
    history:
      "National dish of Belarus, reflects potato's central role in Belarusian cuisine.",
    recipeUrl: "https://www.nationaldishes.org/belarus/draniki/",
    sources: [
      "https://www.nationaldishes.org/belarus/draniki/",
      "https://en.wikipedia.org/wiki/Draniki"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "by-machanka",
    title: "Machanka",
    cuisine: "Belarusian",
    countryIso: "BY",
    summary:
      "Thick gravy with pork and sausage, served with potato pancakes.",
    history:
      "Traditional Belarusian sauce dish, often served at celebrations and gatherings.",
    recipeUrl: "https://www.nationaldishes.org/belarus/machanka/",
    sources: [
      "https://www.nationaldishes.org/belarus/machanka/",
      "https://en.wikipedia.org/wiki/Machanka"
    ],
    signals: ["main"]
  },
  {
    id: "by-syrniki",
    title: "Syrniki",
    cuisine: "Belarusian",
    countryIso: "BY",
    summary:
      "Fried cottage cheese pancakes with sour cream, jam, or honey.",
    history:
      "Traditional Slavic breakfast, sweet comfort food popular across Belarus.",
    recipeUrl: "https://www.nationaldishes.org/belarus/syrniki/",
    sources: [
      "https://www.nationaldishes.org/belarus/syrniki/",
      "https://en.wikipedia.org/wiki/Syrniki"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "by-kletski",
    title: "Kletski",
    cuisine: "Belarusian",
    countryIso: "BY",
    summary:
      "Small potato dumplings in broth or with bacon, simple peasant food.",
    history:
      "Traditional Belarusian dumpling, reflects potato-based cuisine of the region.",
    recipeUrl: "https://www.nationaldishes.org/belarus/kletski/",
    sources: [
      "https://en.wikipedia.org/wiki/Belarusian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  // Moldova (4 dishes)
  {
    id: "md-mamaliga",
    title: "Mămăligă",
    cuisine: "Moldovan",
    countryIso: "MD",
    summary:
      "Cornmeal porridge served with cheese, sour cream, or stew, staple food.",
    history:
      "National dish shared with Romania, daily bread substitute for centuries.",
    recipeUrl: "https://www.nationaldishes.org/moldova/mamaliga/",
    sources: [
      "https://www.nationaldishes.org/moldova/mamaliga/",
      "https://en.wikipedia.org/wiki/M%C4%83m%C4%83lig%C4%83"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "md-placinte",
    title: "Plăcintă",
    cuisine: "Moldovan",
    countryIso: "MD",
    summary:
      "Flaky pastry filled with cheese, potatoes, cabbage, or apples.",
    history:
      "Traditional Moldovan pastry for celebrations, each family has secret recipe.",
    recipeUrl: "https://www.nationaldishes.org/moldova/placinta/",
    sources: [
      "https://www.nationaldishes.org/moldova/placinta/",
      "https://en.wikipedia.org/wiki/Pl%C4%83cint%C4%83"
    ],
    signals: ["snack"]
  },
  {
    id: "md-zeama",
    title: "Zeamă",
    cuisine: "Moldovan",
    countryIso: "MD",
    summary:
      "Chicken soup with homemade noodles, vegetables, and lovage herb.",
    history:
      "Traditional soup for celebrations and hangovers, comfort food at every wedding.",
    recipeUrl: "https://www.nationaldishes.org/moldova/zeama/",
    sources: [
      "https://www.nationaldishes.org/moldova/zeama/",
      "https://en.wikipedia.org/wiki/Zeam%C4%83"
    ],
    signals: ["appetizer"]
  },
  {
    id: "md-cozonac",
    title: "Cozonac",
    cuisine: "Moldovan",
    countryIso: "MD",
    summary:
      "Sweet bread with walnut or cocoa swirl, Easter and Christmas tradition.",
    history:
      "Holiday bread brought to Moldova from Ottoman influence via Romania.",
    recipeUrl: "https://www.nationaldishes.org/moldova/cozonac/",
    sources: [
      "https://en.wikipedia.org/wiki/Cozonac"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Luxembourg (4 dishes)
  {
    id: "lu-judd-mat-gaardebounen",
    title: "Judd mat Gaardebounen",
    cuisine: "Luxembourgish",
    countryIso: "LU",
    summary:
      "Smoked pork collar with broad beans in cream sauce, national dish.",
    history:
      "Traditional Luxembourg dish combining German and French influences.",
    recipeUrl: "https://www.nationaldishes.org/luxembourg/judd-mat-gaardebounen/",
    sources: [
      "https://www.nationaldishes.org/luxembourg/judd-mat-gaardebounen/",
      "https://en.wikipedia.org/wiki/Judd_mat_Gaardebounen"
    ],
    signals: ["main"]
  },
  {
    id: "lu-bouneschlupp",
    title: "Bouneschlupp",
    cuisine: "Luxembourgish",
    countryIso: "LU",
    summary:
      "Green bean soup with potatoes, bacon, and cream, comfort food.",
    history:
      "Traditional Luxembourg soup, reflects agricultural heritage and simple cooking.",
    recipeUrl: "https://www.nationaldishes.org/luxembourg/bouneschlupp/",
    sources: [
      "https://www.nationaldishes.org/luxembourg/bouneschlupp/",
      "https://en.wikipedia.org/wiki/Bouneschlupp"
    ],
    signals: ["appetizer"]
  },
  {
    id: "lu-kuddelfleck",
    title: "Kuddelfleck",
    cuisine: "Luxembourgish",
    countryIso: "LU",
    summary:
      "Tripe in tomato sauce with wine and vegetables, traditional working-class dish.",
    history:
      "Luxembourgish take on French tripe dishes, popular at Schueberfouer fair.",
    recipeUrl: "https://www.nationaldishes.org/luxembourg/kuddelfleck/",
    sources: [
      "https://en.wikipedia.org/wiki/Luxembourg_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "lu-quetschentaart",
    title: "Quetschentaart",
    cuisine: "Luxembourgish",
    countryIso: "LU",
    summary:
      "Plum tart with custard, late summer tradition using local damson plums.",
    history:
      "Seasonal dessert celebrating Luxembourg's plum harvest every autumn.",
    recipeUrl: "https://www.nationaldishes.org/luxembourg/quetschentaart/",
    sources: [
      "https://en.wikipedia.org/wiki/Luxembourg_cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Malta (4 dishes)
  {
    id: "mt-pastizzi",
    title: "Pastizzi",
    cuisine: "Maltese",
    countryIso: "MT",
    summary:
      "Flaky diamond-shaped pastries filled with ricotta or mushy peas.",
    history:
      "National snack of Malta, sold in pastizzerias, eaten for breakfast or anytime.",
    recipeUrl: "https://www.nationaldishes.org/malta/pastizzi/",
    sources: [
      "https://www.nationaldishes.org/malta/pastizzi/",
      "https://en.wikipedia.org/wiki/Pastizzi"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "mt-rabbit-stew",
    title: "Stuffat tal-Fenek",
    cuisine: "Maltese",
    countryIso: "MT",
    summary:
      "Rabbit stew in red wine with tomatoes, garlic, and herbs, national dish.",
    history:
      "Malta's national dish, rabbit became staple protein during Knights' rule.",
    recipeUrl: "https://www.nationaldishes.org/malta/rabbit-stew/",
    sources: [
      "https://www.nationaldishes.org/malta/rabbit-stew/",
      "https://en.wikipedia.org/wiki/Stuffat_tal-Fenek"
    ],
    signals: ["main"]
  },
  {
    id: "mt-ftira",
    title: "Ftira",
    cuisine: "Maltese",
    countryIso: "MT",
    summary:
      "Maltese sourdough bread with toppings like tuna, capers, and tomatoes.",
    history:
      "Traditional Maltese flatbread, EU protected traditional specialty.",
    recipeUrl: "https://www.nationaldishes.org/malta/ftira/",
    sources: [
      "https://www.nationaldishes.org/malta/ftira/",
      "https://en.wikipedia.org/wiki/Ftira"
    ],
    signals: ["main"]
  },
  {
    id: "mt-imqaret",
    title: "Imqaret",
    cuisine: "Maltese",
    countryIso: "MT",
    summary:
      "Deep-fried date-filled pastries, sweet street food treat.",
    history:
      "Traditional Maltese sweet with Arab influences, popular at village feasts.",
    recipeUrl: "https://www.nationaldishes.org/malta/imqaret/",
    sources: [
      "https://www.nationaldishes.org/malta/imqaret/",
      "https://en.wikipedia.org/wiki/Imqaret"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Cyprus (4 dishes)
  {
    id: "cy-halloumi",
    title: "Halloumi",
    cuisine: "Cypriot",
    countryIso: "CY",
    summary:
      "Semi-hard cheese from sheep and goat milk, grilled or fried, squeaky texture.",
    history:
      "Traditional Cypriot cheese dating back to Byzantine era, now international favorite.",
    recipeUrl: "https://www.nationaldishes.org/cyprus/halloumi/",
    sources: [
      "https://www.nationaldishes.org/cyprus/halloumi/",
      "https://en.wikipedia.org/wiki/Halloumi"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "cy-souvla",
    title: "Souvla",
    cuisine: "Cypriot",
    countryIso: "CY",
    summary:
      "Large chunks of lamb or pork grilled slowly on skewers, Sunday tradition.",
    history:
      "Cypriot barbecue tradition, social event where meat is slow-cooked over charcoal.",
    recipeUrl: "https://www.nationaldishes.org/cyprus/souvla/",
    sources: [
      "https://www.nationaldishes.org/cyprus/souvla/",
      "https://en.wikipedia.org/wiki/Souvla"
    ],
    signals: ["main"]
  },
  {
    id: "cy-meze",
    title: "Cypriot Meze",
    cuisine: "Cypriot",
    countryIso: "CY",
    summary:
      "Selection of 20-30 small dishes including dips, grilled meats, and vegetables.",
    history:
      "Traditional Cypriot way of dining, blending Greek and Turkish mezze traditions.",
    recipeUrl: "https://www.nationaldishes.org/cyprus/meze/",
    sources: [
      "https://www.nationaldishes.org/cyprus/meze/",
      "https://en.wikipedia.org/wiki/Cypriot_cuisine#Meze"
    ],
    signals: ["appetizer"]
  },
  {
    id: "cy-loukoumades",
    title: "Loukoumades",
    cuisine: "Cypriot",
    countryIso: "CY",
    summary:
      "Fried honey puffs with cinnamon and nuts, ancient dessert.",
    history:
      "Dating to ancient Greece, earliest recorded dessert, served at Cypriot celebrations.",
    recipeUrl: "https://www.nationaldishes.org/cyprus/loukoumades/",
    sources: [
      "https://www.nationaldishes.org/cyprus/loukoumades/",
      "https://en.wikipedia.org/wiki/Loukoumades"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Andorra (4 dishes)
  {
    id: "ad-escudella",
    title: "Escudella",
    cuisine: "Andorran",
    countryIso: "AD",
    summary:
      "Hearty stew with meat, vegetables, and pasta, traditional winter dish.",
    history:
      "Catalan-influenced mountain stew, sustaining dish for Pyrenees shepherds.",
    recipeUrl: "https://www.nationaldishes.org/andorra/escudella/",
    sources: [
      "https://www.nationaldishes.org/andorra/escudella/",
      "https://en.wikipedia.org/wiki/Escudella_i_carn_d%27olla"
    ],
    signals: ["main"]
  },
  {
    id: "ad-trinxat",
    title: "Trinxat",
    cuisine: "Andorran",
    countryIso: "AD",
    summary:
      "Mashed potato and cabbage pancake with bacon, mountain comfort food.",
    history:
      "Traditional mountain dish from Cerdanya valley, simple peasant food.",
    recipeUrl: "https://www.nationaldishes.org/andorra/trinxat/",
    sources: [
      "https://www.nationaldishes.org/andorra/trinxat/",
      "https://en.wikipedia.org/wiki/Trinxat"
    ],
    signals: ["main"]
  },
  {
    id: "ad-coca",
    title: "Coca",
    cuisine: "Andorran",
    countryIso: "AD",
    summary:
      "Savory or sweet flatbread with various toppings, Catalan influence.",
    history:
      "Traditional Catalan pastry adapted in Andorra, versatile meal or dessert.",
    recipeUrl: "https://www.nationaldishes.org/andorra/coca/",
    sources: [
      "https://en.wikipedia.org/wiki/Coca_(pastry)"
    ],
    signals: ["snack"]
  },
  {
    id: "ad-crema-catalana",
    title: "Crema Catalana",
    cuisine: "Andorran",
    countryIso: "AD",
    summary:
      "Custard dessert with caramelized sugar top, Catalan cream.",
    history:
      "Catalan dessert popular in Andorra, similar to crème brûlée but with citrus.",
    recipeUrl: "https://www.nationaldishes.org/andorra/crema-catalana/",
    sources: [
      "https://en.wikipedia.org/wiki/Crema_catalana"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Monaco (4 dishes)
  {
    id: "mc-barbajuan",
    title: "Barbajuan",
    cuisine: "Monégasque",
    countryIso: "MC",
    summary:
      "Fried pastry filled with Swiss chard, ricotta, and Parmesan, national dish.",
    history:
      "Monaco's national dish, crispy fritter traditionally eaten during National Day.",
    recipeUrl: "https://www.nationaldishes.org/monaco/barbajuan/",
    sources: [
      "https://www.nationaldishes.org/monaco/barbajuan/",
      "https://en.wikipedia.org/wiki/Barbajuan"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "mc-socca",
    title: "Socca",
    cuisine: "Monégasque",
    countryIso: "MC",
    summary:
      "Chickpea flour pancake cooked on large griddle, street food.",
    history:
      "Nice and Monaco tradition, simple Mediterranean street food from chickpea flour.",
    recipeUrl: "https://www.nationaldishes.org/monaco/socca/",
    sources: [
      "https://en.wikipedia.org/wiki/Socca"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "mc-fougasse",
    title: "Fougasse",
    cuisine: "Monégasque",
    countryIso: "MC",
    summary:
      "Flatbread with olive oil and herbs, sometimes filled with olives or cheese.",
    history:
      "Traditional Provençal bread popular in Monaco, dates back to Roman times.",
    recipeUrl: "https://www.nationaldishes.org/monaco/fougasse/",
    sources: [
      "https://en.wikipedia.org/wiki/Foug asse"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "mc-tarte-tropezienne",
    title: "Tarte Tropézienne",
    cuisine: "Monégasque",
    countryIso: "MC",
    summary:
      "Brioche filled with cream, popular on French Riviera including Monaco.",
    history:
      "Created in 1950s Saint-Tropez, became favorite throughout Côte d'Azur.",
    recipeUrl: "https://www.nationaldishes.org/monaco/tarte-tropezienne/",
    sources: [
      "https://en.wikipedia.org/wiki/Tarte_Tropézienne"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // San Marino (4 dishes)
  {
    id: "sm-torta-tre-monti",
    title: "Torta Tre Monti",
    cuisine: "Sammarinese",
    countryIso: "SM",
    summary:
      "Wafer cake with chocolate and hazelnut cream, representing three towers.",
    history:
      "National dessert of San Marino, layers represent the three peaks of Mount Titano.",
    recipeUrl: "https://www.nationaldishes.org/san-marino/torta-tre-monti/",
    sources: [
      "https://en.wikipedia.org/wiki/Torta_Tre_Monti"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "sm-passatelli",
    title: "Passatelli",
    cuisine: "Sammarinese",
    countryIso: "SM",
    summary:
      "Pasta made from breadcrumbs, eggs, and Parmesan, served in broth.",
    history:
      "Traditional Romagna region pasta, popular in San Marino for centuries.",
    recipeUrl: "https://www.nationaldishes.org/san-marino/passatelli/",
    sources: [
      "https://en.wikipedia.org/wiki/Passatelli"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "sm-faggioli-con-cotiche",
    title: "Fagioli con Cotiche",
    cuisine: "Sammarinese",
    countryIso: "SM",
    summary:
      "Beans with pork rind in tomato sauce, hearty traditional dish.",
    history:
      "Traditional peasant food of San Marino, using simple local ingredients.",
    recipeUrl: "https://www.nationaldishes.org/san-marino/fagioli-con-cotiche/",
    sources: [
      "https://en.wikipedia.org/wiki/Sammarinese_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "sm-bustrengo",
    title: "Bustrengo",
    cuisine: "Sammarinese",
    countryIso: "SM",
    summary:
      "Sweet polenta cake with dried fruit, apples, and pine nuts.",
    history:
      "Traditional autumn dessert from Romagna region, shared with San Marino.",
    recipeUrl: "https://www.nationaldishes.org/san-marino/bustrengo/",
    sources: [
      "https://en.wikipedia.org/wiki/Sammarinese_cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Vatican City (4 dishes)
  {
    id: "va-saltimbocca",
    title: "Saltimbocca alla Romana",
    cuisine: "Vatican",
    countryIso: "VA",
    summary:
      "Veal topped with prosciutto and sage, pan-fried in butter and white wine.",
    history:
      "Classic Roman dish served in Vatican, name means jump in the mouth.",
    recipeUrl: "https://www.nationaldishes.org/vatican/saltimbocca/",
    sources: [
      "https://en.wikipedia.org/wiki/Saltimbocca"
    ],
    signals: ["main"]
  },
  {
    id: "va-carciofi",
    title: "Carciofi alla Romana",
    cuisine: "Vatican",
    countryIso: "VA",
    summary:
      "Roman-style artichokes braised with mint and garlic, tender and flavorful.",
    history:
      "Traditional Roman dish served in Vatican City, spring specialty.",
    recipeUrl: "https://www.nationaldishes.org/vatican/carciofi/",
    sources: [
      "https://en.wikipedia.org/wiki/Carciofi_alla_romana"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "va-supplì",
    title: "Supplì",
    cuisine: "Vatican",
    countryIso: "VA",
    summary:
      "Fried rice balls with tomato sauce and mozzarella, Roman street food.",
    history:
      "Roman snack dating to 19th century, popular throughout Vatican City area.",
    recipeUrl: "https://www.nationaldishes.org/vatican/suppli/",
    sources: [
      "https://en.wikipedia.org/wiki/Suppl%C3%AC"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "va-maritozzo",
    title: "Maritozzo",
    cuisine: "Vatican",
    countryIso: "VA",
    summary:
      "Sweet bun filled with whipped cream, traditional Roman breakfast.",
    history:
      "Ancient Roman sweet bread, traditionally given as engagement gift.",
    recipeUrl: "https://www.nationaldishes.org/vatican/maritozzo/",
    sources: [
      "https://en.wikipedia.org/wiki/Maritozzo"
    ],
    signals: ["dessert", "vegetarian"]
  }
] as const;
