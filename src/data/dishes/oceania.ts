/**
 * Oceania dishes
 * 14 countries across Australia, New Zealand, and Pacific Islands
 * 56 dishes total (4 dishes per country)
 */

export const oceaniaDishes = [
  // Australia (4 dishes)
  {
    id: "au-meat-pie",
    title: "Meat Pie",
    cuisine: "Australian",
    countryIso: "AU",
    summary:
      "Hand-sized pastry filled with minced meat and gravy, topped with tomato sauce, Australian icon.",
    history:
      "Brought by British colonists in 1800s, became quintessential Aussie comfort food at footy matches and bakeries.",
    recipeUrl: "https://www.nationaldishes.org/australia/meat-pie/",
    sources: [
      "https://www.nationaldishes.org/australia/meat-pie/",
      "https://en.wikipedia.org/wiki/Meat_pie_(Australia_and_New_Zealand)"
    ],
    signals: ["main"]
  },
  {
    id: "au-lamington",
    title: "Lamington",
    cuisine: "Australian",
    countryIso: "AU",
    summary:
      "Sponge cake cubes dipped in chocolate icing and rolled in desiccated coconut.",
    history:
      "Named after Lord Lamington, Queensland governor in 1900s, now served at fundraisers and celebrations nationwide.",
    recipeUrl: "https://www.nationaldishes.org/australia/lamington/",
    sources: [
      "https://www.nationaldishes.org/australia/lamington/",
      "https://en.wikipedia.org/wiki/Lamington"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "au-pavlova",
    title: "Pavlova",
    cuisine: "Australian",
    countryIso: "AU",
    summary:
      "Meringue dessert with crisp crust and soft marshmallow center, topped with cream and fresh fruit.",
    history:
      "Created for Russian ballerina Anna Pavlova's 1920s tour, disputed with New Zealand as national dessert.",
    recipeUrl: "https://www.nationaldishes.org/australia/pavlova/",
    sources: [
      "https://www.nationaldishes.org/australia/pavlova/",
      "https://en.wikipedia.org/wiki/Pavlova_(dessert)"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "au-barramundi",
    title: "Barramundi",
    cuisine: "Australian",
    countryIso: "AU",
    summary:
      "Grilled or pan-fried native fish with crispy skin, served with lemon myrtle and native herbs.",
    history:
      "Indigenous Australian fish eaten for thousands of years, now restaurant staple showcasing native ingredients.",
    recipeUrl: "https://www.nationaldishes.org/australia/barramundi/",
    sources: [
      "https://www.nationaldishes.org/australia/barramundi/",
      "https://en.wikipedia.org/wiki/Barramundi"
    ],
    signals: ["main"]
  },
  // New Zealand (4 dishes)
  {
    id: "nz-hangi",
    title: "Hāngi",
    cuisine: "New Zealand",
    countryIso: "NZ",
    summary:
      "Meat and vegetables slow-cooked in underground earth oven, smoky and tender Māori feast.",
    history:
      "Traditional Māori cooking method for centuries, prepared for special gatherings and celebrations (hui).",
    recipeUrl: "https://www.nationaldishes.org/new-zealand/hangi/",
    sources: [
      "https://www.nationaldishes.org/new-zealand/hangi/",
      "https://en.wikipedia.org/wiki/H%C4%81ngi"
    ],
    signals: ["main"]
  },
  {
    id: "nz-pavlova",
    title: "Pavlova",
    cuisine: "New Zealand",
    countryIso: "NZ",
    summary:
      "Meringue dessert with soft center, whipped cream, and kiwifruit, claimed as New Zealand creation.",
    history:
      "Evidence suggests Wellington hotel chef created it in 1920s for Pavlova's tour, national pride dessert.",
    recipeUrl: "https://www.nationaldishes.org/new-zealand/pavlova/",
    sources: [
      "https://www.nationaldishes.org/new-zealand/pavlova/",
      "https://en.wikipedia.org/wiki/Pavlova_(dessert)"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "nz-fish-and-chips",
    title: "Fish and Chips",
    cuisine: "New Zealand",
    countryIso: "NZ",
    summary:
      "Battered fish (often snapper or tarakihi) with thick-cut chips, wrapped in paper from local takeaway.",
    history:
      "British colonial tradition adapted with local fish, Friday night staple eaten at the beach.",
    recipeUrl: "https://www.nationaldishes.org/new-zealand/fish-and-chips/",
    sources: [
      "https://www.nationaldishes.org/new-zealand/fish-and-chips/",
      "https://en.wikipedia.org/wiki/Fish_and_chips"
    ],
    signals: ["main"]
  },
  {
    id: "nz-hokey-pokey",
    title: "Hokey Pokey Ice Cream",
    cuisine: "New Zealand",
    countryIso: "NZ",
    summary:
      "Vanilla ice cream with crunchy honeycomb toffee pieces, New Zealand's favorite flavor.",
    history:
      "Created in 1940s, hokey pokey (honeycomb candy) embedded in ice cream became Kiwi icon.",
    recipeUrl: "https://www.nationaldishes.org/new-zealand/hokey-pokey/",
    sources: [
      "https://www.nationaldishes.org/new-zealand/hokey-pokey/",
      "https://en.wikipedia.org/wiki/Hokey_pokey_(ice_cream)"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Papua New Guinea (4 dishes)
  {
    id: "pg-mumu",
    title: "Mumu",
    cuisine: "Papua New Guinean",
    countryIso: "PG",
    summary:
      "Pork, sweet potato, and greens wrapped in banana leaves, cooked in earth oven with hot stones.",
    history:
      "Traditional Highlands cooking method for feasts and ceremonies, communal preparation brings villages together.",
    recipeUrl: "https://www.nationaldishes.org/papua-new-guinea/mumu/",
    sources: [
      "https://www.nationaldishes.org/papua-new-guinea/mumu/",
      "https://en.wikipedia.org/wiki/Earth_oven"
    ],
    signals: ["main"]
  },
  {
    id: "pg-sago",
    title: "Sago",
    cuisine: "Papua New Guinean",
    countryIso: "PG",
    summary:
      "Starch extracted from sago palm trunk, formed into dumplings or porridge, staple carbohydrate.",
    history:
      "Ancient staple food of lowland communities, labor-intensive processing but crucial subsistence crop for millennia.",
    recipeUrl: "https://www.nationaldishes.org/papua-new-guinea/sago/",
    sources: [
      "https://www.nationaldishes.org/papua-new-guinea/sago/",
      "https://en.wikipedia.org/wiki/Sago"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "pg-kokoda",
    title: "Kokoda",
    cuisine: "Papua New Guinean",
    countryIso: "PG",
    summary:
      "Raw fish marinated in lime juice and coconut cream with vegetables, coastal delicacy.",
    history:
      "Traditional coastal dish similar to ceviche, prepared fresh with local catch and coconuts.",
    recipeUrl: "https://www.nationaldishes.org/papua-new-guinea/kokoda/",
    sources: [
      "https://www.nationaldishes.org/papua-new-guinea/kokoda/",
      "https://en.wikipedia.org/wiki/Kokoda_(dish)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "pg-kaukau",
    title: "Kaukau (Sweet Potato)",
    cuisine: "Papua New Guinean",
    countryIso: "PG",
    summary:
      "Roasted or steamed sweet potato, primary staple food eaten at every meal in the Highlands.",
    history:
      "Introduced 300 years ago, transformed Highland agriculture and became dietary cornerstone for most Papua New Guineans.",
    recipeUrl: "https://www.nationaldishes.org/papua-new-guinea/kaukau/",
    sources: [
      "https://www.nationaldishes.org/papua-new-guinea/kaukau/",
      "https://en.wikipedia.org/wiki/Sweet_potato"
    ],
    signals: ["main", "vegetarian"]
  },
  // Fiji (4 dishes)
  {
    id: "fj-kokoda",
    title: "Kokoda",
    cuisine: "Fijian",
    countryIso: "FJ",
    summary:
      "Raw fish cured in lime juice with coconut cream, onions, tomatoes, and chili, Fiji's national dish.",
    history:
      "Traditional Fijian ceviche served in coconut shell, ceremonial and everyday food reflecting island abundance.",
    recipeUrl: "https://www.nationaldishes.org/fiji/kokoda/",
    sources: [
      "https://www.nationaldishes.org/fiji/kokoda/",
      "https://en.wikipedia.org/wiki/Kokoda_(dish)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "fj-lovo",
    title: "Lovo",
    cuisine: "Fijian",
    countryIso: "FJ",
    summary:
      "Feast of meat, fish, and root vegetables wrapped in banana leaves, cooked in underground earth oven.",
    history:
      "Ancient Fijian cooking tradition for communal gatherings, central to celebrations and Sunday feasts.",
    recipeUrl: "https://www.nationaldishes.org/fiji/lovo/",
    sources: [
      "https://www.nationaldishes.org/fiji/lovo/",
      "https://en.wikipedia.org/wiki/Earth_oven"
    ],
    signals: ["main"]
  },
  {
    id: "fj-palusami",
    title: "Palusami",
    cuisine: "Fijian",
    countryIso: "FJ",
    summary:
      "Taro leaves with coconut cream and onions, wrapped and baked until creamy, rich side dish.",
    history:
      "Traditional Pacific dish found across islands, taro leaves and coconut fundamental to Fijian cuisine.",
    recipeUrl: "https://www.nationaldishes.org/fiji/palusami/",
    sources: [
      "https://www.nationaldishes.org/fiji/palusami/",
      "https://en.wikipedia.org/wiki/Palusami"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "fj-rourou",
    title: "Rourou",
    cuisine: "Fijian",
    countryIso: "FJ",
    summary:
      "Taro leaves cooked in coconut milk with onions and garlic, creamy green vegetable dish.",
    history:
      "Staple vegetable preparation using abundant taro plants, nutritious greens enriched with coconut.",
    recipeUrl: "https://www.nationaldishes.org/fiji/rourou/",
    sources: [
      "https://www.nationaldishes.org/fiji/rourou/",
      "https://en.wikipedia.org/wiki/Taro"
    ],
    signals: ["main", "vegetarian"]
  },
  // Solomon Islands (4 dishes)
  {
    id: "sb-poi",
    title: "Poi",
    cuisine: "Solomon Islander",
    countryIso: "SB",
    summary:
      "Fermented taro or cassava pudding with starchy texture, traditional staple food.",
    history:
      "Ancient Polynesian fermentation technique, poi sustains island communities as portable preserved food.",
    recipeUrl: "https://www.nationaldishes.org/solomon-islands/poi/",
    sources: [
      "https://www.nationaldishes.org/solomon-islands/poi/",
      "https://en.wikipedia.org/wiki/Poi_(food)"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "sb-cassava-pudding",
    title: "Cassava Pudding",
    cuisine: "Solomon Islander",
    countryIso: "SB",
    summary:
      "Grated cassava mixed with coconut cream and sugar, wrapped in leaves and baked.",
    history:
      "Traditional dessert using cassava staple crop, coconut sweetness makes special occasion treat.",
    recipeUrl: "https://www.nationaldishes.org/solomon-islands/cassava-pudding/",
    sources: [
      "https://www.nationaldishes.org/solomon-islands/cassava-pudding/",
      "https://en.wikipedia.org/wiki/Cassava"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "sb-tuluk",
    title: "Tuluk",
    cuisine: "Solomon Islander",
    countryIso: "SB",
    summary:
      "Fish and taro leaf parcels cooked in bamboo tubes over fire, smoky traditional meal.",
    history:
      "Indigenous cooking method using bamboo as natural vessel, imparts unique flavor to island ingredients.",
    recipeUrl: "https://www.nationaldishes.org/solomon-islands/tuluk/",
    sources: [
      "https://www.nationaldishes.org/solomon-islands/tuluk/",
      "https://en.wikipedia.org/wiki/Bamboo_cooking"
    ],
    signals: ["main"]
  },
  {
    id: "sb-coconut-crab",
    title: "Coconut Crab",
    cuisine: "Solomon Islander",
    countryIso: "SB",
    summary:
      "Large land crab roasted whole, sweet meat flavored by coconut diet, island delicacy.",
    history:
      "Prized food source for centuries, largest land arthropod hunted sustainably for special occasions.",
    recipeUrl: "https://www.nationaldishes.org/solomon-islands/coconut-crab/",
    sources: [
      "https://www.nationaldishes.org/solomon-islands/coconut-crab/",
      "https://en.wikipedia.org/wiki/Coconut_crab"
    ],
    signals: ["main"]
  },
  // Vanuatu (4 dishes)
  {
    id: "vu-lap-lap",
    title: "Lap Lap",
    cuisine: "Ni-Vanuatu",
    countryIso: "VU",
    summary:
      "Grated yam or taro mixed with coconut cream, wrapped in banana leaves and baked, national dish.",
    history:
      "Vanuatu's most iconic dish, each island has variations with local root vegetables and additions.",
    recipeUrl: "https://www.nationaldishes.org/vanuatu/lap-lap/",
    sources: [
      "https://www.nationaldishes.org/vanuatu/lap-lap/",
      "https://en.wikipedia.org/wiki/Laplap"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "vu-tuluk",
    title: "Tuluk",
    cuisine: "Ni-Vanuatu",
    countryIso: "VU",
    summary:
      "Meat or fish with island cabbage cooked in bamboo tubes, sealed and roasted over coals.",
    history:
      "Traditional Melanesian cooking technique, bamboo imparts earthy flavor while steaming contents.",
    recipeUrl: "https://www.nationaldishes.org/vanuatu/tuluk/",
    sources: [
      "https://www.nationaldishes.org/vanuatu/tuluk/",
      "https://en.wikipedia.org/wiki/Bamboo_cooking"
    ],
    signals: ["main"]
  },
  {
    id: "vu-simboro",
    title: "Simboro",
    cuisine: "Ni-Vanuatu",
    countryIso: "VU",
    summary:
      "Taro pounded into smooth paste with coconut cream, sweet and savory pudding dessert.",
    history:
      "Ceremonial food prepared for chiefs and important occasions, labor-intensive pounding creates smooth texture.",
    recipeUrl: "https://www.nationaldishes.org/vanuatu/simboro/",
    sources: [
      "https://www.nationaldishes.org/vanuatu/simboro/",
      "https://en.wikipedia.org/wiki/Taro"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "vu-coconut-crab",
    title: "Coconut Crab",
    cuisine: "Ni-Vanuatu",
    countryIso: "VU",
    summary:
      "Giant land crab grilled or baked, prized for sweet coconut-flavored meat.",
    history:
      "Traditional feast food, protected species now with harvest restrictions to ensure sustainability.",
    recipeUrl: "https://www.nationaldishes.org/vanuatu/coconut-crab/",
    sources: [
      "https://www.nationaldishes.org/vanuatu/coconut-crab/",
      "https://en.wikipedia.org/wiki/Coconut_crab"
    ],
    signals: ["main"]
  },
  // Samoa (4 dishes)
  {
    id: "ws-palusami",
    title: "Palusami",
    cuisine: "Samoan",
    countryIso: "WS",
    summary:
      "Young taro leaves with coconut cream and onions, wrapped in leaves and baked in umu oven.",
    history:
      "Classic Samoan dish at every feast, rich coconut sauce soaked into tender taro greens.",
    recipeUrl: "https://www.nationaldishes.org/samoa/palusami/",
    sources: [
      "https://www.nationaldishes.org/samoa/palusami/",
      "https://en.wikipedia.org/wiki/Palusami"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ws-oka",
    title: "Oka",
    cuisine: "Samoan",
    countryIso: "WS",
    summary:
      "Raw fish marinated in lime juice and coconut cream with cucumber and tomato, refreshing salad.",
    history:
      "Samoan version of kokoda, showcases fresh ocean catch with tangy citrus and creamy coconut.",
    recipeUrl: "https://www.nationaldishes.org/samoa/oka/",
    sources: [
      "https://www.nationaldishes.org/samoa/oka/",
      "https://en.wikipedia.org/wiki/Oka_(dish)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "ws-sapasui",
    title: "Sapasui",
    cuisine: "Samoan",
    countryIso: "WS",
    summary:
      "Samoan chop suey with noodles, mixed vegetables, and meat in soy sauce, Asian influence.",
    history:
      "Chinese immigrants introduced chop suey, Samoans adapted it with local ingredients as Sunday favorite.",
    recipeUrl: "https://www.nationaldishes.org/samoa/sapasui/",
    sources: [
      "https://www.nationaldishes.org/samoa/sapasui/",
      "https://en.wikipedia.org/wiki/Chop_suey"
    ],
    signals: ["main"]
  },
  {
    id: "ws-panipopo",
    title: "Panipopo",
    cuisine: "Samoan",
    countryIso: "WS",
    summary:
      "Sweet coconut buns baked in coconut cream sauce, soft and decadent dessert.",
    history:
      "Popular church gathering dessert, sweet rolls absorb rich coconut sauce during baking.",
    recipeUrl: "https://www.nationaldishes.org/samoa/panipopo/",
    sources: [
      "https://www.nationaldishes.org/samoa/panipopo/",
      "https://en.wikipedia.org/wiki/Panipopo"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Kiribati (4 dishes)
  {
    id: "ki-palusami",
    title: "Palusami",
    cuisine: "I-Kiribati",
    countryIso: "KI",
    summary:
      "Taro leaves in coconut cream baked in earth oven, staple vegetable dish of Kiribati.",
    history:
      "Essential dish using abundant taro and coconut, cooked for family meals and celebrations alike.",
    recipeUrl: "https://www.nationaldishes.org/kiribati/palusami/",
    sources: [
      "https://www.nationaldishes.org/kiribati/palusami/",
      "https://en.wikipedia.org/wiki/Palusami"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ki-coconut-toddy",
    title: "Coconut Toddy (Te Karewe)",
    cuisine: "I-Kiribati",
    countryIso: "KI",
    summary:
      "Fermented coconut palm sap, mildly alcoholic traditional drink with sweet-sour taste.",
    history:
      "Ancient beverage tapped from coconut flower stalks, social drink consumed fresh or fermented.",
    recipeUrl: "https://www.nationaldishes.org/kiribati/coconut-toddy/",
    sources: [
      "https://www.nationaldishes.org/kiribati/coconut-toddy/",
      "https://en.wikipedia.org/wiki/Palm_wine"
    ],
    signals: ["drink"]
  },
  {
    id: "ki-te-bwabwai",
    title: "Te Bwabwai",
    cuisine: "I-Kiribati",
    countryIso: "KI",
    summary:
      "Giant swamp taro boiled or baked, massive starchy root vegetable central to feasts.",
    history:
      "Prized crop taking years to mature, reserved for important ceremonies and visiting dignitaries.",
    recipeUrl: "https://www.nationaldishes.org/kiribati/te-bwabwai/",
    sources: [
      "https://www.nationaldishes.org/kiribati/te-bwabwai/",
      "https://en.wikipedia.org/wiki/Cyrtosperma_merkusii"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ki-ika",
    title: "Ika",
    cuisine: "I-Kiribati",
    countryIso: "KI",
    summary:
      "Grilled or raw fish prepared simply with coconut, staple protein from lagoon and ocean.",
    history:
      "Fishing central to I-Kiribati culture, fresh fish eaten daily prepared in various traditional ways.",
    recipeUrl: "https://www.nationaldishes.org/kiribati/ika/",
    sources: [
      "https://www.nationaldishes.org/kiribati/ika/",
      "https://en.wikipedia.org/wiki/Fishing_in_Kiribati"
    ],
    signals: ["main"]
  },
  // Micronesia (4 dishes)
  {
    id: "fm-chicken-kelaguen",
    title: "Chicken Kelaguen",
    cuisine: "Micronesian",
    countryIso: "FM",
    summary:
      "Grilled chicken mixed with lemon juice, coconut, and hot peppers, tangy flavorful dish.",
    history:
      "Traditional Chamorro influence, kelaguen preparation method spread across Micronesian islands.",
    recipeUrl: "https://www.nationaldishes.org/micronesia/chicken-kelaguen/",
    sources: [
      "https://www.nationaldishes.org/micronesia/chicken-kelaguen/",
      "https://en.wikipedia.org/wiki/Kelaguen"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "fm-sakau",
    title: "Sakau",
    cuisine: "Micronesian",
    countryIso: "FM",
    summary:
      "Ceremonial drink from pounded kava root mixed with water, earthy and mildly sedative.",
    history:
      "Sacred beverage in Pohnpei for ceremonies and social occasions, preparation is ritualized.",
    recipeUrl: "https://www.nationaldishes.org/micronesia/sakau/",
    sources: [
      "https://www.nationaldishes.org/micronesia/sakau/",
      "https://en.wikipedia.org/wiki/Kava"
    ],
    signals: ["drink"]
  },
  {
    id: "fm-breadfruit-chips",
    title: "Breadfruit Chips",
    cuisine: "Micronesian",
    countryIso: "FM",
    summary:
      "Thinly sliced breadfruit deep-fried until crispy, popular snack throughout islands.",
    history:
      "Modern adaptation of ancient breadfruit cultivation, crispy snack from staple tree crop.",
    recipeUrl: "https://www.nationaldishes.org/micronesia/breadfruit-chips/",
    sources: [
      "https://www.nationaldishes.org/micronesia/breadfruit-chips/",
      "https://en.wikipedia.org/wiki/Breadfruit"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "fm-coconut-rice",
    title: "Coconut Rice",
    cuisine: "Micronesian",
    countryIso: "FM",
    summary:
      "Rice cooked in coconut milk with pandanus leaves, fragrant and rich side dish.",
    history:
      "Blends Asian rice tradition with Pacific coconut, staple accompaniment to fish and meat.",
    recipeUrl: "https://www.nationaldishes.org/micronesia/coconut-rice/",
    sources: [
      "https://www.nationaldishes.org/micronesia/coconut-rice/",
      "https://en.wikipedia.org/wiki/Coconut_rice"
    ],
    signals: ["main", "vegetarian"]
  },
  // Tonga (4 dishes)
  {
    id: "to-lu-pulu",
    title: "Lu Pulu",
    cuisine: "Tongan",
    countryIso: "TO",
    summary:
      "Corned beef with taro leaves and coconut cream, wrapped in leaves and baked, Tongan comfort food.",
    history:
      "Modern adaptation of traditional lu, tinned corned beef became staple after colonial introduction.",
    recipeUrl: "https://www.nationaldishes.org/tonga/lu-pulu/",
    sources: [
      "https://www.nationaldishes.org/tonga/lu-pulu/",
      "https://en.wikipedia.org/wiki/Palusami"
    ],
    signals: ["main"]
  },
  {
    id: "to-ota-ika",
    title: "Ota Ika",
    cuisine: "Tongan",
    countryIso: "TO",
    summary:
      "Raw fish marinated in citrus and coconut cream with vegetables, Tongan ceviche.",
    history:
      "Traditional way of preparing fresh catch, acidic marinade cures fish while coconut adds richness.",
    recipeUrl: "https://www.nationaldishes.org/tonga/ota-ika/",
    sources: [
      "https://www.nationaldishes.org/tonga/ota-ika/",
      "https://en.wikipedia.org/wiki/Oka_(dish)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "to-ufi",
    title: "Ufi",
    cuisine: "Tongan",
    countryIso: "TO",
    summary:
      "Baked or boiled yam, large starchy tuber central to Tongan diet and cultural identity.",
    history:
      "Sacred crop in Tongan culture, given as tribute to chiefs and essential at every feast.",
    recipeUrl: "https://www.nationaldishes.org/tonga/ufi/",
    sources: [
      "https://www.nationaldishes.org/tonga/ufi/",
      "https://en.wikipedia.org/wiki/Yam_(vegetable)"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "to-topai",
    title: "Topai",
    cuisine: "Tongan",
    countryIso: "TO",
    summary:
      "Dumplings made from flour and coconut milk, boiled in coconut cream, sweet dessert.",
    history:
      "Popular church and family gathering dessert, simple ingredients create filling sweet treat.",
    recipeUrl: "https://www.nationaldishes.org/tonga/topai/",
    sources: [
      "https://www.nationaldishes.org/tonga/topai/",
      "https://en.wikipedia.org/wiki/Dumpling"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Palau (4 dishes)
  {
    id: "pw-bat-soup",
    title: "Fruit Bat Soup",
    cuisine: "Palauan",
    countryIso: "PW",
    summary:
      "Whole fruit bat cooked in coconut milk with ginger and spices, traditional delicacy.",
    history:
      "Ancient protein source now controversial, traditionally prepared for special occasions and honored guests.",
    recipeUrl: "https://www.nationaldishes.org/palau/fruit-bat-soup/",
    sources: [
      "https://www.nationaldishes.org/palau/fruit-bat-soup/",
      "https://en.wikipedia.org/wiki/Megabat"
    ],
    signals: ["main"]
  },
  {
    id: "pw-taro-palauan",
    title: "Taro (Palauan Style)",
    cuisine: "Palauan",
    countryIso: "PW",
    summary:
      "Taro root boiled or steamed plain, served as staple carbohydrate with every meal.",
    history:
      "Fundamental to Palauan diet for millennia, taro patches are family inheritance and cultural heritage.",
    recipeUrl: "https://www.nationaldishes.org/palau/taro/",
    sources: [
      "https://www.nationaldishes.org/palau/taro/",
      "https://en.wikipedia.org/wiki/Taro"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "pw-ulkoy",
    title: "Ulkoy",
    cuisine: "Palauan",
    countryIso: "PW",
    summary:
      "Fried shrimp and vegetable fritters, Filipino influence popular at gatherings.",
    history:
      "Filipino workers introduced this crispy snack, became beloved Palauan party food.",
    recipeUrl: "https://www.nationaldishes.org/palau/ulkoy/",
    sources: [
      "https://www.nationaldishes.org/palau/ulkoy/",
      "https://en.wikipedia.org/wiki/Ukoy"
    ],
    signals: ["snack"]
  },
  {
    id: "pw-coconut-candy",
    title: "Coconut Candy",
    cuisine: "Palauan",
    countryIso: "PW",
    summary:
      "Sweet sticky candy made from coconut cream and sugar, caramelized and chewy.",
    history:
      "Traditional dessert using abundant coconuts, slow-cooked to concentrate sweetness.",
    recipeUrl: "https://www.nationaldishes.org/palau/coconut-candy/",
    sources: [
      "https://www.nationaldishes.org/palau/coconut-candy/",
      "https://en.wikipedia.org/wiki/Coconut"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Marshall Islands (4 dishes)
  {
    id: "mh-barbuq",
    title: "Barbuq",
    cuisine: "Marshallese",
    countryIso: "MH",
    summary:
      "Barbecued chicken or pork marinated in soy sauce, popular at island celebrations.",
    history:
      "American military influence brought barbecue tradition, adapted with local flavors.",
    recipeUrl: "https://www.nationaldishes.org/marshall-islands/barbuq/",
    sources: [
      "https://www.nationaldishes.org/marshall-islands/barbuq/",
      "https://en.wikipedia.org/wiki/Barbecue"
    ],
    signals: ["main"]
  },
  {
    id: "mh-breadfruit-baked",
    title: "Baked Breadfruit",
    cuisine: "Marshallese",
    countryIso: "MH",
    summary:
      "Whole breadfruit roasted over fire until tender, staple carbohydrate with fluffy texture.",
    history:
      "Breadfruit trees central to Marshallese survival, roasting traditional preparation for daily meals.",
    recipeUrl: "https://www.nationaldishes.org/marshall-islands/breadfruit/",
    sources: [
      "https://www.nationaldishes.org/marshall-islands/breadfruit/",
      "https://en.wikipedia.org/wiki/Breadfruit"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "mh-coconut-fish",
    title: "Coconut Fish",
    cuisine: "Marshallese",
    countryIso: "MH",
    summary:
      "Fresh fish baked in coconut cream with onions, simple preparation showcasing ocean catch.",
    history:
      "Traditional fishing culture combined with coconut abundance creates daily sustenance dish.",
    recipeUrl: "https://www.nationaldishes.org/marshall-islands/coconut-fish/",
    sources: [
      "https://www.nationaldishes.org/marshall-islands/coconut-fish/",
      "https://en.wikipedia.org/wiki/Coconut_milk"
    ],
    signals: ["main"]
  },
  {
    id: "mh-pandanus-juice",
    title: "Pandanus Juice",
    cuisine: "Marshallese",
    countryIso: "MH",
    summary:
      "Sweet juice from pandanus fruit, bright orange with unique tropical flavor.",
    history:
      "Pandanus trees sacred in Marshallese culture, fruit juice traditional refreshment and ceremonial drink.",
    recipeUrl: "https://www.nationaldishes.org/marshall-islands/pandanus-juice/",
    sources: [
      "https://www.nationaldishes.org/marshall-islands/pandanus-juice/",
      "https://en.wikipedia.org/wiki/Pandanus"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Nauru (4 dishes)
  {
    id: "nr-coconut-fish",
    title: "Coconut Fish",
    cuisine: "Nauruan",
    countryIso: "NR",
    summary:
      "Fresh tuna cooked in coconut cream, simple preparation of daily catch.",
    history:
      "Traditional subsistence dish before phosphate mining wealth, still eaten alongside imported foods.",
    recipeUrl: "https://www.nationaldishes.org/nauru/coconut-fish/",
    sources: [
      "https://www.nationaldishes.org/nauru/coconut-fish/",
      "https://en.wikipedia.org/wiki/Coconut_milk"
    ],
    signals: ["main"]
  },
  {
    id: "nr-fried-banana",
    title: "Fried Banana",
    cuisine: "Nauruan",
    countryIso: "NR",
    summary:
      "Ripe bananas fried until caramelized, simple sweet snack or dessert.",
    history:
      "Easy preparation of abundant local bananas, comfort food for island life.",
    recipeUrl: "https://www.nationaldishes.org/nauru/fried-banana/",
    sources: [
      "https://www.nationaldishes.org/nauru/fried-banana/",
      "https://en.wikipedia.org/wiki/Banana"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "nr-ika-mata",
    title: "Ika Mata",
    cuisine: "Nauruan",
    countryIso: "NR",
    summary:
      "Raw fish marinated in lime and coconut cream, Nauruan version of Pacific ceviche.",
    history:
      "Ancient preparation method using fresh ocean fish and coconut, staple across Pacific.",
    recipeUrl: "https://www.nationaldishes.org/nauru/ika-mata/",
    sources: [
      "https://www.nationaldishes.org/nauru/ika-mata/",
      "https://en.wikipedia.org/wiki/Oka_(dish)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "nr-coconut-crab",
    title: "Coconut Crab",
    cuisine: "Nauruan",
    countryIso: "NR",
    summary:
      "Large land crab roasted, traditional delicacy now rarely eaten due to scarcity.",
    history:
      "Once abundant on Nauru, overharvesting and habitat loss made this treasure increasingly rare.",
    recipeUrl: "https://www.nationaldishes.org/nauru/coconut-crab/",
    sources: [
      "https://www.nationaldishes.org/nauru/coconut-crab/",
      "https://en.wikipedia.org/wiki/Coconut_crab"
    ],
    signals: ["main"]
  },
  // Tuvalu (4 dishes)
  {
    id: "tv-palusami",
    title: "Palusami",
    cuisine: "Tuvaluan",
    countryIso: "TV",
    summary:
      "Taro leaves in coconut cream, cooked in earth oven, Tuvaluan staple vegetable dish.",
    history:
      "Essential preparation using two most important plants, taro and coconut, foundation of diet.",
    recipeUrl: "https://www.nationaldishes.org/tuvalu/palusami/",
    sources: [
      "https://www.nationaldishes.org/tuvalu/palusami/",
      "https://en.wikipedia.org/wiki/Palusami"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "tv-pulaka",
    title: "Pulaka",
    cuisine: "Tuvaluan",
    countryIso: "TV",
    summary:
      "Giant swamp taro boiled or baked, massive root crop central to Tuvaluan subsistence.",
    history:
      "Grown in special pits, pulaka sustained Tuvaluans through droughts and isolation for centuries.",
    recipeUrl: "https://www.nationaldishes.org/tuvalu/pulaka/",
    sources: [
      "https://www.nationaldishes.org/tuvalu/pulaka/",
      "https://en.wikipedia.org/wiki/Cyrtosperma_merkusii"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "tv-ota-ika",
    title: "Ota Ika",
    cuisine: "Tuvaluan",
    countryIso: "TV",
    summary:
      "Raw fish in lime juice with coconut cream and vegetables, refreshing island salad.",
    history:
      "Daily preparation of fresh lagoon fish, essential protein source for atoll dwellers.",
    recipeUrl: "https://www.nationaldishes.org/tuvalu/ota-ika/",
    sources: [
      "https://www.nationaldishes.org/tuvalu/ota-ika/",
      "https://en.wikipedia.org/wiki/Oka_(dish)"
    ],
    signals: ["appetizer"]
  },
  {
    id: "tv-fekei",
    title: "Fekei",
    cuisine: "Tuvaluan",
    countryIso: "TV",
    summary:
      "Fermented breadfruit paste, preserved staple food with sour taste and soft texture.",
    history:
      "Ancient preservation technique for breadfruit surplus, insurance against lean times on remote atolls.",
    recipeUrl: "https://www.nationaldishes.org/tuvalu/fekei/",
    sources: [
      "https://www.nationaldishes.org/tuvalu/fekei/",
      "https://en.wikipedia.org/wiki/Breadfruit"
    ],
    signals: ["main", "vegetarian"]
  }
] as const;
