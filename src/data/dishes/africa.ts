/**
 * African dishes
 * 54 countries across the continent
 */

export const africaDishes = [
  // Nigeria (already have 3 in legacy, adding 1 more)
  {
    id: "ng-egusi-soup",
    title: "Egusi Soup",
    cuisine: "Nigerian",
    countryIso: "NG",
    summary:
      "Thick soup made from ground melon seeds with leafy greens, meat, and fish in palm oil.",
    history:
      "West African staple across multiple ethnic groups, protein-rich dish eaten with pounded yam or fufu.",
    recipeUrl: "https://www.nationaldishes.org/nigeria/egusi-soup/",
    sources: [
      "https://www.nationaldishes.org/nigeria/egusi-soup/",
      "https://en.wikipedia.org/wiki/Egusi_soup"
    ],
    signals: ["main"]
  },
  // Ethiopia (already have 3 in legacy, adding 1 more)
  {
    id: "et-kitfo",
    title: "Kitfo",
    cuisine: "Ethiopian",
    countryIso: "ET",
    summary:
      "Minced raw beef marinated in mitmita spice and niter kibbeh, served with injera and cottage cheese.",
    history:
      "Traditional dish of the Gurage people, considered a delicacy for special occasions.",
    recipeUrl: "https://www.nationaldishes.org/ethiopia/kitfo/",
    sources: [
      "https://www.nationaldishes.org/ethiopia/kitfo/",
      "https://en.wikipedia.org/wiki/Kitfo"
    ],
    signals: ["main"]
  },
  // Morocco (already have 3 in legacy, adding 1 more)
  {
    id: "ma-couscous",
    title: "Couscous",
    cuisine: "Moroccan",
    countryIso: "MA",
    summary:
      "Steamed semolina grains served with vegetable stew, meat, and chickpeas on Fridays.",
    history:
      "Berber dish dating back centuries, UNESCO Intangible Cultural Heritage, symbol of Maghreb cuisine.",
    recipeUrl: "https://www.nationaldishes.org/morocco/couscous/",
    sources: [
      "https://www.nationaldishes.org/morocco/couscous/",
      "https://en.wikipedia.org/wiki/Couscous"
    ],
    signals: ["main"]
  },
  // Egypt (5 dishes)
  {
    id: "eg-koshari",
    title: "Koshari",
    cuisine: "Egyptian",
    countryIso: "EG",
    summary:
      "Layered rice, lentils, macaroni, and chickpeas topped with tomato sauce and crispy onions.",
    history:
      "Egypt's national dish, invented in the 19th century combining Indian, Italian, and Middle Eastern influences.",
    recipeUrl: "https://www.nationaldishes.org/egypt/koshari/",
    sources: [
      "https://www.nationaldishes.org/egypt/koshari/",
      "https://en.wikipedia.org/wiki/Koshari"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "eg-ful-medames",
    title: "Ful Medames",
    cuisine: "Egyptian",
    countryIso: "EG",
    summary:
      "Slow-cooked fava beans with garlic, lemon, and cumin, served with olive oil and pita.",
    history:
      "Ancient Egyptian dish dating back to pharaonic times, traditional breakfast across Egypt.",
    recipeUrl: "https://www.nationaldishes.org/egypt/ful-medames/",
    sources: [
      "https://www.nationaldishes.org/egypt/ful-medames/",
      "https://en.wikipedia.org/wiki/Ful_medames"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "eg-mahshi",
    title: "Mahshi",
    cuisine: "Egyptian",
    countryIso: "EG",
    summary:
      "Vegetables stuffed with rice, herbs, and sometimes meat, cooked in tomato sauce.",
    history:
      "Ottoman-influenced dish, grape leaves, zucchini, and peppers stuffed for family meals.",
    recipeUrl: "https://www.nationaldishes.org/egypt/mahshi/",
    sources: [
      "https://www.nationaldishes.org/egypt/mahshi/",
      "https://en.wikipedia.org/wiki/Dolma"
    ],
    signals: ["main"]
  },
  {
    id: "eg-molokhia",
    title: "Molokhia",
    cuisine: "Egyptian",
    countryIso: "EG",
    summary:
      "Jute leaf soup with garlic and coriander, served over rice with chicken or rabbit.",
    history:
      "Ancient Egyptian dish, legend says forbidden to pharaohs but eaten by common people.",
    recipeUrl: "https://www.nationaldishes.org/egypt/molokhia/",
    sources: [
      "https://www.nationaldishes.org/egypt/molokhia/",
      "https://en.wikipedia.org/wiki/Mulukhiyah"
    ],
    signals: ["main"]
  },
  {
    id: "eg-basbousa",
    title: "Basbousa",
    cuisine: "Egyptian",
    countryIso: "EG",
    summary:
      "Semolina cake soaked in sweet syrup, topped with almonds or coconut.",
    history:
      "Traditional Middle Eastern dessert, Egyptian version often includes yogurt for moisture.",
    recipeUrl: "https://www.nationaldishes.org/egypt/basbousa/",
    sources: [
      "https://www.nationaldishes.org/egypt/basbousa/",
      "https://en.wikipedia.org/wiki/Basbousa"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // South Africa (5 dishes)
  {
    id: "za-bobotie",
    title: "Bobotie",
    cuisine: "South African",
    countryIso: "ZA",
    summary:
      "Spiced minced meat with curry, dried fruit, and egg custard topping, baked until golden.",
    history:
      "Cape Malay dish from 17th century, combining Dutch and Indonesian influences.",
    recipeUrl: "https://www.nationaldishes.org/south-africa/bobotie/",
    sources: [
      "https://www.nationaldishes.org/south-africa/bobotie/",
      "https://en.wikipedia.org/wiki/Bobotie"
    ],
    signals: ["main"]
  },
  {
    id: "za-braai",
    title: "Braai (BBQ)",
    cuisine: "South African",
    countryIso: "ZA",
    summary:
      "Wood-fired barbecue with boerewors sausage, lamb chops, and chicken, social gathering tradition.",
    history:
      "National heritage day celebrates braai culture, brings together all South African communities.",
    recipeUrl: "https://www.nationaldishes.org/south-africa/braai/",
    sources: [
      "https://www.nationaldishes.org/south-africa/braai/",
      "https://en.wikipedia.org/wiki/Braai"
    ],
    signals: ["main"]
  },
  {
    id: "za-bunny-chow",
    title: "Bunny Chow",
    cuisine: "South African",
    countryIso: "ZA",
    summary:
      "Hollowed bread loaf filled with curry, invented in Durban's Indian community.",
    history:
      "Created in 1940s Durban for Indian workers who needed portable meals, now iconic street food.",
    recipeUrl: "https://www.nationaldishes.org/south-africa/bunny-chow/",
    sources: [
      "https://www.nationaldishes.org/south-africa/bunny-chow/",
      "https://en.wikipedia.org/wiki/Bunny_chow"
    ],
    signals: ["main"]
  },
  {
    id: "za-biltong",
    title: "Biltong",
    cuisine: "South African",
    countryIso: "ZA",
    summary:
      "Air-dried, cured meat seasoned with coriander and vinegar, traditional snack.",
    history:
      "Dutch settlers adapted preservation techniques from indigenous peoples, became SA staple.",
    recipeUrl: "https://www.nationaldishes.org/south-africa/biltong/",
    sources: [
      "https://www.nationaldishes.org/south-africa/biltong/",
      "https://en.wikipedia.org/wiki/Biltong"
    ],
    signals: ["snack"]
  },
  {
    id: "za-melktert",
    title: "Melktert (Milk Tart)",
    cuisine: "South African",
    countryIso: "ZA",
    summary:
      "Creamy milk custard tart dusted with cinnamon, sweet pastry crust.",
    history:
      "Dutch Cape Colony dessert from 1600s, now beloved South African teatime treat.",
    recipeUrl: "https://www.nationaldishes.org/south-africa/melktert/",
    sources: [
      "https://www.nationaldishes.org/south-africa/melktert/",
      "https://en.wikipedia.org/wiki/Melktert"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Kenya (4 dishes)
  {
    id: "ke-ugali",
    title: "Ugali",
    cuisine: "Kenyan",
    countryIso: "KE",
    summary:
      "Maize flour porridge cooked to firm consistency, eaten with hands alongside stews.",
    history:
      "East African staple, introduced when maize arrived from Americas, now Kenya's national dish.",
    recipeUrl: "https://www.nationaldishes.org/kenya/ugali/",
    sources: [
      "https://www.nationaldishes.org/kenya/ugali/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ke-nyama-choma",
    title: "Nyama Choma",
    cuisine: "Kenyan",
    countryIso: "KE",
    summary:
      "Grilled meat, usually goat, roasted over open fire and eaten with hands.",
    history:
      "Social meal central to Kenyan gatherings, name means grilled meat in Swahili.",
    recipeUrl: "https://www.nationaldishes.org/kenya/nyama-choma/",
    sources: [
      "https://www.nationaldishes.org/kenya/nyama-choma/",
      "https://en.wikipedia.org/wiki/Nyama_choma"
    ],
    signals: ["main"]
  },
  {
    id: "ke-sukuma-wiki",
    title: "Sukuma Wiki",
    cuisine: "Kenyan",
    countryIso: "KE",
    summary:
      "Braised collard greens with tomatoes and onions, affordable daily vegetable.",
    history:
      "Name means stretch the week in Swahili, budget-friendly greens eaten throughout East Africa.",
    recipeUrl: "https://www.nationaldishes.org/kenya/sukuma-wiki/",
    sources: [
      "https://www.nationaldishes.org/kenya/sukuma-wiki/",
      "https://en.wikipedia.org/wiki/Sukuma_wiki"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "ke-mandazi",
    title: "Mandazi",
    cuisine: "Kenyan",
    countryIso: "KE",
    summary:
      "Fried dough triangles flavored with cardamom and coconut, eaten for breakfast with tea.",
    history:
      "Swahili coast specialty, similar to doughnuts but less sweet, influenced by Arab traders.",
    recipeUrl: "https://www.nationaldishes.org/kenya/mandazi/",
    sources: [
      "https://www.nationaldishes.org/kenya/mandazi/",
      "https://en.wikipedia.org/wiki/Mandazi"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Ghana (4 dishes)
  {
    id: "gh-jollof-rice",
    title: "Jollof Rice (Ghanaian)",
    cuisine: "Ghanaian",
    countryIso: "GH",
    summary:
      "One-pot rice dish with tomatoes, peppers, and spices, served with fried plantains.",
    history:
      "Ghana claims the best jollof in the friendly West African jollof wars, party staple.",
    recipeUrl: "https://www.nationaldishes.org/ghana/jollof-rice/",
    sources: [
      "https://www.nationaldishes.org/ghana/jollof-rice/",
      "https://en.wikipedia.org/wiki/Jollof_rice"
    ],
    signals: ["main"]
  },
  {
    id: "gh-fufu",
    title: "Fufu",
    cuisine: "Ghanaian",
    countryIso: "GH",
    summary:
      "Pounded cassava and plantain served with light soup or groundnut stew, eaten with hands.",
    history:
      "Traditional Akan dish, pounding technique creates stretchy texture for scooping soups.",
    recipeUrl: "https://www.nationaldishes.org/ghana/fufu/",
    sources: [
      "https://www.nationaldishes.org/ghana/fufu/",
      "https://en.wikipedia.org/wiki/Fufu"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "gh-banku",
    title: "Banku",
    cuisine: "Ghanaian",
    countryIso: "GH",
    summary:
      "Fermented corn and cassava dough served with grilled tilapia and pepper sauce.",
    history:
      "Ga and Ewe people's staple, sour taste from fermentation, coastal Ghana specialty.",
    recipeUrl: "https://www.nationaldishes.org/ghana/banku/",
    sources: [
      "https://www.nationaldishes.org/ghana/banku/",
      "https://en.wikipedia.org/wiki/Banku"
    ],
    signals: ["main"]
  },
  {
    id: "gh-kelewele",
    title: "Kelewele",
    cuisine: "Ghanaian",
    countryIso: "GH",
    summary:
      "Fried spiced plantain cubes with ginger, pepper, and onions, popular street food.",
    history:
      "Evening snack sold by street vendors, addictive sweet-spicy combination.",
    recipeUrl: "https://www.nationaldishes.org/ghana/kelewele/",
    sources: [
      "https://www.nationaldishes.org/ghana/kelewele/",
      "https://en.wikipedia.org/wiki/Kelewele"
    ],
    signals: ["snack", "vegetarian", "spicy"]
  },
  // Senegal (4 dishes)
  {
    id: "sn-thieboudienne",
    title: "Thiéboudienne",
    cuisine: "Senegalese",
    countryIso: "SN",
    summary:
      "Fish and rice with tomato sauce, vegetables, and tamarind, Senegal's national dish.",
    history:
      "Created in Saint-Louis by Penda Mbaye in the 19th century, UNESCO heritage dish.",
    recipeUrl: "https://www.nationaldishes.org/senegal/thieboudienne/",
    sources: [
      "https://www.nationaldishes.org/senegal/thieboudienne/",
      "https://en.wikipedia.org/wiki/Thieboudienne"
    ],
    signals: ["main"]
  },
  {
    id: "sn-yassa",
    title: "Yassa Poulet",
    cuisine: "Senegalese",
    countryIso: "SN",
    summary:
      "Chicken marinated in lemon and onions, grilled and simmered in tangy sauce.",
    history:
      "Casamance region specialty, onion-heavy marinade creates distinctive sweet-sour flavor.",
    recipeUrl: "https://www.nationaldishes.org/senegal/yassa/",
    sources: [
      "https://www.nationaldishes.org/senegal/yassa/",
      "https://en.wikipedia.org/wiki/Yassa_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "sn-mafe",
    title: "Mafé",
    cuisine: "Senegalese",
    countryIso: "SN",
    summary:
      "Peanut stew with meat and vegetables served over rice, rich and creamy.",
    history:
      "Mandinka people's dish spread across West Africa, peanuts introduced from Americas.",
    recipeUrl: "https://www.nationaldishes.org/senegal/mafe/",
    sources: [
      "https://www.nationaldishes.org/senegal/mafe/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main"]
  },
  {
    id: "sn-bissap",
    title: "Bissap",
    cuisine: "Senegalese",
    countryIso: "SN",
    summary:
      "Hibiscus flower drink sweetened and flavored with mint, served cold.",
    history:
      "Traditional West African beverage, refreshing and rich in vitamin C, drunk throughout the day.",
    recipeUrl: "https://www.nationaldishes.org/senegal/bissap/",
    sources: [
      "https://www.nationaldishes.org/senegal/bissap/",
      "https://en.wikipedia.org/wiki/Hibiscus_tea"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Tanzania (4 dishes)
  {
    id: "tz-ugali",
    title: "Ugali (Tanzanian)",
    cuisine: "Tanzanian",
    countryIso: "TZ",
    summary:
      "Maize porridge eaten with fish, meat, or vegetable stews, daily staple.",
    history:
      "Essential to Tanzanian diet, eaten with hands, similar to Kenyan version.",
    recipeUrl: "https://www.nationaldishes.org/tanzania/ugali/",
    sources: [
      "https://www.nationaldishes.org/tanzania/ugali/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "tz-nyama-choma",
    title: "Nyama Choma (Tanzanian)",
    cuisine: "Tanzanian",
    countryIso: "TZ",
    summary:
      "Grilled goat or beef eaten at social gatherings with ugali and beer.",
    history:
      "Swahili coast tradition, similar to Kenyan version, social eating experience.",
    recipeUrl: "https://www.nationaldishes.org/tanzania/nyama-choma/",
    sources: [
      "https://www.nationaldishes.org/tanzania/nyama-choma/",
      "https://en.wikipedia.org/wiki/Nyama_choma"
    ],
    signals: ["main"]
  },
  {
    id: "tz-pilau",
    title: "Pilau",
    cuisine: "Tanzanian",
    countryIso: "TZ",
    summary:
      "Spiced rice with meat, flavored with cardamom, cinnamon, and cloves.",
    history:
      "Arab and Indian Ocean trade influenced Zanzibari and coastal cuisine.",
    recipeUrl: "https://www.nationaldishes.org/tanzania/pilau/",
    sources: [
      "https://www.nationaldishes.org/tanzania/pilau/",
      "https://en.wikipedia.org/wiki/Pilaf"
    ],
    signals: ["main"]
  },
  {
    id: "tz-zanzibar-pizza",
    title: "Zanzibar Pizza",
    cuisine: "Tanzanian",
    countryIso: "TZ",
    summary:
      "Stuffed crepe with meat, vegetables, cheese, and egg, fried on a griddle.",
    history:
      "Stone Town street food fusion, not traditional pizza but uniquely Zanzibari.",
    recipeUrl: "https://www.nationaldishes.org/tanzania/zanzibar-pizza/",
    sources: [
      "https://www.nationaldishes.org/tanzania/zanzibar-pizza/",
      "https://en.wikipedia.org/wiki/Zanzibar_pizza"
    ],
    signals: ["snack"]
  },
  // Tunisia (4 dishes)
  {
    id: "tn-couscous",
    title: "Couscous (Tunisian)",
    cuisine: "Tunisian",
    countryIso: "TN",
    summary:
      "Steamed semolina with fish or lamb, vegetables, and spicy harissa.",
    history:
      "Tunisian Friday tradition, coastal version often features fish instead of meat.",
    recipeUrl: "https://www.nationaldishes.org/tunisia/couscous/",
    sources: [
      "https://www.nationaldishes.org/tunisia/couscous/",
      "https://en.wikipedia.org/wiki/Couscous"
    ],
    signals: ["main"]
  },
  {
    id: "tn-brik",
    title: "Brik",
    cuisine: "Tunisian",
    countryIso: "TN",
    summary:
      "Thin pastry filled with egg, tuna, and capers, deep-fried until crispy.",
    history:
      "Ottoman influence adapted by Tunisians, runny egg yolk inside is signature.",
    recipeUrl: "https://www.nationaldishes.org/tunisia/brik/",
    sources: [
      "https://www.nationaldishes.org/tunisia/brik/",
      "https://en.wikipedia.org/wiki/Brik"
    ],
    signals: ["appetizer"]
  },
  {
    id: "tn-lablabi",
    title: "Lablabi",
    cuisine: "Tunisian",
    countryIso: "TN",
    summary:
      "Chickpea soup with garlic, cumin, and harissa, topped with egg and tuna.",
    history:
      "Working-class breakfast soup, eaten with stale bread soaked in the broth.",
    recipeUrl: "https://www.nationaldishes.org/tunisia/lablabi/",
    sources: [
      "https://www.nationaldishes.org/tunisia/lablabi/",
      "https://en.wikipedia.org/wiki/Lablabi"
    ],
    signals: ["main"]
  },
  {
    id: "tn-makroud",
    title: "Makroud",
    cuisine: "Tunisian",
    countryIso: "TN",
    summary:
      "Semolina cookie stuffed with dates, fried and soaked in honey or syrup.",
    history:
      "Traditional for Ramadan and celebrations, diamond shape is distinctive.",
    recipeUrl: "https://www.nationaldishes.org/tunisia/makroud/",
    sources: [
      "https://www.nationaldishes.org/tunisia/makroud/",
      "https://en.wikipedia.org/wiki/Makroudh"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Uganda (4 dishes)
  {
    id: "ug-matoke",
    title: "Matoke",
    cuisine: "Ugandan",
    countryIso: "UG",
    summary:
      "Steamed green bananas mashed and served with peanut sauce, beef, or beans.",
    history:
      "Uganda's national dish, staple of Buganda kingdom, plantains steamed in banana leaves.",
    recipeUrl: "https://www.nationaldishes.org/uganda/matoke/",
    sources: [
      "https://www.nationaldishes.org/uganda/matoke/",
      "https://en.wikipedia.org/wiki/Matoke"
    ],
    signals: ["main"]
  },
  {
    id: "ug-rolex",
    title: "Rolex",
    cuisine: "Ugandan",
    countryIso: "UG",
    summary:
      "Chapati rolled with egg omelette and vegetables, popular street food.",
    history:
      "Name from rolled eggs, invented as affordable fast food in Kampala.",
    recipeUrl: "https://www.nationaldishes.org/uganda/rolex/",
    sources: [
      "https://www.nationaldishes.org/uganda/rolex/",
      "https://en.wikipedia.org/wiki/Rolex_(food)"
    ],
    signals: ["snack"]
  },
  {
    id: "ug-groundnut-sauce",
    title: "Groundnut Sauce",
    cuisine: "Ugandan",
    countryIso: "UG",
    summary:
      "Peanut butter-based sauce with vegetables, served over matoke or rice.",
    history:
      "Protein-rich sauce combining local peanuts with vegetables, family meal staple.",
    recipeUrl: "https://www.nationaldishes.org/uganda/groundnut-sauce/",
    sources: [
      "https://www.nationaldishes.org/uganda/groundnut-sauce/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ug-mandazi",
    title: "Mandazi (Ugandan)",
    cuisine: "Ugandan",
    countryIso: "UG",
    summary:
      "Fried dough with cardamom and coconut, breakfast treat with tea.",
    history:
      "East African coast specialty, similar to Kenyan version, Swahili influence.",
    recipeUrl: "https://www.nationaldishes.org/uganda/mandazi/",
    sources: [
      "https://www.nationaldishes.org/uganda/mandazi/",
      "https://en.wikipedia.org/wiki/Mandazi"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Algeria (4 dishes)
  {
    id: "dz-couscous",
    title: "Couscous (Algerian)",
    cuisine: "Algerian",
    countryIso: "DZ",
    summary:
      "Steamed semolina with lamb, chicken, or fish, vegetables in spiced broth.",
    history:
      "Berber dish, Algeria's national food, every family has their own recipe.",
    recipeUrl: "https://www.nationaldishes.org/algeria/couscous/",
    sources: [
      "https://www.nationaldishes.org/algeria/couscous/",
      "https://en.wikipedia.org/wiki/Couscous"
    ],
    signals: ["main"]
  },
  {
    id: "dz-chakhchoukha",
    title: "Chakhchoukha",
    cuisine: "Algerian",
    countryIso: "DZ",
    summary:
      "Torn flatbread mixed with lamb stew and chickpeas, traditional Berber dish.",
    history:
      "Aures region specialty, bread soaks up flavorful broth, ceremonial meal.",
    recipeUrl: "https://www.nationaldishes.org/algeria/chakhchoukha/",
    sources: [
      "https://www.nationaldishes.org/algeria/chakhchoukha/",
      "https://en.wikipedia.org/wiki/Chakhchoukha"
    ],
    signals: ["main"]
  },
  {
    id: "dz-merguez",
    title: "Merguez",
    cuisine: "Algerian",
    countryIso: "DZ",
    summary:
      "Spicy lamb or beef sausages with cumin, paprika, and harissa.",
    history:
      "North African sausage spread by Algerian immigrants to France, now globally popular.",
    recipeUrl: "https://www.nationaldishes.org/algeria/merguez/",
    sources: [
      "https://www.nationaldishes.org/algeria/merguez/",
      "https://en.wikipedia.org/wiki/Merguez"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "dz-makrout",
    title: "Makrout",
    cuisine: "Algerian",
    countryIso: "DZ",
    summary:
      "Date-filled semolina pastry fried and dipped in honey.",
    history:
      "Ramadan and celebration sweet, each region has variations in shape and filling.",
    recipeUrl: "https://www.nationaldishes.org/algeria/makrout/",
    sources: [
      "https://www.nationaldishes.org/algeria/makrout/",
      "https://en.wikipedia.org/wiki/Makroudh"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Cameroon (4 dishes)
  {
    id: "cm-ndole",
    title: "Ndolé",
    cuisine: "Cameroonian",
    countryIso: "CM",
    summary:
      "Bitter leaf stew with peanuts, fish, and shrimp, Cameroon's national dish.",
    history:
      "Duala people's specialty, bitter leaves balanced with creamy peanut sauce.",
    recipeUrl: "https://www.nationaldishes.org/cameroon/ndole/",
    sources: [
      "https://www.nationaldishes.org/cameroon/ndole/",
      "https://en.wikipedia.org/wiki/Ndol%C3%A9"
    ],
    signals: ["main"]
  },
  {
    id: "cm-poulet-dg",
    title: "Poulet DG",
    cuisine: "Cameroonian",
    countryIso: "CM",
    summary:
      "Chicken with vegetables in tomato sauce, served with fried plantains.",
    history:
      "Directeur Général chicken, named because it was expensive enough only bosses could afford it.",
    recipeUrl: "https://www.nationaldishes.org/cameroon/poulet-dg/",
    sources: [
      "https://www.nationaldishes.org/cameroon/poulet-dg/",
      "https://en.wikipedia.org/wiki/Poulet_DG"
    ],
    signals: ["main"]
  },
  {
    id: "cm-eru",
    title: "Eru",
    cuisine: "Cameroonian",
    countryIso: "CM",
    summary:
      "Finely shredded eru leaves with waterleaf, crayfish, and palm oil.",
    history:
      "Southwest Cameroon specialty, labor-intensive preparation makes it special occasion food.",
    recipeUrl: "https://www.nationaldishes.org/cameroon/eru/",
    sources: [
      "https://www.nationaldishes.org/cameroon/eru/",
      "https://en.wikipedia.org/wiki/Eru_(soup)"
    ],
    signals: ["main"]
  },
  {
    id: "cm-puff-puff",
    title: "Puff-Puff",
    cuisine: "Cameroonian",
    countryIso: "CM",
    summary:
      "Deep-fried dough balls, sweet and fluffy, popular snack and street food.",
    history:
      "West African treat, eaten across the region with slight variations.",
    recipeUrl: "https://www.nationaldishes.org/cameroon/puff-puff/",
    sources: [
      "https://www.nationaldishes.org/cameroon/puff-puff/",
      "https://en.wikipedia.org/wiki/Puff-puff"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Côte d'Ivoire (4 dishes)
  {
    id: "ci-attieke",
    title: "Attiéké",
    cuisine: "Ivorian",
    countryIso: "CI",
    summary:
      "Fermented cassava couscous served with grilled fish and spicy onion sauce.",
    history:
      "Ebrié people's staple, similar to couscous in texture but made from cassava.",
    recipeUrl: "https://www.nationaldishes.org/ivory-coast/attieke/",
    sources: [
      "https://www.nationaldishes.org/ivory-coast/attieke/",
      "https://en.wikipedia.org/wiki/Attiék%C3%A9"
    ],
    signals: ["main"]
  },
  {
    id: "ci-kedjenou",
    title: "Kédjenou",
    cuisine: "Ivorian",
    countryIso: "CI",
    summary:
      "Slow-cooked chicken in sealed pot with vegetables, no added liquid.",
    history:
      "Baoulé traditional cooking method, steam from ingredients creates rich sauce.",
    recipeUrl: "https://www.nationaldishes.org/ivory-coast/kedjenou/",
    sources: [
      "https://www.nationaldishes.org/ivory-coast/kedjenou/",
      "https://en.wikipedia.org/wiki/K%C3%A9dj%C3%A9nou"
    ],
    signals: ["main"]
  },
  {
    id: "ci-aloco",
    title: "Alloco",
    cuisine: "Ivorian",
    countryIso: "CI",
    summary:
      "Fried plantain with spicy pepper sauce and grilled fish or chicken.",
    history:
      "Popular Abidjan street food, sweet plantains contrast with spicy sauce.",
    recipeUrl: "https://www.nationaldishes.org/ivory-coast/alloco/",
    sources: [
      "https://www.nationaldishes.org/ivory-coast/alloco/",
      "https://en.wikipedia.org/wiki/Alloco"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "ci-bangui",
    title: "Bangui",
    cuisine: "Ivorian",
    countryIso: "CI",
    summary:
      "Local palm wine, fermented sap from palm trees, mildly alcoholic.",
    history:
      "Traditional drink tapped fresh daily, social beverage shared in gatherings.",
    recipeUrl: "https://www.nationaldishes.org/ivory-coast/bangui/",
    sources: [
      "https://www.nationaldishes.org/ivory-coast/bangui/",
      "https://en.wikipedia.org/wiki/Palm_wine"
    ],
    signals: ["drink"]
  },
  // Angola (4 dishes)
  {
    id: "ao-muamba-chicken",
    title: "Muamba de Galinha",
    cuisine: "Angolan",
    countryIso: "AO",
    summary:
      "Chicken stewed in palm oil with okra, garlic, and chilies, national dish.",
    history:
      "Portuguese and indigenous fusion, red palm oil gives distinctive color and flavor.",
    recipeUrl: "https://www.nationaldishes.org/angola/muamba-chicken/",
    sources: [
      "https://www.nationaldishes.org/angola/muamba-chicken/",
      "https://en.wikipedia.org/wiki/Muamba_de_galinha"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "ao-calulu",
    title: "Calulu",
    cuisine: "Angolan",
    countryIso: "AO",
    summary:
      "Fish or dried meat with sweet potato leaves, okra, and palm oil.",
    history:
      "Traditional dish combining Portuguese salted fish with African vegetables.",
    recipeUrl: "https://www.nationaldishes.org/angola/calulu/",
    sources: [
      "https://www.nationaldishes.org/angola/calulu/",
      "https://en.wikipedia.org/wiki/Calulu"
    ],
    signals: ["main"]
  },
  {
    id: "ao-funge",
    title: "Funge",
    cuisine: "Angolan",
    countryIso: "AO",
    summary:
      "Cassava flour porridge, similar to fufu, eaten with stews and sauces.",
    history:
      "Staple starch across Angola, accompanies most meals, neutral flavor absorbs sauces.",
    recipeUrl: "https://www.nationaldishes.org/angola/funge/",
    sources: [
      "https://www.nationaldishes.org/angola/funge/",
      "https://en.wikipedia.org/wiki/Fufu"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ao-cocada-amarela",
    title: "Cocada Amarela",
    cuisine: "Angolan",
    countryIso: "AO",
    summary:
      "Yellow coconut candy with egg yolks and sugar, sweet Portuguese-influenced treat.",
    history:
      "Colonial-era dessert, egg yolks give golden color, similar to Brazilian cocada.",
    recipeUrl: "https://www.nationaldishes.org/angola/cocada-amarela/",
    sources: [
      "https://www.nationaldishes.org/angola/cocada-amarela/",
      "https://en.wikipedia.org/wiki/Cocada"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Mali (4 dishes)
  {
    id: "ml-tiguadege-na",
    title: "Tiguadège Na",
    cuisine: "Malian",
    countryIso: "ML",
    summary:
      "Peanut butter stew with meat and vegetables served over rice.",
    history:
      "Bambara people's specialty, rich peanut-based sauce is comfort food across Mali.",
    recipeUrl: "https://www.nationaldishes.org/mali/tiguadege-na/",
    sources: [
      "https://www.nationaldishes.org/mali/tiguadege-na/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main"]
  },
  {
    id: "ml-maafe",
    title: "Maafe (Malian)",
    cuisine: "Malian",
    countryIso: "ML",
    summary:
      "Groundnut stew with lamb or beef, tomatoes, and vegetables over rice.",
    history:
      "West African peanut stew, Mali's version features bold spices and hearty portions.",
    recipeUrl: "https://www.nationaldishes.org/mali/maafe/",
    sources: [
      "https://www.nationaldishes.org/mali/maafe/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main"]
  },
  {
    id: "ml-jollof",
    title: "Jollof Rice (Malian)",
    cuisine: "Malian",
    countryIso: "ML",
    summary:
      "One-pot rice with tomatoes, onions, and spices, served at celebrations.",
    history:
      "Named after Jolof Empire, Mali's version reflects centuries-old trading traditions.",
    recipeUrl: "https://www.nationaldishes.org/mali/jollof-rice/",
    sources: [
      "https://www.nationaldishes.org/mali/jollof-rice/",
      "https://en.wikipedia.org/wiki/Jollof_rice"
    ],
    signals: ["main"]
  },
  {
    id: "ml-degue",
    title: "Dégué",
    cuisine: "Malian",
    countryIso: "ML",
    summary:
      "Millet couscous mixed with yogurt, sweetened milk, and nutmeg.",
    history:
      "Refreshing dessert from Sahel region, cooling treat in hot climate.",
    recipeUrl: "https://www.nationaldishes.org/mali/degue/",
    sources: [
      "https://www.nationaldishes.org/mali/degue/",
      "https://en.wikipedia.org/wiki/D%C3%A9gu%C3%A9"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Burkina Faso (4 dishes)
  {
    id: "bf-riz-gras",
    title: "Riz Gras",
    cuisine: "Burkinabé",
    countryIso: "BF",
    summary:
      "Fatty rice cooked with tomato paste, vegetables, and meat, national dish.",
    history:
      "Hearty one-pot meal popular across Burkina Faso, served at celebrations and gatherings.",
    recipeUrl: "https://www.nationaldishes.org/burkina-faso/riz-gras/",
    sources: [
      "https://www.nationaldishes.org/burkina-faso/riz-gras/",
      "https://en.wikipedia.org/wiki/Burkina_Faso#Cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "bf-babenda",
    title: "Babenda",
    cuisine: "Burkinabé",
    countryIso: "BF",
    summary:
      "Baobab leaf sauce with okra, served with tô (millet or sorghum porridge).",
    history:
      "Traditional Mossi dish using baobab leaves, nutrient-rich staple during rainy season.",
    recipeUrl: "https://www.nationaldishes.org/burkina-faso/babenda/",
    sources: [
      "https://www.nationaldishes.org/burkina-faso/babenda/",
      "https://en.wikipedia.org/wiki/Baobab"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bf-to",
    title: "Tô",
    cuisine: "Burkinabé",
    countryIso: "BF",
    summary:
      "Thick porridge from millet or sorghum flour, eaten with various sauces.",
    history:
      "Staple food across Burkina Faso, similar to ugali, accompanies most meals.",
    recipeUrl: "https://www.nationaldishes.org/burkina-faso/to/",
    sources: [
      "https://www.nationaldishes.org/burkina-faso/to/",
      "https://en.wikipedia.org/wiki/T%C3%B4"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bf-poulet-bicyclette",
    title: "Poulet Bicyclette",
    cuisine: "Burkinabé",
    countryIso: "BF",
    summary:
      "Free-range chicken grilled with spices, named for chickens that run around freely.",
    history:
      "Local free-range chicken more flavorful than commercial, popular street food.",
    recipeUrl: "https://www.nationaldishes.org/burkina-faso/poulet-bicyclette/",
    sources: [
      "https://www.nationaldishes.org/burkina-faso/poulet-bicyclette/",
      "https://en.wikipedia.org/wiki/Burkina_Faso#Cuisine"
    ],
    signals: ["main"]
  },
  // Niger (4 dishes)
  {
    id: "ne-djerma-stew",
    title: "Djerma Stew",
    cuisine: "Nigerien",
    countryIso: "NE",
    summary:
      "Millet porridge with meat, vegetables, and spicy sauce, traditional meal.",
    history:
      "Zarma-Songhai people's dish, reflects Niger's Sahel agricultural traditions.",
    recipeUrl: "https://www.nationaldishes.org/niger/djerma-stew/",
    sources: [
      "https://www.nationaldishes.org/niger/djerma-stew/",
      "https://en.wikipedia.org/wiki/Niger#Cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "ne-fufu",
    title: "Fufu (Nigerien)",
    cuisine: "Nigerien",
    countryIso: "NE",
    summary:
      "Pounded cassava or yam eaten with soups and stews, daily staple.",
    history:
      "Shared across West Africa, Niger's version often uses millet or sorghum.",
    recipeUrl: "https://www.nationaldishes.org/niger/fufu/",
    sources: [
      "https://www.nationaldishes.org/niger/fufu/",
      "https://en.wikipedia.org/wiki/Fufu"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ne-jollof",
    title: "Jollof Rice (Nigerien)",
    cuisine: "Nigerien",
    countryIso: "NE",
    summary:
      "Tomato-based rice dish with meat and vegetables, celebration food.",
    history:
      "West African classic adapted in Niger with local spices and preparation methods.",
    recipeUrl: "https://www.nationaldishes.org/niger/jollof-rice/",
    sources: [
      "https://www.nationaldishes.org/niger/jollof-rice/",
      "https://en.wikipedia.org/wiki/Jollof_rice"
    ],
    signals: ["main"]
  },
  {
    id: "ne-kilishi",
    title: "Kilishi",
    cuisine: "Nigerien",
    countryIso: "NE",
    summary:
      "Spiced dried meat similar to jerky, coated with peanut spice mix.",
    history:
      "Hausa people's preserved meat, originally for long journeys across the Sahara.",
    recipeUrl: "https://www.nationaldishes.org/niger/kilishi/",
    sources: [
      "https://www.nationaldishes.org/niger/kilishi/",
      "https://en.wikipedia.org/wiki/Kilishi"
    ],
    signals: ["snack", "spicy"]
  },
  // Guinea (4 dishes)
  {
    id: "gn-poulet-yassa",
    title: "Poulet Yassa (Guinean)",
    cuisine: "Guinean",
    countryIso: "GN",
    summary:
      "Chicken in lemon-onion marinade, grilled and simmered in tangy sauce.",
    history:
      "West African favorite, Guinea's version features abundant onions and citrus.",
    recipeUrl: "https://www.nationaldishes.org/guinea/poulet-yassa/",
    sources: [
      "https://www.nationaldishes.org/guinea/poulet-yassa/",
      "https://en.wikipedia.org/wiki/Yassa_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "gn-fouti",
    title: "Fouti",
    cuisine: "Guinean",
    countryIso: "GN",
    summary:
      "Fonio grain cooked with vegetables and peanut sauce, ancient grain dish.",
    history:
      "Fonio cultivated in Guinea for thousands of years, nutritious and drought-resistant.",
    recipeUrl: "https://www.nationaldishes.org/guinea/fouti/",
    sources: [
      "https://www.nationaldishes.org/guinea/fouti/",
      "https://en.wikipedia.org/wiki/Fonio"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "gn-sauce-feuille",
    title: "Sauce Feuille",
    cuisine: "Guinean",
    countryIso: "GN",
    summary:
      "Cassava leaf sauce with palm oil, fish, and meat over rice.",
    history:
      "Traditional Guinean stew, cassava leaves provide distinctive earthy flavor.",
    recipeUrl: "https://www.nationaldishes.org/guinea/sauce-feuille/",
    sources: [
      "https://www.nationaldishes.org/guinea/sauce-feuille/",
      "https://en.wikipedia.org/wiki/Cassava-based_dishes"
    ],
    signals: ["main"]
  },
  {
    id: "gn-tapalapa",
    title: "Tapalapa Bread",
    cuisine: "Guinean",
    countryIso: "GN",
    summary:
      "Round crusty bread with soft interior, sold fresh from street ovens.",
    history:
      "Daily bread in Guinea, French colonial influence combined with local baking traditions.",
    recipeUrl: "https://www.nationaldishes.org/guinea/tapalapa/",
    sources: [
      "https://www.nationaldishes.org/guinea/tapalapa/",
      "https://en.wikipedia.org/wiki/Guinea#Cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Sierra Leone (4 dishes)
  {
    id: "sl-cassava-leaves",
    title: "Cassava Leaves",
    cuisine: "Sierra Leonean",
    countryIso: "SL",
    summary:
      "Pounded cassava leaves cooked with palm oil, fish, and meat, national dish.",
    history:
      "Sierra Leone's most iconic dish, labor-intensive preparation makes it special.",
    recipeUrl: "https://www.nationaldishes.org/sierra-leone/cassava-leaves/",
    sources: [
      "https://www.nationaldishes.org/sierra-leone/cassava-leaves/",
      "https://en.wikipedia.org/wiki/Cassava-based_dishes"
    ],
    signals: ["main"]
  },
  {
    id: "sl-jollof-rice",
    title: "Jollof Rice (Sierra Leonean)",
    cuisine: "Sierra Leonean",
    countryIso: "SL",
    summary:
      "Rice cooked in tomato sauce with vegetables and meat, celebration staple.",
    history:
      "Close to Jolof Empire's birthplace, Sierra Leone claims authentic jollof heritage.",
    recipeUrl: "https://www.nationaldishes.org/sierra-leone/jollof-rice/",
    sources: [
      "https://www.nationaldishes.org/sierra-leone/jollof-rice/",
      "https://en.wikipedia.org/wiki/Jollof_rice"
    ],
    signals: ["main"]
  },
  {
    id: "sl-groundnut-soup",
    title: "Groundnut Soup",
    cuisine: "Sierra Leonean",
    countryIso: "SL",
    summary:
      "Peanut butter-based soup with chicken or fish, served over rice.",
    history:
      "West African peanut soup, Sierra Leone's version features local fish varieties.",
    recipeUrl: "https://www.nationaldishes.org/sierra-leone/groundnut-soup/",
    sources: [
      "https://www.nationaldishes.org/sierra-leone/groundnut-soup/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main"]
  },
  {
    id: "sl-akara",
    title: "Akara",
    cuisine: "Sierra Leonean",
    countryIso: "SL",
    summary:
      "Black-eyed pea fritters fried until golden, popular breakfast and snack.",
    history:
      "West African bean cake, served with bread or pap for morning meals.",
    recipeUrl: "https://www.nationaldishes.org/sierra-leone/akara/",
    sources: [
      "https://www.nationaldishes.org/sierra-leone/akara/",
      "https://en.wikipedia.org/wiki/Akara"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Liberia (4 dishes)
  {
    id: "lr-dumboy",
    title: "Dumboy",
    cuisine: "Liberian",
    countryIso: "LR",
    summary:
      "Pounded cassava dough served with pepper soup or palm butter.",
    history:
      "Liberian staple similar to fufu, eaten with various soups and stews.",
    recipeUrl: "https://www.nationaldishes.org/liberia/dumboy/",
    sources: [
      "https://www.nationaldishes.org/liberia/dumboy/",
      "https://en.wikipedia.org/wiki/Liberian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "lr-palm-butter",
    title: "Palm Butter",
    cuisine: "Liberian",
    countryIso: "LR",
    summary:
      "Palm oil-based stew with fish or meat and vegetables, served over rice.",
    history:
      "Liberia's national dish, rich and savory from red palm oil and slow cooking.",
    recipeUrl: "https://www.nationaldishes.org/liberia/palm-butter/",
    sources: [
      "https://www.nationaldishes.org/liberia/palm-butter/",
      "https://en.wikipedia.org/wiki/Liberian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "lr-pepper-soup",
    title: "Pepper Soup",
    cuisine: "Liberian",
    countryIso: "LR",
    summary:
      "Spicy broth with meat or fish, ginger, and hot peppers, comfort food.",
    history:
      "West African hot soup, believed to have medicinal properties, warms and energizes.",
    recipeUrl: "https://www.nationaldishes.org/liberia/pepper-soup/",
    sources: [
      "https://www.nationaldishes.org/liberia/pepper-soup/",
      "https://en.wikipedia.org/wiki/Pepper_soup"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "lr-kala",
    title: "Kala",
    cuisine: "Liberian",
    countryIso: "LR",
    summary:
      "Fried dough balls similar to doughnuts, sweet breakfast treat.",
    history:
      "Liberian version of West African fried dough, eaten with coffee or tea.",
    recipeUrl: "https://www.nationaldishes.org/liberia/kala/",
    sources: [
      "https://www.nationaldishes.org/liberia/kala/",
      "https://en.wikipedia.org/wiki/Liberian_cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Togo (4 dishes)
  {
    id: "tg-fufu",
    title: "Fufu (Togolese)",
    cuisine: "Togolese",
    countryIso: "TG",
    summary:
      "Pounded yam or cassava eaten with sauce arachide or palm nut soup.",
    history:
      "Daily staple across Togo, preparation and eating technique are cultural traditions.",
    recipeUrl: "https://www.nationaldishes.org/togo/fufu/",
    sources: [
      "https://www.nationaldishes.org/togo/fufu/",
      "https://en.wikipedia.org/wiki/Fufu"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "tg-akoume",
    title: "Akumè",
    cuisine: "Togolese",
    countryIso: "TG",
    summary:
      "Corn flour porridge served with vegetable or meat sauce.",
    history:
      "Staple food in northern Togo, similar to other West African porridges.",
    recipeUrl: "https://www.nationaldishes.org/togo/akoume/",
    sources: [
      "https://www.nationaldishes.org/togo/akoume/",
      "https://en.wikipedia.org/wiki/Togolese_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "tg-sauce-arachide",
    title: "Sauce Arachide",
    cuisine: "Togolese",
    countryIso: "TG",
    summary:
      "Peanut butter sauce with chicken or fish, served with fufu or rice.",
    history:
      "Togolese peanut sauce, creamy and rich, popular throughout the country.",
    recipeUrl: "https://www.nationaldishes.org/togo/sauce-arachide/",
    sources: [
      "https://www.nationaldishes.org/togo/sauce-arachide/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main"]
  },
  {
    id: "tg-klako",
    title: "Klako",
    cuisine: "Togolese",
    countryIso: "TG",
    summary:
      "Fried plantain chips, crispy snack eaten throughout the day.",
    history:
      "Popular street food in Lomé, simple but addictive plantain preparation.",
    recipeUrl: "https://www.nationaldishes.org/togo/klako/",
    sources: [
      "https://www.nationaldishes.org/togo/klako/",
      "https://en.wikipedia.org/wiki/Togolese_cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Benin (4 dishes)
  {
    id: "bj-akassa",
    title: "Akassa",
    cuisine: "Beninese",
    countryIso: "BJ",
    summary:
      "Fermented corn dough eaten with sauces, often wrapped in banana leaves.",
    history:
      "Traditional Fon people's food, tangy fermented flavor is distinctive to Benin.",
    recipeUrl: "https://www.nationaldishes.org/benin/akassa/",
    sources: [
      "https://www.nationaldishes.org/benin/akassa/",
      "https://en.wikipedia.org/wiki/Beninese_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bj-amiwo",
    title: "Amiwo",
    cuisine: "Beninese",
    countryIso: "BJ",
    summary:
      "Red tomato-based stew with cornmeal, served with fish or chicken.",
    history:
      "Benin's signature dish, cornmeal cooked into tomato base creates unique texture.",
    recipeUrl: "https://www.nationaldishes.org/benin/amiwo/",
    sources: [
      "https://www.nationaldishes.org/benin/amiwo/",
      "https://en.wikipedia.org/wiki/Beninese_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "bj-wagashi",
    title: "Wagashi",
    cuisine: "Beninese",
    countryIso: "BJ",
    summary:
      "Soft cow's milk cheese eaten grilled or in sauces, Fulani specialty.",
    history:
      "Traditional Fulani cheese production, unique to West Africa, protein-rich snack.",
    recipeUrl: "https://www.nationaldishes.org/benin/wagashi/",
    sources: [
      "https://www.nationaldishes.org/benin/wagashi/",
      "https://en.wikipedia.org/wiki/Wagashi_(cheese)"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "bj-moyo",
    title: "Moyo",
    cuisine: "Beninese",
    countryIso: "BJ",
    summary:
      "Spicy grilled meat skewers with peanut spice coating, street food.",
    history:
      "Popular evening snack in Benin's markets, spicy and savory meat on a stick.",
    recipeUrl: "https://www.nationaldishes.org/benin/moyo/",
    sources: [
      "https://www.nationaldishes.org/benin/moyo/",
      "https://en.wikipedia.org/wiki/Beninese_cuisine"
    ],
    signals: ["snack", "spicy"]
  },
  // The Gambia (4 dishes)
  {
    id: "gm-domoda",
    title: "Domoda",
    cuisine: "Gambian",
    countryIso: "GM",
    summary:
      "Peanut butter stew with meat and vegetables over rice, national dish.",
    history:
      "Mandinka specialty, thick peanut sauce is comfort food across The Gambia.",
    recipeUrl: "https://www.nationaldishes.org/gambia/domoda/",
    sources: [
      "https://www.nationaldishes.org/gambia/domoda/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main"]
  },
  {
    id: "gm-benachin",
    title: "Benachin (Jollof)",
    cuisine: "Gambian",
    countryIso: "GM",
    summary:
      "One-pot rice with fish or meat, tomatoes, and vegetables, celebration food.",
    history:
      "Gambian jollof rice, name means one pot in Wolof, close to original Jolof Empire.",
    recipeUrl: "https://www.nationaldishes.org/gambia/benachin/",
    sources: [
      "https://www.nationaldishes.org/gambia/benachin/",
      "https://en.wikipedia.org/wiki/Jollof_rice"
    ],
    signals: ["main"]
  },
  {
    id: "gm-yassa",
    title: "Yassa (Gambian)",
    cuisine: "Gambian",
    countryIso: "GM",
    summary:
      "Chicken or fish in lemon-onion marinade, tangy and savory.",
    history:
      "Shared with Senegal across the border, popular in both countries.",
    recipeUrl: "https://www.nationaldishes.org/gambia/yassa/",
    sources: [
      "https://www.nationaldishes.org/gambia/yassa/",
      "https://en.wikipedia.org/wiki/Yassa_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "gm-wonjo",
    title: "Wonjo",
    cuisine: "Gambian",
    countryIso: "GM",
    summary:
      "Hibiscus juice sweetened and chilled, refreshing drink.",
    history:
      "Traditional West African beverage, served at meals and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/gambia/wonjo/",
    sources: [
      "https://www.nationaldishes.org/gambia/wonjo/",
      "https://en.wikipedia.org/wiki/Hibiscus_tea"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Guinea-Bissau (4 dishes)
  {
    id: "gw-jollof",
    title: "Jollof Rice (Guinea-Bissau)",
    cuisine: "Bissau-Guinean",
    countryIso: "GW",
    summary:
      "Rice cooked with tomatoes, fish, and palm oil, coastal variation.",
    history:
      "Portuguese and West African fusion, abundant seafood in coastal Guinea-Bissau.",
    recipeUrl: "https://www.nationaldishes.org/guinea-bissau/jollof-rice/",
    sources: [
      "https://www.nationaldishes.org/guinea-bissau/jollof-rice/",
      "https://en.wikipedia.org/wiki/Jollof_rice"
    ],
    signals: ["main"]
  },
  {
    id: "gw-caldo-mancarra",
    title: "Caldo de Mancarra",
    cuisine: "Bissau-Guinean",
    countryIso: "GW",
    summary:
      "Peanut stew with chicken or fish, Portuguese-influenced preparation.",
    history:
      "National dish combining African peanuts with Portuguese cooking techniques.",
    recipeUrl: "https://www.nationaldishes.org/guinea-bissau/caldo-mancarra/",
    sources: [
      "https://www.nationaldishes.org/guinea-bissau/caldo-mancarra/",
      "https://en.wikipedia.org/wiki/Peanut_stew"
    ],
    signals: ["main"]
  },
  {
    id: "gw-arroz-marisco",
    title: "Arroz de Marisco",
    cuisine: "Bissau-Guinean",
    countryIso: "GW",
    summary:
      "Seafood rice with prawns, fish, and clams, Portuguese-African fusion.",
    history:
      "Coastal specialty, Portuguese colonial influence with local seafood abundance.",
    recipeUrl: "https://www.nationaldishes.org/guinea-bissau/arroz-marisco/",
    sources: [
      "https://www.nationaldishes.org/guinea-bissau/arroz-marisco/",
      "https://en.wikipedia.org/wiki/Guinea-Bissau#Cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "gw-cashew-fruit-juice",
    title: "Cashew Fruit Juice",
    cuisine: "Bissau-Guinean",
    countryIso: "GW",
    summary:
      "Fresh juice from cashew apple, sweet and tangy drink.",
    history:
      "Guinea-Bissau is major cashew producer, cashew fruit juice is local specialty.",
    recipeUrl: "https://www.nationaldishes.org/guinea-bissau/cashew-juice/",
    sources: [
      "https://www.nationaldishes.org/guinea-bissau/cashew-juice/",
      "https://en.wikipedia.org/wiki/Cashew_apple"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Cape Verde (4 dishes)
  {
    id: "cv-cachupa",
    title: "Cachupa",
    cuisine: "Cape Verdean",
    countryIso: "CV",
    summary:
      "Slow-cooked corn and bean stew with fish or meat, national dish.",
    history:
      "Portuguese and West African fusion, eaten at all times including fried for breakfast.",
    recipeUrl: "https://www.nationaldishes.org/cape-verde/cachupa/",
    sources: [
      "https://www.nationaldishes.org/cape-verde/cachupa/",
      "https://en.wikipedia.org/wiki/Cachupa"
    ],
    signals: ["main"]
  },
  {
    id: "cv-catchupa-refogada",
    title: "Catchupa Refogada",
    cuisine: "Cape Verdean",
    countryIso: "CV",
    summary:
      "Leftover cachupa fried with onions and sausage, breakfast staple.",
    history:
      "Creative use of leftovers, frying transforms cachupa into crispy breakfast.",
    recipeUrl: "https://www.nationaldishes.org/cape-verde/catchupa-refogada/",
    sources: [
      "https://www.nationaldishes.org/cape-verde/catchupa-refogada/",
      "https://en.wikipedia.org/wiki/Cachupa"
    ],
    signals: ["main"]
  },
  {
    id: "cv-buzio",
    title: "Búzio",
    cuisine: "Cape Verdean",
    countryIso: "CV",
    summary:
      "Conch stewed in tomato sauce with onions and peppers.",
    history:
      "Island seafood specialty, conch is plentiful in Cape Verde's waters.",
    recipeUrl: "https://www.nationaldishes.org/cape-verde/buzio/",
    sources: [
      "https://www.nationaldishes.org/cape-verde/buzio/",
      "https://en.wikipedia.org/wiki/Cape_Verdean_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "cv-pastel",
    title: "Pastel com o Diabo Dentro",
    cuisine: "Cape Verdean",
    countryIso: "CV",
    summary:
      "Fried pastry with spicy tuna filling, devil inside refers to heat.",
    history:
      "Portuguese pastry adapted with Cape Verdean spicy tuna filling, popular snack.",
    recipeUrl: "https://www.nationaldishes.org/cape-verde/pastel/",
    sources: [
      "https://www.nationaldishes.org/cape-verde/pastel/",
      "https://en.wikipedia.org/wiki/Cape_Verdean_cuisine"
    ],
    signals: ["snack", "spicy"]
  },
  // Mauritania (4 dishes)
  {
    id: "mr-thieboudienne",
    title: "Thiéboudienne (Mauritanian)",
    cuisine: "Mauritanian",
    countryIso: "MR",
    summary:
      "Fish and rice with vegetables, shared with Senegal across border.",
    history:
      "West African coastal specialty, popular in Mauritania's southern regions.",
    recipeUrl: "https://www.nationaldishes.org/mauritania/thieboudienne/",
    sources: [
      "https://www.nationaldishes.org/mauritania/thieboudienne/",
      "https://en.wikipedia.org/wiki/Thieboudienne"
    ],
    signals: ["main"]
  },
  {
    id: "mr-méchoui",
    title: "Méchoui",
    cuisine: "Mauritanian",
    countryIso: "MR",
    summary:
      "Whole roasted lamb or goat, traditional nomadic preparation.",
    history:
      "Berber and Arab tradition, roasted over fire for celebrations and special guests.",
    recipeUrl: "https://www.nationaldishes.org/mauritania/mechoui/",
    sources: [
      "https://www.nationaldishes.org/mauritania/mechoui/",
      "https://en.wikipedia.org/wiki/M%C3%A9choui"
    ],
    signals: ["main"]
  },
  {
    id: "mr-couscous-mauritanian",
    title: "Couscous (Mauritanian)",
    cuisine: "Mauritanian",
    countryIso: "MR",
    summary:
      "Steamed semolina with meat and vegetables, North African influence.",
    history:
      "Moorish and Berber heritage, Mauritanian couscous reflects Saharan traditions.",
    recipeUrl: "https://www.nationaldishes.org/mauritania/couscous/",
    sources: [
      "https://www.nationaldishes.org/mauritania/couscous/",
      "https://en.wikipedia.org/wiki/Couscous"
    ],
    signals: ["main"]
  },
  {
    id: "mr-zrig",
    title: "Zrig",
    cuisine: "Mauritanian",
    countryIso: "MR",
    summary:
      "Fermented camel or goat milk drink, nomadic refreshment.",
    history:
      "Traditional Saharan drink, fermented milk provides nutrition for desert nomads.",
    recipeUrl: "https://www.nationaldishes.org/mauritania/zrig/",
    sources: [
      "https://www.nationaldishes.org/mauritania/zrig/",
      "https://en.wikipedia.org/wiki/Mauritanian_cuisine"
    ],
    signals: ["drink"]
  },
  // DRC (Democratic Republic of the Congo) (4 dishes)
  {
    id: "cd-poulet-moambe",
    title: "Poulet à la Moambé",
    cuisine: "Congolese (DRC)",
    countryIso: "CD",
    summary:
      "Chicken in palm butter sauce with peanuts and spices, national dish.",
    history:
      "Central African classic, rich palm oil sauce is signature of Congolese cuisine.",
    recipeUrl: "https://www.nationaldishes.org/drc/poulet-moambe/",
    sources: [
      "https://www.nationaldishes.org/drc/poulet-moambe/",
      "https://en.wikipedia.org/wiki/Muamba_de_galinha"
    ],
    signals: ["main"]
  },
  {
    id: "cd-fufu",
    title: "Fufu (Congolese)",
    cuisine: "Congolese (DRC)",
    countryIso: "CD",
    summary:
      "Cassava or plantain dough eaten with sauces and stews.",
    history:
      "Staple starch across DRC, eaten at most meals with various accompaniments.",
    recipeUrl: "https://www.nationaldishes.org/drc/fufu/",
    sources: [
      "https://www.nationaldishes.org/drc/fufu/",
      "https://en.wikipedia.org/wiki/Fufu"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "cd-saka-saka",
    title: "Saka-Saka",
    cuisine: "Congolese (DRC)",
    countryIso: "CD",
    summary:
      "Cassava leaves cooked with peanut paste, palm oil, and fish.",
    history:
      "Traditional Congolese greens dish, labor-intensive but deeply flavorful.",
    recipeUrl: "https://www.nationaldishes.org/drc/saka-saka/",
    sources: [
      "https://www.nationaldishes.org/drc/saka-saka/",
      "https://en.wikipedia.org/wiki/Cassava-based_dishes"
    ],
    signals: ["main"]
  },
  {
    id: "cd-chikwangue",
    title: "Chikwangue",
    cuisine: "Congolese (DRC)",
    countryIso: "CD",
    summary:
      "Fermented cassava paste wrapped in leaves, portable starch.",
    history:
      "Traditional Congo Basin food, wrapped packages can last several days without refrigeration.",
    recipeUrl: "https://www.nationaldishes.org/drc/chikwangue/",
    sources: [
      "https://www.nationaldishes.org/drc/chikwangue/",
      "https://en.wikipedia.org/wiki/Chikwangue"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Republic of the Congo (Congo-Brazzaville) (4 dishes)
  {
    id: "cg-poulet-moambe",
    title: "Poulet Moambé (Congo-Brazzaville)",
    cuisine: "Congolese (ROC)",
    countryIso: "CG",
    summary:
      "Chicken in palm nut sauce, similar to DRC version, national dish.",
    history:
      "Shared cuisine across both Congos, palm butter sauce is Central African staple.",
    recipeUrl: "https://www.nationaldishes.org/congo-brazzaville/poulet-moambe/",
    sources: [
      "https://www.nationaldishes.org/congo-brazzaville/poulet-moambe/",
      "https://en.wikipedia.org/wiki/Muamba_de_galinha"
    ],
    signals: ["main"]
  },
  {
    id: "cg-saka-saka",
    title: "Saka-Saka (Congo-Brazzaville)",
    cuisine: "Congolese (ROC)",
    countryIso: "CG",
    summary:
      "Pounded cassava leaves with palm oil and peanut butter.",
    history:
      "Traditional vegetable dish, cassava leaves are nutritious and widely available.",
    recipeUrl: "https://www.nationaldishes.org/congo-brazzaville/saka-saka/",
    sources: [
      "https://www.nationaldishes.org/congo-brazzaville/saka-saka/",
      "https://en.wikipedia.org/wiki/Cassava-based_dishes"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "cg-liboke",
    title: "Liboke",
    cuisine: "Congolese (ROC)",
    countryIso: "CG",
    summary:
      "Fish or meat steamed in banana leaves with vegetables and spices.",
    history:
      "Traditional cooking method, banana leaves impart unique flavor during steaming.",
    recipeUrl: "https://www.nationaldishes.org/congo-brazzaville/liboke/",
    sources: [
      "https://www.nationaldishes.org/congo-brazzaville/liboke/",
      "https://en.wikipedia.org/wiki/Republic_of_the_Congo#Cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "cg-fufu-congo",
    title: "Fufu (Congo-Brazzaville)",
    cuisine: "Congolese (ROC)",
    countryIso: "CG",
    summary:
      "Cassava fufu eaten with sauces, daily staple starch.",
    history:
      "Essential to Congolese meals, provides filling base for flavorful sauces.",
    recipeUrl: "https://www.nationaldishes.org/congo-brazzaville/fufu/",
    sources: [
      "https://www.nationaldishes.org/congo-brazzaville/fufu/",
      "https://en.wikipedia.org/wiki/Fufu"
    ],
    signals: ["main", "vegetarian"]
  },
  // Central African Republic (4 dishes)
  {
    id: "cf-muamba",
    title: "Muamba",
    cuisine: "Central African",
    countryIso: "CF",
    summary:
      "Palm butter sauce with meat or fish, served over fufu or rice.",
    history:
      "Central African staple, similar to neighboring countries' moambé dishes.",
    recipeUrl: "https://www.nationaldishes.org/car/muamba/",
    sources: [
      "https://www.nationaldishes.org/car/muamba/",
      "https://en.wikipedia.org/wiki/Central_African_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "cf-gozo",
    title: "Gozo",
    cuisine: "Central African",
    countryIso: "CF",
    summary:
      "Cassava or plantain paste eaten with vegetable sauces.",
    history:
      "Staple starch throughout CAR, accompanies most traditional meals.",
    recipeUrl: "https://www.nationaldishes.org/car/gozo/",
    sources: [
      "https://www.nationaldishes.org/car/gozo/",
      "https://en.wikipedia.org/wiki/Central_African_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "cf-kanda-ti-nyma",
    title: "Kanda ti Nyma",
    cuisine: "Central African",
    countryIso: "CF",
    summary:
      "Meat stewed with cassava leaves and peanut butter.",
    history:
      "Traditional CAR dish combining locally available ingredients.",
    recipeUrl: "https://www.nationaldishes.org/car/kanda-ti-nyma/",
    sources: [
      "https://www.nationaldishes.org/car/kanda-ti-nyma/",
      "https://en.wikipedia.org/wiki/Central_African_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "cf-makara",
    title: "Makara",
    cuisine: "Central African",
    countryIso: "CF",
    summary:
      "Fried dough fritters, popular street food snack.",
    history:
      "Simple fried dough sold by street vendors throughout Bangui.",
    recipeUrl: "https://www.nationaldishes.org/car/makara/",
    sources: [
      "https://www.nationaldishes.org/car/makara/",
      "https://en.wikipedia.org/wiki/Central_African_cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Chad (4 dishes)
  {
    id: "td-boule",
    title: "Boule",
    cuisine: "Chadian",
    countryIso: "TD",
    summary:
      "Millet or sorghum porridge eaten with sauces, daily staple.",
    history:
      "Sahel region staple, provides sustenance in Chad's challenging climate.",
    recipeUrl: "https://www.nationaldishes.org/chad/boule/",
    sources: [
      "https://www.nationaldishes.org/chad/boule/",
      "https://en.wikipedia.org/wiki/Chadian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "td-daraba",
    title: "Daraba",
    cuisine: "Chadian",
    countryIso: "TD",
    summary:
      "Okra-based stew with meat and vegetables, southern Chad specialty.",
    history:
      "Traditional Sara people's dish, okra provides thick, hearty texture.",
    recipeUrl: "https://www.nationaldishes.org/chad/daraba/",
    sources: [
      "https://www.nationaldishes.org/chad/daraba/",
      "https://en.wikipedia.org/wiki/Chadian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "td-jarret-de-boeuf",
    title: "Jarret de Boeuf",
    cuisine: "Chadian",
    countryIso: "TD",
    summary:
      "Braised beef shank with vegetables, French colonial influence.",
    history:
      "French cooking technique applied to local ingredients, popular in N'Djamena.",
    recipeUrl: "https://www.nationaldishes.org/chad/jarret-de-boeuf/",
    sources: [
      "https://www.nationaldishes.org/chad/jarret-de-boeuf/",
      "https://en.wikipedia.org/wiki/Chadian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "td-maharagwe",
    title: "Maharagwe",
    cuisine: "Chadian",
    countryIso: "TD",
    summary:
      "Bean stew with tomatoes and spices, protein-rich vegetarian option.",
    history:
      "Budget-friendly dish, beans are affordable protein source across Chad.",
    recipeUrl: "https://www.nationaldishes.org/chad/maharagwe/",
    sources: [
      "https://www.nationaldishes.org/chad/maharagwe/",
      "https://en.wikipedia.org/wiki/Chadian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  // Gabon (4 dishes)
  {
    id: "ga-poulet-nyembwe",
    title: "Poulet Nyembwe",
    cuisine: "Gabonese",
    countryIso: "GA",
    summary:
      "Chicken in palm nut sauce, Gabon's national dish.",
    history:
      "Central African palm butter preparation, rich and flavorful signature dish.",
    recipeUrl: "https://www.nationaldishes.org/gabon/poulet-nyembwe/",
    sources: [
      "https://www.nationaldishes.org/gabon/poulet-nyembwe/",
      "https://en.wikipedia.org/wiki/Muamba_de_galinha"
    ],
    signals: ["main"]
  },
  {
    id: "ga-brochettes",
    title: "Brochettes",
    cuisine: "Gabonese",
    countryIso: "GA",
    summary:
      "Grilled meat skewers marinated in spices, popular street food.",
    history:
      "French influence on African grilling traditions, sold everywhere in Libreville.",
    recipeUrl: "https://www.nationaldishes.org/gabon/brochettes/",
    sources: [
      "https://www.nationaldishes.org/gabon/brochettes/",
      "https://en.wikipedia.org/wiki/Gabonese_cuisine"
    ],
    signals: ["snack"]
  },
  {
    id: "ga-poisson-sale",
    title: "Poisson Salé",
    cuisine: "Gabonese",
    countryIso: "GA",
    summary:
      "Salted fish cooked with cassava leaves and palm oil.",
    history:
      "Coastal specialty combining preserved fish with abundant cassava leaves.",
    recipeUrl: "https://www.nationaldishes.org/gabon/poisson-sale/",
    sources: [
      "https://www.nationaldishes.org/gabon/poisson-sale/",
      "https://en.wikipedia.org/wiki/Gabonese_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "ga-banane-plantain",
    title: "Banane Plantain",
    cuisine: "Gabonese",
    countryIso: "GA",
    summary:
      "Fried or boiled plantains served as side dish or snack.",
    history:
      "Plantains are staple crop in Gabon, eaten at any meal.",
    recipeUrl: "https://www.nationaldishes.org/gabon/banane-plantain/",
    sources: [
      "https://www.nationaldishes.org/gabon/banane-plantain/",
      "https://en.wikipedia.org/wiki/Cooking_banana"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Equatorial Guinea (4 dishes)
  {
    id: "gq-succotash",
    title: "Succotash (Equatorial Guinea)",
    cuisine: "Equatoguinean",
    countryIso: "GQ",
    summary:
      "Bean and corn stew with fish or meat, national dish.",
    history:
      "Spanish colonial influence mixed with local ingredients, hearty one-pot meal.",
    recipeUrl: "https://www.nationaldishes.org/equatorial-guinea/succotash/",
    sources: [
      "https://www.nationaldishes.org/equatorial-guinea/succotash/",
      "https://en.wikipedia.org/wiki/Equatoguinean_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "gq-peppe-soup",
    title: "Peppe Soup",
    cuisine: "Equatoguinean",
    countryIso: "GQ",
    summary:
      "Spicy pepper soup with fish or meat, believed to have healing properties.",
    history:
      "West and Central African tradition, hot and spicy medicinal soup.",
    recipeUrl: "https://www.nationaldishes.org/equatorial-guinea/peppe-soup/",
    sources: [
      "https://www.nationaldishes.org/equatorial-guinea/peppe-soup/",
      "https://en.wikipedia.org/wiki/Pepper_soup"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "gq-chicken-saka-saka",
    title: "Chicken with Saka-Saka",
    cuisine: "Equatoguinean",
    countryIso: "GQ",
    summary:
      "Chicken cooked with cassava leaves and peanut sauce.",
    history:
      "Central African cassava leaf preparation, similar to Congo versions.",
    recipeUrl: "https://www.nationaldishes.org/equatorial-guinea/chicken-saka-saka/",
    sources: [
      "https://www.nationaldishes.org/equatorial-guinea/chicken-saka-saka/",
      "https://en.wikipedia.org/wiki/Equatoguinean_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "gq-plantains-malabo",
    title: "Plantains Malabo Style",
    cuisine: "Equatoguinean",
    countryIso: "GQ",
    summary:
      "Sweet plantains fried and served with spicy sauce.",
    history:
      "Island specialty from Bioko, plantains are staple throughout Equatorial Guinea.",
    recipeUrl: "https://www.nationaldishes.org/equatorial-guinea/plantains-malabo/",
    sources: [
      "https://www.nationaldishes.org/equatorial-guinea/plantains-malabo/",
      "https://en.wikipedia.org/wiki/Equatoguinean_cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // São Tomé and Príncipe (4 dishes)
  {
    id: "st-calulu",
    title: "Calulu (São Tomé)",
    cuisine: "São Toméan",
    countryIso: "ST",
    summary:
      "Dried fish with sweet potato leaves, palm oil, and okra, national dish.",
    history:
      "Portuguese and African fusion, similar to Angolan calulu but with island variations.",
    recipeUrl: "https://www.nationaldishes.org/sao-tome/calulu/",
    sources: [
      "https://www.nationaldishes.org/sao-tome/calulu/",
      "https://en.wikipedia.org/wiki/Calulu"
    ],
    signals: ["main"]
  },
  {
    id: "st-banana-pao",
    title: "Banana Pão",
    cuisine: "São Toméan",
    countryIso: "ST",
    summary:
      "Plantain and cassava bread, staple carbohydrate on the islands.",
    history:
      "Island adaptation using abundant plantains and cassava, Portuguese bread influence.",
    recipeUrl: "https://www.nationaldishes.org/sao-tome/banana-pao/",
    sources: [
      "https://www.nationaldishes.org/sao-tome/banana-pao/",
      "https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9_and_Pr%C3%ADncipe#Cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "st-moqueca",
    title: "Moqueca",
    cuisine: "São Toméan",
    countryIso: "ST",
    summary:
      "Fish stew with coconut milk, tomatoes, and palm oil.",
    history:
      "Portuguese colonial connection to Brazil, coconut milk from island palms.",
    recipeUrl: "https://www.nationaldishes.org/sao-tome/moqueca/",
    sources: [
      "https://www.nationaldishes.org/sao-tome/moqueca/",
      "https://en.wikipedia.org/wiki/Moqueca"
    ],
    signals: ["main"]
  },
  {
    id: "st-cocoa-drink",
    title: "Hot Cocoa Drink",
    cuisine: "São Toméan",
    countryIso: "ST",
    summary:
      "Rich hot chocolate made from island-grown cocoa, sweetened drink.",
    history:
      "São Tomé produces premium cocoa, fresh cocoa drinks are daily tradition.",
    recipeUrl: "https://www.nationaldishes.org/sao-tome/cocoa-drink/",
    sources: [
      "https://www.nationaldishes.org/sao-tome/cocoa-drink/",
      "https://en.wikipedia.org/wiki/Hot_chocolate"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Rwanda (4 dishes)
  {
    id: "rw-ugali",
    title: "Ugali (Rwandan)",
    cuisine: "Rwandan",
    countryIso: "RW",
    summary:
      "Maize or cassava flour porridge eaten with beans, meat, or vegetables.",
    history:
      "East African staple, eaten at most Rwandan meals as filling base.",
    recipeUrl: "https://www.nationaldishes.org/rwanda/ugali/",
    sources: [
      "https://www.nationaldishes.org/rwanda/ugali/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "rw-isombe",
    title: "Isombe",
    cuisine: "Rwandan",
    countryIso: "RW",
    summary:
      "Cassava leaves cooked with peanut sauce and dried fish.",
    history:
      "Traditional Rwandan greens dish, cassava leaves are nutritious and widely grown.",
    recipeUrl: "https://www.nationaldishes.org/rwanda/isombe/",
    sources: [
      "https://www.nationaldishes.org/rwanda/isombe/",
      "https://en.wikipedia.org/wiki/Rwandan_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "rw-brochettes",
    title: "Brochettes (Rwandan)",
    cuisine: "Rwandan",
    countryIso: "RW",
    summary:
      "Grilled meat skewers with goat, beef, or fish, popular street food.",
    history:
      "Kigali's street food culture, meat on sticks sold at every corner.",
    recipeUrl: "https://www.nationaldishes.org/rwanda/brochettes/",
    sources: [
      "https://www.nationaldishes.org/rwanda/brochettes/",
      "https://en.wikipedia.org/wiki/Rwandan_cuisine"
    ],
    signals: ["snack"]
  },
  {
    id: "rw-ikivuguto",
    title: "Ikivuguto",
    cuisine: "Rwandan",
    countryIso: "RW",
    summary:
      "Fermented milk drink, yogurt-like beverage consumed daily.",
    history:
      "Traditional Rwandan dairy product, important in cattle-herding communities.",
    recipeUrl: "https://www.nationaldishes.org/rwanda/ikivuguto/",
    sources: [
      "https://www.nationaldishes.org/rwanda/ikivuguto/",
      "https://en.wikipedia.org/wiki/Rwandan_cuisine"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Burundi (4 dishes)
  {
    id: "bi-ugali",
    title: "Ugali (Burundian)",
    cuisine: "Burundian",
    countryIso: "BI",
    summary:
      "Cassava flour porridge eaten with beans or vegetable sauce.",
    history:
      "Daily staple in Burundi, provides filling base for accompaniments.",
    recipeUrl: "https://www.nationaldishes.org/burundi/ugali/",
    sources: [
      "https://www.nationaldishes.org/burundi/ugali/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bi-beans-plantains",
    title: "Beans and Plantains",
    cuisine: "Burundian",
    countryIso: "BI",
    summary:
      "Red beans cooked with plantains, national dish of Burundi.",
    history:
      "Simple but nutritious combination, eaten daily across Burundi.",
    recipeUrl: "https://www.nationaldishes.org/burundi/beans-plantains/",
    sources: [
      "https://www.nationaldishes.org/burundi/beans-plantains/",
      "https://en.wikipedia.org/wiki/Burundian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bi-mukeke",
    title: "Mukeke",
    cuisine: "Burundian",
    countryIso: "BI",
    summary:
      "Grilled tilapia from Lake Tanganyika, served with sides.",
    history:
      "Lake fish specialty, fresh tilapia is prized in Bujumbura.",
    recipeUrl: "https://www.nationaldishes.org/burundi/mukeke/",
    sources: [
      "https://www.nationaldishes.org/burundi/mukeke/",
      "https://en.wikipedia.org/wiki/Burundian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "bi-sambaza",
    title: "Sambaza",
    cuisine: "Burundian",
    countryIso: "BI",
    summary:
      "Small fried fish from Lake Tanganyika, eaten whole as snack.",
    history:
      "Lake sardine specialty, crispy fried and eaten like chips.",
    recipeUrl: "https://www.nationaldishes.org/burundi/sambaza/",
    sources: [
      "https://www.nationaldishes.org/burundi/sambaza/",
      "https://en.wikipedia.org/wiki/Burundian_cuisine"
    ],
    signals: ["snack"]
  },
  // Somalia (4 dishes)
  {
    id: "so-canjeero",
    title: "Canjeero",
    cuisine: "Somali",
    countryIso: "SO",
    summary:
      "Spongy flatbread similar to injera, eaten at breakfast with tea.",
    history:
      "Somali breakfast staple, fermented batter creates distinctive sour flavor.",
    recipeUrl: "https://www.nationaldishes.org/somalia/canjeero/",
    sources: [
      "https://www.nationaldishes.org/somalia/canjeero/",
      "https://en.wikipedia.org/wiki/Canjeero"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "so-bariis",
    title: "Bariis",
    cuisine: "Somali",
    countryIso: "SO",
    summary:
      "Spiced rice with meat, raisins, and vegetables, celebration dish.",
    history:
      "Arab and Indian Ocean trade influenced Somali rice dishes, fragrant with spices.",
    recipeUrl: "https://www.nationaldishes.org/somalia/bariis/",
    sources: [
      "https://www.nationaldishes.org/somalia/bariis/",
      "https://en.wikipedia.org/wiki/Somali_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "so-sambuusa",
    title: "Sambuusa",
    cuisine: "Somali",
    countryIso: "SO",
    summary:
      "Triangular pastry filled with meat or vegetables, fried crispy.",
    history:
      "Somali version of samosa, eaten during Ramadan and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/somalia/sambuusa/",
    sources: [
      "https://www.nationaldishes.org/somalia/sambuusa/",
      "https://en.wikipedia.org/wiki/Samosa"
    ],
    signals: ["snack"]
  },
  {
    id: "so-shaah",
    title: "Shaah",
    cuisine: "Somali",
    countryIso: "SO",
    summary:
      "Spiced tea with cardamom, cinnamon, and ginger, served sweet.",
    history:
      "Somali tea culture from Arab and Indian influences, drunk throughout the day.",
    recipeUrl: "https://www.nationaldishes.org/somalia/shaah/",
    sources: [
      "https://www.nationaldishes.org/somalia/shaah/",
      "https://en.wikipedia.org/wiki/Somali_cuisine"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Djibouti (4 dishes)
  {
    id: "dj-skoudehkaris",
    title: "Skoudehkaris",
    cuisine: "Djiboutian",
    countryIso: "DJ",
    summary:
      "Spiced lamb with rice, vegetables, and yogurt, national dish.",
    history:
      "Somali and Arab influenced rice dish, fragrant with cardamom and cumin.",
    recipeUrl: "https://www.nationaldishes.org/djibouti/skoudehkaris/",
    sources: [
      "https://www.nationaldishes.org/djibouti/skoudehkaris/",
      "https://en.wikipedia.org/wiki/Djiboutian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "dj-fah-fah",
    title: "Fah-Fah",
    cuisine: "Djiboutian",
    countryIso: "DJ",
    summary:
      "Goat or lamb stew spiced with cinnamon, cardamom, and cloves.",
    history:
      "Traditional spiced meat soup, warming and aromatic, popular breakfast.",
    recipeUrl: "https://www.nationaldishes.org/djibouti/fah-fah/",
    sources: [
      "https://www.nationaldishes.org/djibouti/fah-fah/",
      "https://en.wikipedia.org/wiki/Djiboutian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "dj-laxoox",
    title: "Laxoox",
    cuisine: "Djiboutian",
    countryIso: "DJ",
    summary:
      "Spongy flatbread similar to pancake, breakfast staple.",
    history:
      "Somali influence, fermented batter creates airy texture, eaten with honey.",
    recipeUrl: "https://www.nationaldishes.org/djibouti/laxoox/",
    sources: [
      "https://www.nationaldishes.org/djibouti/laxoox/",
      "https://en.wikipedia.org/wiki/Canjeero"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "dj-samboosa",
    title: "Samboosa",
    cuisine: "Djiboutian",
    countryIso: "DJ",
    summary:
      "Fried triangular pastries with meat or lentil filling.",
    history:
      "Indian Ocean trade influence, popular during Ramadan and special occasions.",
    recipeUrl: "https://www.nationaldishes.org/djibouti/samboosa/",
    sources: [
      "https://www.nationaldishes.org/djibouti/samboosa/",
      "https://en.wikipedia.org/wiki/Samosa"
    ],
    signals: ["snack"]
  },
  // Eritrea (4 dishes)
  {
    id: "er-zigni",
    title: "Zigni",
    cuisine: "Eritrean",
    countryIso: "ER",
    summary:
      "Spicy beef stew with berbere spice, served with injera.",
    history:
      "National dish of Eritrea, similar to Ethiopian cuisine but with distinct spicing.",
    recipeUrl: "https://www.nationaldishes.org/eritrea/zigni/",
    sources: [
      "https://www.nationaldishes.org/eritrea/zigni/",
      "https://en.wikipedia.org/wiki/Eritrean_cuisine"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "er-injera",
    title: "Injera (Eritrean)",
    cuisine: "Eritrean",
    countryIso: "ER",
    summary:
      "Spongy sourdough flatbread made from teff flour, utensil and food.",
    history:
      "Shared with Ethiopia, Eritrean injera is central to every meal.",
    recipeUrl: "https://www.nationaldishes.org/eritrea/injera/",
    sources: [
      "https://www.nationaldishes.org/eritrea/injera/",
      "https://en.wikipedia.org/wiki/Injera"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "er-shiro",
    title: "Shiro",
    cuisine: "Eritrean",
    countryIso: "ER",
    summary:
      "Chickpea or lentil stew with berbere, eaten during fasting.",
    history:
      "Orthodox Christian fasting food, protein-rich vegetarian stew.",
    recipeUrl: "https://www.nationaldishes.org/eritrea/shiro/",
    sources: [
      "https://www.nationaldishes.org/eritrea/shiro/",
      "https://en.wikipedia.org/wiki/Shiro_(food)"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "er-timtimo",
    title: "Timtimo",
    cuisine: "Eritrean",
    countryIso: "ER",
    summary:
      "Red lentil stew with berbere spices, vegan fasting dish.",
    history:
      "Important during Orthodox fasting periods, flavorful despite no animal products.",
    recipeUrl: "https://www.nationaldishes.org/eritrea/timtimo/",
    sources: [
      "https://www.nationaldishes.org/eritrea/timtimo/",
      "https://en.wikipedia.org/wiki/Eritrean_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  // Sudan (4 dishes)
  {
    id: "sd-ful-medames",
    title: "Ful Medames (Sudanese)",
    cuisine: "Sudanese",
    countryIso: "SD",
    summary:
      "Fava beans with cumin, garlic, and olive oil, national breakfast.",
    history:
      "Ancient dish shared across North Africa, Sudan's version is breakfast staple.",
    recipeUrl: "https://www.nationaldishes.org/sudan/ful-medames/",
    sources: [
      "https://www.nationaldishes.org/sudan/ful-medames/",
      "https://en.wikipedia.org/wiki/Ful_medames"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "sd-kisra",
    title: "Kisra",
    cuisine: "Sudanese",
    countryIso: "SD",
    summary:
      "Thin fermented sorghum flatbread, accompanies stews and sauces.",
    history:
      "Traditional Sudanese bread, fermentation creates distinctive sour taste.",
    recipeUrl: "https://www.nationaldishes.org/sudan/kisra/",
    sources: [
      "https://www.nationaldishes.org/sudan/kisra/",
      "https://en.wikipedia.org/wiki/Kisra"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "sd-mulah",
    title: "Mulah",
    cuisine: "Sudanese",
    countryIso: "SD",
    summary:
      "Okra and meat stew with dried tomatoes, eaten with kisra.",
    history:
      "Traditional Sudanese stew, okra's slimy texture is prized in Sudan.",
    recipeUrl: "https://www.nationaldishes.org/sudan/mulah/",
    sources: [
      "https://www.nationaldishes.org/sudan/mulah/",
      "https://en.wikipedia.org/wiki/Sudanese_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "sd-asida",
    title: "Asida",
    cuisine: "Sudanese",
    countryIso: "SD",
    summary:
      "Wheat flour porridge with butter and honey, sweet dessert.",
    history:
      "Arab influence, eaten for special occasions and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/sudan/asida/",
    sources: [
      "https://www.nationaldishes.org/sudan/asida/",
      "https://en.wikipedia.org/wiki/Asida"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // South Sudan (4 dishes)
  {
    id: "ss-kisra",
    title: "Kisra (South Sudanese)",
    cuisine: "South Sudanese",
    countryIso: "SS",
    summary:
      "Fermented sorghum flatbread, staple accompaniment to stews.",
    history:
      "Shared with Sudan, sorghum is key crop in South Sudan.",
    recipeUrl: "https://www.nationaldishes.org/south-sudan/kisra/",
    sources: [
      "https://www.nationaldishes.org/south-sudan/kisra/",
      "https://en.wikipedia.org/wiki/Kisra"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ss-ful",
    title: "Ful (South Sudanese)",
    cuisine: "South Sudanese",
    countryIso: "SS",
    summary:
      "Fava bean stew with onions and spices, breakfast food.",
    history:
      "North African influence through Sudan, popular breakfast in Juba.",
    recipeUrl: "https://www.nationaldishes.org/south-sudan/ful/",
    sources: [
      "https://www.nationaldishes.org/south-sudan/ful/",
      "https://en.wikipedia.org/wiki/Ful_medames"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ss-molokhia",
    title: "Molokhia (South Sudanese)",
    cuisine: "South Sudanese",
    countryIso: "SS",
    summary:
      "Jute leaf stew with meat, served over rice or kisra.",
    history:
      "North African dish common in South Sudan, green leafy vegetable stew.",
    recipeUrl: "https://www.nationaldishes.org/south-sudan/molokhia/",
    sources: [
      "https://www.nationaldishes.org/south-sudan/molokhia/",
      "https://en.wikipedia.org/wiki/Mulukhiyah"
    ],
    signals: ["main"]
  },
  {
    id: "ss-bamia",
    title: "Bamia",
    cuisine: "South Sudanese",
    countryIso: "SS",
    summary:
      "Okra stew with tomatoes and meat, eaten with bread or rice.",
    history:
      "Common across Sudan and South Sudan, okra grows well in the region.",
    recipeUrl: "https://www.nationaldishes.org/south-sudan/bamia/",
    sources: [
      "https://www.nationaldishes.org/south-sudan/bamia/",
      "https://en.wikipedia.org/wiki/Bamia"
    ],
    signals: ["main"]
  },
  // Comoros (4 dishes)
  {
    id: "km-langouste-vanille",
    title: "Langouste à la Vanille",
    cuisine: "Comorian",
    countryIso: "KM",
    summary:
      "Lobster cooked with vanilla, coconut milk, and spices.",
    history:
      "Comoros grows world's finest vanilla, seafood with vanilla is island specialty.",
    recipeUrl: "https://www.nationaldishes.org/comoros/langouste-vanille/",
    sources: [
      "https://www.nationaldishes.org/comoros/langouste-vanille/",
      "https://en.wikipedia.org/wiki/Comorian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "km-mataba",
    title: "Mataba",
    cuisine: "Comorian",
    countryIso: "KM",
    summary:
      "Cassava leaves cooked with coconut milk and spices, wrapped in banana leaves.",
    history:
      "African and island fusion, coconut milk adds tropical richness.",
    recipeUrl: "https://www.nationaldishes.org/comoros/mataba/",
    sources: [
      "https://www.nationaldishes.org/comoros/mataba/",
      "https://en.wikipedia.org/wiki/Comorian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "km-pilao",
    title: "Pilao",
    cuisine: "Comorian",
    countryIso: "KM",
    summary:
      "Spiced rice with meat, vegetables, and aromatic spices.",
    history:
      "Arab and Indian Ocean influence, fragrant rice dish for celebrations.",
    recipeUrl: "https://www.nationaldishes.org/comoros/pilao/",
    sources: [
      "https://www.nationaldishes.org/comoros/pilao/",
      "https://en.wikipedia.org/wiki/Pilaf"
    ],
    signals: ["main"]
  },
  {
    id: "km-mkatra-foutra",
    title: "Mkatra Foutra",
    cuisine: "Comorian",
    countryIso: "KM",
    summary:
      "Fried bread with coconut, sweet or savory snack.",
    history:
      "Island bread using abundant coconuts, eaten for breakfast or snack.",
    recipeUrl: "https://www.nationaldishes.org/comoros/mkatra-foutra/",
    sources: [
      "https://www.nationaldishes.org/comoros/mkatra-foutra/",
      "https://en.wikipedia.org/wiki/Comorian_cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Seychelles (4 dishes)
  {
    id: "sc-fish-curry",
    title: "Fish Curry",
    cuisine: "Seychellois",
    countryIso: "SC",
    summary:
      "Fresh fish in coconut curry sauce, served with rice.",
    history:
      "Creole cuisine blending African, French, Indian, and Chinese influences.",
    recipeUrl: "https://www.nationaldishes.org/seychelles/fish-curry/",
    sources: [
      "https://www.nationaldishes.org/seychelles/fish-curry/",
      "https://en.wikipedia.org/wiki/Seychellois_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "sc-octopus-curry",
    title: "Octopus Curry",
    cuisine: "Seychellois",
    countryIso: "SC",
    summary:
      "Tender octopus in spiced coconut curry, island specialty.",
    history:
      "Seychelles waters abundant with octopus, curried preparation shows Indian influence.",
    recipeUrl: "https://www.nationaldishes.org/seychelles/octopus-curry/",
    sources: [
      "https://www.nationaldishes.org/seychelles/octopus-curry/",
      "https://en.wikipedia.org/wiki/Seychellois_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "sc-ladob",
    title: "Ladob",
    cuisine: "Seychellois",
    countryIso: "SC",
    summary:
      "Sweet dessert with plantains, sweet potato, and coconut milk.",
    history:
      "Traditional Creole dessert, can be savory with fish or sweet with fruit.",
    recipeUrl: "https://www.nationaldishes.org/seychelles/ladob/",
    sources: [
      "https://www.nationaldishes.org/seychelles/ladob/",
      "https://en.wikipedia.org/wiki/Seychellois_cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "sc-shark-chutney",
    title: "Shark Chutney",
    cuisine: "Seychellois",
    countryIso: "SC",
    summary:
      "Boiled shark meat with turmeric, bilimbi, and spices.",
    history:
      "Unique Seychellois dish, shark meat preserved with acidic bilimbi fruit.",
    recipeUrl: "https://www.nationaldishes.org/seychelles/shark-chutney/",
    sources: [
      "https://www.nationaldishes.org/seychelles/shark-chutney/",
      "https://en.wikipedia.org/wiki/Seychellois_cuisine"
    ],
    signals: ["appetizer"]
  },
  // Mauritius (4 dishes)
  {
    id: "mu-dholl-puri",
    title: "Dholl Puri",
    cuisine: "Mauritian",
    countryIso: "MU",
    summary:
      "Flatbread filled with ground yellow split peas, served with curry and chutney.",
    history:
      "Indian indentured laborers brought this dish, now Mauritius' most popular street food.",
    recipeUrl: "https://www.nationaldishes.org/mauritius/dholl-puri/",
    sources: [
      "https://www.nationaldishes.org/mauritius/dholl-puri/",
      "https://en.wikipedia.org/wiki/Dholl_puri"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "mu-fish-vindaye",
    title: "Fish Vindaye",
    cuisine: "Mauritian",
    countryIso: "MU",
    summary:
      "Fried fish in mustard-turmeric sauce with onions and garlic.",
    history:
      "Portuguese vindalho adapted by Mauritian Creoles, tangy pickled fish dish.",
    recipeUrl: "https://www.nationaldishes.org/mauritius/fish-vindaye/",
    sources: [
      "https://www.nationaldishes.org/mauritius/fish-vindaye/",
      "https://en.wikipedia.org/wiki/Mauritian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "mu-mine-frite",
    title: "Mine Frite",
    cuisine: "Mauritian",
    countryIso: "MU",
    summary:
      "Stir-fried noodles with vegetables and meat or seafood.",
    history:
      "Chinese influence from Hakka immigrants, adapted to Mauritian Creole flavors.",
    recipeUrl: "https://www.nationaldishes.org/mauritius/mine-frite/",
    sources: [
      "https://www.nationaldishes.org/mauritius/mine-frite/",
      "https://en.wikipedia.org/wiki/Mauritian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "mu-alouda",
    title: "Alouda",
    cuisine: "Mauritian",
    countryIso: "MU",
    summary:
      "Cold sweet drink with agar jelly, basil seeds, and milk.",
    history:
      "Indian-origin refreshing beverage, popular street drink in Mauritius.",
    recipeUrl: "https://www.nationaldishes.org/mauritius/alouda/",
    sources: [
      "https://www.nationaldishes.org/mauritius/alouda/",
      "https://en.wikipedia.org/wiki/Mauritian_cuisine"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Zimbabwe (4 dishes)
  {
    id: "zw-sadza",
    title: "Sadza",
    cuisine: "Zimbabwean",
    countryIso: "ZW",
    summary:
      "Maize meal porridge similar to ugali, national staple food.",
    history:
      "Zimbabwe's most important food, eaten daily with relish or stew.",
    recipeUrl: "https://www.nationaldishes.org/zimbabwe/sadza/",
    sources: [
      "https://www.nationaldishes.org/zimbabwe/sadza/",
      "https://en.wikipedia.org/wiki/Sadza"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "zw-nyama",
    title: "Nyama",
    cuisine: "Zimbabwean",
    countryIso: "ZW",
    summary:
      "Grilled or stewed meat, usually beef or goat, served with sadza.",
    history:
      "Meat component of traditional Zimbabwean meal, braai culture similar to South Africa.",
    recipeUrl: "https://www.nationaldishes.org/zimbabwe/nyama/",
    sources: [
      "https://www.nationaldishes.org/zimbabwe/nyama/",
      "https://en.wikipedia.org/wiki/Zimbabwean_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "zw-muriwo",
    title: "Muriwo",
    cuisine: "Zimbabwean",
    countryIso: "ZW",
    summary:
      "Leafy greens cooked with onions and tomatoes, eaten with sadza.",
    history:
      "Traditional vegetable relish, various greens used depending on season.",
    recipeUrl: "https://www.nationaldishes.org/zimbabwe/muriwo/",
    sources: [
      "https://www.nationaldishes.org/zimbabwe/muriwo/",
      "https://en.wikipedia.org/wiki/Zimbabwean_cuisine"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "zw-mapopo-candy",
    title: "Mapopo Candy",
    cuisine: "Zimbabwean",
    countryIso: "ZW",
    summary:
      "Dried papaya slices, sweet and chewy snack.",
    history:
      "Traditional way of preserving papaya, popular children's treat.",
    recipeUrl: "https://www.nationaldishes.org/zimbabwe/mapopo-candy/",
    sources: [
      "https://www.nationaldishes.org/zimbabwe/mapopo-candy/",
      "https://en.wikipedia.org/wiki/Zimbabwean_cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Zambia (4 dishes)
  {
    id: "zm-nshima",
    title: "Nshima",
    cuisine: "Zambian",
    countryIso: "ZM",
    summary:
      "Maize meal porridge, Zambian staple similar to sadza and ugali.",
    history:
      "National dish of Zambia, eaten at nearly every meal with relish.",
    recipeUrl: "https://www.nationaldishes.org/zambia/nshima/",
    sources: [
      "https://www.nationaldishes.org/zambia/nshima/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "zm-ifisashi",
    title: "Ifisashi",
    cuisine: "Zambian",
    countryIso: "ZM",
    summary:
      "Greens in peanut sauce, traditional Bemba vegetable dish.",
    history:
      "Popular relish for nshima, peanut sauce makes vegetables rich and satisfying.",
    recipeUrl: "https://www.nationaldishes.org/zambia/ifisashi/",
    sources: [
      "https://www.nationaldishes.org/zambia/ifisashi/",
      "https://en.wikipedia.org/wiki/Zambian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "zm-kapenta",
    title: "Kapenta",
    cuisine: "Zambian",
    countryIso: "ZM",
    summary:
      "Small dried fish from Lake Tanganyika, fried or cooked in tomato sauce.",
    history:
      "Important protein source, introduced to Zambian lakes, now staple food.",
    recipeUrl: "https://www.nationaldishes.org/zambia/kapenta/",
    sources: [
      "https://www.nationaldishes.org/zambia/kapenta/",
      "https://en.wikipedia.org/wiki/Kapenta"
    ],
    signals: ["main"]
  },
  {
    id: "zm-vitumbuwa",
    title: "Vitumbuwa",
    cuisine: "Zambian",
    countryIso: "ZM",
    summary:
      "Fried dough balls similar to doughnuts, breakfast or snack.",
    history:
      "Popular street food, sweet fried dough eaten throughout the day.",
    recipeUrl: "https://www.nationaldishes.org/zambia/vitumbuwa/",
    sources: [
      "https://www.nationaldishes.org/zambia/vitumbuwa/",
      "https://en.wikipedia.org/wiki/Zambian_cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Mozambique (4 dishes)
  {
    id: "mz-piri-piri-chicken",
    title: "Piri Piri Chicken",
    cuisine: "Mozambican",
    countryIso: "MZ",
    summary:
      "Grilled chicken marinated in African bird's eye chili sauce.",
    history:
      "Portuguese colonists spread piri piri globally, originated from Mozambique's chili peppers.",
    recipeUrl: "https://www.nationaldishes.org/mozambique/piri-piri-chicken/",
    sources: [
      "https://www.nationaldishes.org/mozambique/piri-piri-chicken/",
      "https://en.wikipedia.org/wiki/Piri_piri"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "mz-matapa",
    title: "Matapa",
    cuisine: "Mozambican",
    countryIso: "MZ",
    summary:
      "Cassava leaves cooked with peanuts, coconut milk, and garlic.",
    history:
      "National dish from southern Mozambique, cassava leaves pounded and slowly cooked.",
    recipeUrl: "https://www.nationaldishes.org/mozambique/matapa/",
    sources: [
      "https://www.nationaldishes.org/mozambique/matapa/",
      "https://en.wikipedia.org/wiki/Matapa"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "mz-xima",
    title: "Xima",
    cuisine: "Mozambican",
    countryIso: "MZ",
    summary:
      "Maize or cassava flour porridge, Mozambican staple starch.",
    history:
      "Similar to ugali and sadza, foundation of Mozambican meals.",
    recipeUrl: "https://www.nationaldishes.org/mozambique/xima/",
    sources: [
      "https://www.nationaldishes.org/mozambique/xima/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "mz-chamussas",
    title: "Chamussas",
    cuisine: "Mozambican",
    countryIso: "MZ",
    summary:
      "Fried pastry triangles with spiced meat or vegetable filling.",
    history:
      "Portuguese adaptation of Indian samosas, popular Mozambican snack.",
    recipeUrl: "https://www.nationaldishes.org/mozambique/chamussas/",
    sources: [
      "https://www.nationaldishes.org/mozambique/chamussas/",
      "https://en.wikipedia.org/wiki/Samosa"
    ],
    signals: ["snack"]
  },
  // Malawi (4 dishes)
  {
    id: "mw-nsima",
    title: "Nsima (Malawian)",
    cuisine: "Malawian",
    countryIso: "MW",
    summary:
      "Maize flour porridge, Malawi's national dish and daily staple.",
    history:
      "Fundamental to Malawian diet, eaten with fish, meat, or vegetable relish.",
    recipeUrl: "https://www.nationaldishes.org/malawi/nsima/",
    sources: [
      "https://www.nationaldishes.org/malawi/nsima/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "mw-chambo",
    title: "Chambo",
    cuisine: "Malawian",
    countryIso: "MW",
    summary:
      "Grilled or fried fish from Lake Malawi, national fish specialty.",
    history:
      "Lake Malawi's prized fish, eaten grilled whole with nsima.",
    recipeUrl: "https://www.nationaldishes.org/malawi/chambo/",
    sources: [
      "https://www.nationaldishes.org/malawi/chambo/",
      "https://en.wikipedia.org/wiki/Malawian_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "mw-kondowole",
    title: "Kondowole",
    cuisine: "Malawian",
    countryIso: "MW",
    summary:
      "Cassava flour porridge, alternative to maize nsima.",
    history:
      "Cassava-based staple, important backup when maize is scarce.",
    recipeUrl: "https://www.nationaldishes.org/malawi/kondowole/",
    sources: [
      "https://www.nationaldishes.org/malawi/kondowole/",
      "https://en.wikipedia.org/wiki/Malawian_cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "mw-mandasi",
    title: "Mandasi (Malawian)",
    cuisine: "Malawian",
    countryIso: "MW",
    summary:
      "Fried sweet bread similar to doughnuts, breakfast treat.",
    history:
      "East African fried dough, popular breakfast with tea in Malawi.",
    recipeUrl: "https://www.nationaldishes.org/malawi/mandasi/",
    sources: [
      "https://www.nationaldishes.org/malawi/mandasi/",
      "https://en.wikipedia.org/wiki/Mandazi"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Botswana (4 dishes)
  {
    id: "bw-seswaa",
    title: "Seswaa",
    cuisine: "Batswana",
    countryIso: "BW",
    summary:
      "Slow-cooked shredded beef or goat, pounded until tender, national dish.",
    history:
      "Traditional at weddings and celebrations, meat cooked for hours then pounded.",
    recipeUrl: "https://www.nationaldishes.org/botswana/seswaa/",
    sources: [
      "https://www.nationaldishes.org/botswana/seswaa/",
      "https://en.wikipedia.org/wiki/Seswaa"
    ],
    signals: ["main"]
  },
  {
    id: "bw-pap",
    title: "Pap",
    cuisine: "Batswana",
    countryIso: "BW",
    summary:
      "Maize meal porridge, Botswana's staple starch like sadza.",
    history:
      "Daily staple eaten with seswaa or vegetable relish.",
    recipeUrl: "https://www.nationaldishes.org/botswana/pap/",
    sources: [
      "https://www.nationaldishes.org/botswana/pap/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bw-morogo",
    title: "Morogo",
    cuisine: "Batswana",
    countryIso: "BW",
    summary:
      "Wild spinach or leafy greens cooked with onions and tomatoes.",
    history:
      "Gathered from the wild, nutritious greens eaten with pap.",
    recipeUrl: "https://www.nationaldishes.org/botswana/morogo/",
    sources: [
      "https://www.nationaldishes.org/botswana/morogo/",
      "https://en.wikipedia.org/wiki/Botswana_cuisine"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "bw-mopane-worms",
    title: "Mopane Worms",
    cuisine: "Batswana",
    countryIso: "BW",
    summary:
      "Dried caterpillars from mopane trees, protein-rich traditional food.",
    history:
      "Important protein source, dried worms can be stored and eaten as snack or in stew.",
    recipeUrl: "https://www.nationaldishes.org/botswana/mopane-worms/",
    sources: [
      "https://www.nationaldishes.org/botswana/mopane-worms/",
      "https://en.wikipedia.org/wiki/Mopane_worm"
    ],
    signals: ["snack"]
  },
  // Namibia (4 dishes)
  {
    id: "na-kapana",
    title: "Kapana",
    cuisine: "Namibian",
    countryIso: "NA",
    summary:
      "Grilled beef strips sold at street markets, popular street food.",
    history:
      "Township food culture, meat grilled fresh at outdoor markets with spicy sauce.",
    recipeUrl: "https://www.nationaldishes.org/namibia/kapana/",
    sources: [
      "https://www.nationaldishes.org/namibia/kapana/",
      "https://en.wikipedia.org/wiki/Namibian_cuisine"
    ],
    signals: ["snack"]
  },
  {
    id: "na-potjiekos",
    title: "Potjiekos",
    cuisine: "Namibian",
    countryIso: "NA",
    summary:
      "Meat and vegetable stew cooked in cast-iron pot over fire.",
    history:
      "Afrikaner tradition, slow-cooked communal meal, layers of ingredients.",
    recipeUrl: "https://www.nationaldishes.org/namibia/potjiekos/",
    sources: [
      "https://www.nationaldishes.org/namibia/potjiekos/",
      "https://en.wikipedia.org/wiki/Potjiekos"
    ],
    signals: ["main"]
  },
  {
    id: "na-biltong",
    title: "Biltong (Namibian)",
    cuisine: "Namibian",
    countryIso: "NA",
    summary:
      "Dried cured meat, Namibian version of this Southern African snack.",
    history:
      "German and Afrikaner influence, preserved meat for hot dry climate.",
    recipeUrl: "https://www.nationaldishes.org/namibia/biltong/",
    sources: [
      "https://www.nationaldishes.org/namibia/biltong/",
      "https://en.wikipedia.org/wiki/Biltong"
    ],
    signals: ["snack"]
  },
  {
    id: "na-mopane-worms",
    title: "Mopane Worms (Namibian)",
    cuisine: "Namibian",
    countryIso: "NA",
    summary:
      "Dried caterpillar snack, traditional protein source in northern Namibia.",
    history:
      "Shared with Botswana and Zimbabwe, harvested from mopane trees.",
    recipeUrl: "https://www.nationaldishes.org/namibia/mopane-worms/",
    sources: [
      "https://www.nationaldishes.org/namibia/mopane-worms/",
      "https://en.wikipedia.org/wiki/Mopane_worm"
    ],
    signals: ["snack"]
  },
  // Lesotho (4 dishes)
  {
    id: "ls-papa",
    title: "Papa",
    cuisine: "Basotho",
    countryIso: "LS",
    summary:
      "Maize meal porridge, Lesotho's staple food similar to pap.",
    history:
      "Mountain kingdom's daily food, eaten with meat or vegetable stew.",
    recipeUrl: "https://www.nationaldishes.org/lesotho/papa/",
    sources: [
      "https://www.nationaldishes.org/lesotho/papa/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ls-moroho",
    title: "Moroho",
    cuisine: "Basotho",
    countryIso: "LS",
    summary:
      "Wild spinach or greens cooked with maize meal, traditional dish.",
    history:
      "Gathered from Lesotho's mountains, nutritious greens cooked into papa.",
    recipeUrl: "https://www.nationaldishes.org/lesotho/moroho/",
    sources: [
      "https://www.nationaldishes.org/lesotho/moroho/",
      "https://en.wikipedia.org/wiki/Lesotho#Cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ls-lekhokhoane",
    title: "Lekhokhoane",
    cuisine: "Basotho",
    countryIso: "LS",
    summary:
      "Basotho hat-shaped bread, traditional steamed bread.",
    history:
      "Bread shaped like iconic Basotho hat, steamed in clay pot.",
    recipeUrl: "https://www.nationaldishes.org/lesotho/lekhokhoane/",
    sources: [
      "https://www.nationaldishes.org/lesotho/lekhokhoane/",
      "https://en.wikipedia.org/wiki/Lesotho#Cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "ls-chakalaka",
    title: "Chakalaka (Basotho)",
    cuisine: "Basotho",
    countryIso: "LS",
    summary:
      "Spicy vegetable relish with beans, tomatoes, and peppers.",
    history:
      "Southern African spicy relish, eaten with papa or bread.",
    recipeUrl: "https://www.nationaldishes.org/lesotho/chakalaka/",
    sources: [
      "https://www.nationaldishes.org/lesotho/chakalaka/",
      "https://en.wikipedia.org/wiki/Chakalaka"
    ],
    signals: ["appetizer", "vegetarian", "spicy"]
  },
  // Eswatini (Swaziland) (4 dishes)
  {
    id: "sz-sidvudvu",
    title: "Sidvudvu",
    cuisine: "Swazi",
    countryIso: "SZ",
    summary:
      "Pumpkin and maize porridge, traditional Swazi dish.",
    history:
      "Sweet and savory combination, pumpkin cooked with maize meal.",
    recipeUrl: "https://www.nationaldishes.org/eswatini/sidvudvu/",
    sources: [
      "https://www.nationaldishes.org/eswatini/sidvudvu/",
      "https://en.wikipedia.org/wiki/Eswatini#Cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "sz-emasi",
    title: "Emasi",
    cuisine: "Swazi",
    countryIso: "SZ",
    summary:
      "Fermented milk, sour drink consumed daily in Eswatini.",
    history:
      "Traditional Swazi dairy product, important in cattle-keeping culture.",
    recipeUrl: "https://www.nationaldishes.org/eswatini/emasi/",
    sources: [
      "https://www.nationaldishes.org/eswatini/emasi/",
      "https://en.wikipedia.org/wiki/Eswatini#Cuisine"
    ],
    signals: ["drink", "vegetarian"]
  },
  {
    id: "sz-pap",
    title: "Pap (Swazi)",
    cuisine: "Swazi",
    countryIso: "SZ",
    summary:
      "Maize meal porridge, Eswatini's staple starch.",
    history:
      "Daily food across Eswatini, eaten with meat or vegetable stew.",
    recipeUrl: "https://www.nationaldishes.org/eswatini/pap/",
    sources: [
      "https://www.nationaldishes.org/eswatini/pap/",
      "https://en.wikipedia.org/wiki/Ugali"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "sz-umncweba",
    title: "Umncweba",
    cuisine: "Swazi",
    countryIso: "SZ",
    summary:
      "Dried meat strips, Swazi version of biltong.",
    history:
      "Preserved meat for storage, important protein source.",
    recipeUrl: "https://www.nationaldishes.org/eswatini/umncweba/",
    sources: [
      "https://www.nationaldishes.org/eswatini/umncweba/",
      "https://en.wikipedia.org/wiki/Biltong"
    ],
    signals: ["snack"]
  },
  // Libya (4 dishes)
  {
    id: "ly-couscous",
    title: "Couscous (Libyan)",
    cuisine: "Libyan",
    countryIso: "LY",
    summary:
      "Steamed semolina with lamb, vegetables, and spiced broth.",
    history:
      "North African staple, Libyan version often includes fish in coastal areas.",
    recipeUrl: "https://www.nationaldishes.org/libya/couscous/",
    sources: [
      "https://www.nationaldishes.org/libya/couscous/",
      "https://en.wikipedia.org/wiki/Couscous"
    ],
    signals: ["main"]
  },
  {
    id: "ly-bazeen",
    title: "Bazeen",
    cuisine: "Libyan",
    countryIso: "LY",
    summary:
      "Barley flour dough in center of plate surrounded by tomato sauce and meat.",
    history:
      "Libya's national dish, eaten communally by breaking off pieces with hands.",
    recipeUrl: "https://www.nationaldishes.org/libya/bazeen/",
    sources: [
      "https://www.nationaldishes.org/libya/bazeen/",
      "https://en.wikipedia.org/wiki/Bazin_(food)"
    ],
    signals: ["main"]
  },
  {
    id: "ly-shorba",
    title: "Shorba",
    cuisine: "Libyan",
    countryIso: "LY",
    summary:
      "Spiced soup with lamb, vegetables, and pasta or orzo.",
    history:
      "Traditional Libyan soup, often eaten to break fast during Ramadan.",
    recipeUrl: "https://www.nationaldishes.org/libya/shorba/",
    sources: [
      "https://www.nationaldishes.org/libya/shorba/",
      "https://en.wikipedia.org/wiki/Libyan_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "ly-asida",
    title: "Asida (Libyan)",
    cuisine: "Libyan",
    countryIso: "LY",
    summary:
      "Wheat flour pudding with honey and butter, sweet dish.",
    history:
      "Traditional dessert for celebrations and special occasions.",
    recipeUrl: "https://www.nationaldishes.org/libya/asida/",
    sources: [
      "https://www.nationaldishes.org/libya/asida/",
      "https://en.wikipedia.org/wiki/Asida"
    ],
    signals: ["dessert", "vegetarian"]
  }
] as const;
