/**
 * Asian dishes - Comprehensive collection
 * 165 dishes across 40 Asian countries
 */

export const asiaDishes = [
  // China (5 dishes)
  {
    id: "cn-kung-pao-chicken",
    title: "Kung Pao Chicken",
    cuisine: "Chinese",
    countryIso: "CN",
    summary:
      "Spicy Sichuan stir-fry with chicken, peanuts, vegetables, and dried chili peppers in savory sauce.",
    history:
      "Named after Ding Baozhen, a Qing Dynasty official whose title was Gongbao (Palace Guardian).",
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
    summary:
      "Crispy-skinned roasted duck carved tableside, served with pancakes, scallions, and hoisin sauce.",
    history:
      "Imperial dish dating to the Yuan Dynasty, perfected in Beijing over 600 years.",
    recipeUrl: "https://en.wikipedia.org/wiki/Peking_duck",
    sources: [
      "https://en.wikipedia.org/wiki/Peking_duck",
      "https://www.nationaldishes.org/china/peking-duck/"
    ],
    signals: ["main"]
  },
  {
    id: "cn-xiaolongbao",
    title: "Xiaolongbao (Soup Dumplings)",
    cuisine: "Chinese",
    countryIso: "CN",
    summary:
      "Steamed dumplings filled with pork and hot broth, traditionally from Shanghai.",
    history:
      "Created in 19th-century Nanxiang, now a dim sum icon worldwide.",
    recipeUrl: "https://en.wikipedia.org/wiki/Xiaolongbao",
    sources: [
      "https://en.wikipedia.org/wiki/Xiaolongbao",
      "https://www.nationaldishes.org/china/xiaolongbao/"
    ],
    signals: ["appetizer"]
  },
  {
    id: "cn-mapo-tofu",
    title: "Mapo Tofu",
    cuisine: "Chinese",
    countryIso: "CN",
    summary:
      "Spicy Sichuan dish with silky tofu in chili bean sauce, ground pork, and numbing Sichuan peppercorns.",
    history:
      "Created by Chen Mapo in 1860s Chengdu, named after the pockmarked old woman who invented it.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mapo_tofu",
    sources: [
      "https://en.wikipedia.org/wiki/Mapo_tofu",
      "https://www.nationaldishes.org/china/mapo-tofu/"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "cn-mooncake",
    title: "Mooncake",
    cuisine: "Chinese",
    countryIso: "CN",
    summary:
      "Round pastry with lotus seed paste and salted egg yolk, eaten during Mid-Autumn Festival.",
    history:
      "Symbol of unity dating back to Tang Dynasty, used to hide messages during Yuan rebellion.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mooncake",
    sources: [
      "https://en.wikipedia.org/wiki/Mooncake",
      "https://www.nationaldishes.org/china/mooncake/"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // South Korea (4 dishes)
  {
    id: "kr-kimchi",
    title: "Kimchi",
    cuisine: "Korean",
    countryIso: "KR",
    summary:
      "Fermented napa cabbage with chili, garlic, ginger, and fish sauce, Korea's national side dish.",
    history:
      "Ancient preservation method dating back 2000 years, essential to every Korean meal.",
    recipeUrl: "https://www.nationaldishes.org/south-korea/kimchi/",
    sources: [
      "https://www.nationaldishes.org/south-korea/kimchi/",
      "https://en.wikipedia.org/wiki/Kimchi"
    ],
    signals: ["appetizer", "spicy"]
  },
  {
    id: "kr-bibimbap",
    title: "Bibimbap",
    cuisine: "Korean",
    countryIso: "KR",
    summary:
      "Rice bowl topped with seasoned vegetables, egg, gochujang, and optional beef, mixed before eating.",
    history:
      "Jeonju specialty meaning mixed rice, served to Korean royalty in hot stone bowls.",
    recipeUrl: "https://www.nationaldishes.org/south-korea/bibimbap/",
    sources: [
      "https://www.nationaldishes.org/south-korea/bibimbap/",
      "https://en.wikipedia.org/wiki/Bibimbap"
    ],
    signals: ["main"]
  },
  {
    id: "kr-bulgogi",
    title: "Bulgogi",
    cuisine: "Korean",
    countryIso: "KR",
    summary:
      "Marinated beef grilled or stir-fried with soy, sugar, sesame oil, garlic, and pear.",
    history:
      "Fire meat tradition from Goguryeo era, sweet-savory marinade developed in Joseon period.",
    recipeUrl: "https://www.nationaldishes.org/south-korea/bulgogi/",
    sources: [
      "https://www.nationaldishes.org/south-korea/bulgogi/",
      "https://en.wikipedia.org/wiki/Bulgogi"
    ],
    signals: ["main"]
  },
  {
    id: "kr-tteokbokki",
    title: "Tteokbokki",
    cuisine: "Korean",
    countryIso: "KR",
    summary:
      "Chewy rice cakes in sweet-spicy gochujang sauce, popular Korean street food.",
    history:
      "Originally a royal court dish, reinvented as spicy street food in 1950s Seoul.",
    recipeUrl: "https://www.nationaldishes.org/south-korea/tteokbokki/",
    sources: [
      "https://www.nationaldishes.org/south-korea/tteokbokki/",
      "https://en.wikipedia.org/wiki/Tteokbokki"
    ],
    signals: ["snack", "spicy", "vegetarian"]
  },
  // Vietnam (4 dishes)
  {
    id: "vn-pho",
    title: "Phở",
    cuisine: "Vietnamese",
    countryIso: "VN",
    summary:
      "Aromatic beef or chicken noodle soup with rice noodles, herbs, lime, and chili.",
    history:
      "Born in early 20th-century Hanoi, blending French and Chinese influences.",
    recipeUrl: "https://www.nationaldishes.org/vietnam/pho/",
    sources: [
      "https://www.nationaldishes.org/vietnam/pho/",
      "https://en.wikipedia.org/wiki/Pho"
    ],
    signals: ["main"]
  },
  {
    id: "vn-banh-mi",
    title: "Bánh Mì",
    cuisine: "Vietnamese",
    countryIso: "VN",
    summary:
      "Baguette sandwich with pâté, pickled vegetables, cilantro, chili, and various proteins.",
    history:
      "French colonial legacy transformed with Vietnamese flavors in 1950s Saigon.",
    recipeUrl: "https://www.nationaldishes.org/vietnam/banh-mi/",
    sources: [
      "https://www.nationaldishes.org/vietnam/banh-mi/",
      "https://en.wikipedia.org/wiki/B%C3%A1nh_m%C3%AC"
    ],
    signals: ["main"]
  },
  {
    id: "vn-bun-cha",
    title: "Bún Chả",
    cuisine: "Vietnamese",
    countryIso: "VN",
    summary:
      "Grilled pork patties and slices with rice noodles, herbs, and sweet fish sauce dipping broth.",
    history:
      "Hanoi street food specialty, gained fame after Obama and Bourdain shared a meal.",
    recipeUrl: "https://www.nationaldishes.org/vietnam/bun-cha/",
    sources: [
      "https://www.nationaldishes.org/vietnam/bun-cha/",
      "https://en.wikipedia.org/wiki/B%C3%BAn_ch%E1%BA%A3"
    ],
    signals: ["main"]
  },
  {
    id: "vn-ca-phe-sua-da",
    title: "Cà Phê Sữa Đá",
    cuisine: "Vietnamese",
    countryIso: "VN",
    summary:
      "Strong dark-roast coffee dripped through phin filter over ice with sweetened condensed milk.",
    history:
      "French coffee culture adapted with sweetened milk due to dairy scarcity.",
    recipeUrl: "https://www.nationaldishes.org/vietnam/vietnamese-iced-coffee/",
    sources: [
      "https://www.nationaldishes.org/vietnam/vietnamese-iced-coffee/",
      "https://en.wikipedia.org/wiki/Vietnamese_iced_coffee"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Indonesia (4 dishes)
  {
    id: "id-nasi-goreng",
    title: "Nasi Goreng",
    cuisine: "Indonesian",
    countryIso: "ID",
    summary:
      "Fried rice with kecap manis, shrimp paste, tamarind, chili, topped with fried egg.",
    history:
      "Indonesia's national dish, Chinese fried rice adapted with local spices.",
    recipeUrl: "https://www.nationaldishes.org/indonesia/nasi-goreng/",
    sources: [
      "https://www.nationaldishes.org/indonesia/nasi-goreng/",
      "https://en.wikipedia.org/wiki/Nasi_goreng"
    ],
    signals: ["main"]
  },
  {
    id: "id-rendang",
    title: "Rendang",
    cuisine: "Indonesian",
    countryIso: "ID",
    summary:
      "Slow-cooked beef in coconut milk and spices until dark, tender, and intensely flavorful.",
    history:
      "Minangkabau ceremonial dish from West Sumatra, voted world's most delicious food.",
    recipeUrl: "https://www.nationaldishes.org/indonesia/rendang/",
    sources: [
      "https://www.nationaldishes.org/indonesia/rendang/",
      "https://en.wikipedia.org/wiki/Rendang"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "id-satay",
    title: "Satay (Sate)",
    cuisine: "Indonesian",
    countryIso: "ID",
    summary:
      "Grilled skewered meat with peanut sauce, served with rice cakes and pickled vegetables.",
    history:
      "Javanese adaptation of Indian kebabs, now Southeast Asian street food icon.",
    recipeUrl: "https://www.nationaldishes.org/indonesia/satay/",
    sources: [
      "https://www.nationaldishes.org/indonesia/satay/",
      "https://en.wikipedia.org/wiki/Satay"
    ],
    signals: ["main"]
  },
  {
    id: "id-gado-gado",
    title: "Gado-Gado",
    cuisine: "Indonesian",
    countryIso: "ID",
    summary:
      "Vegetable salad with boiled eggs, potatoes, tofu, tempeh, and rich peanut sauce dressing.",
    history:
      "Jakarta street food meaning mix-mix, vegetarian protein-rich salad.",
    recipeUrl: "https://www.nationaldishes.org/indonesia/gado-gado/",
    sources: [
      "https://www.nationaldishes.org/indonesia/gado-gado/",
      "https://en.wikipedia.org/wiki/Gado-gado"
    ],
    signals: ["main", "vegetarian"]
  },
  // Malaysia (4 dishes)
  {
    id: "my-nasi-lemak",
    title: "Nasi Lemak",
    cuisine: "Malaysian",
    countryIso: "MY",
    summary:
      "Coconut rice with sambal, fried anchovies, peanuts, cucumber, and boiled egg.",
    history:
      "Malaysia's national breakfast, originally Malay farmers' meal, now eaten all day.",
    recipeUrl: "https://www.nationaldishes.org/malaysia/nasi-lemak/",
    sources: [
      "https://www.nationaldishes.org/malaysia/nasi-lemak/",
      "https://en.wikipedia.org/wiki/Nasi_lemak"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "my-laksa",
    title: "Laksa",
    cuisine: "Malaysian",
    countryIso: "MY",
    summary:
      "Spicy coconut curry noodle soup with shrimp, tofu puffs, and fragrant herbs.",
    history:
      "Peranakan fusion of Chinese and Malay cuisine, regional variations across Malaysia.",
    recipeUrl: "https://www.nationaldishes.org/malaysia/laksa/",
    sources: [
      "https://www.nationaldishes.org/malaysia/laksa/",
      "https://en.wikipedia.org/wiki/Laksa"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "my-char-kway-teow",
    title: "Char Kway Teow",
    cuisine: "Malaysian",
    countryIso: "MY",
    summary:
      "Stir-fried flat rice noodles with shrimp, Chinese sausage, egg, and bean sprouts in dark soy.",
    history:
      "Penang hawker staple, originally fisherman's high-calorie meal.",
    recipeUrl: "https://www.nationaldishes.org/malaysia/char-kway-teow/",
    sources: [
      "https://www.nationaldishes.org/malaysia/char-kway-teow/",
      "https://en.wikipedia.org/wiki/Char_kway_teow"
    ],
    signals: ["main"]
  },
  {
    id: "my-roti-canai",
    title: "Roti Canai",
    cuisine: "Malaysian",
    countryIso: "MY",
    summary:
      "Flaky flatbread served with curry dipping sauce, stretched thin and pan-fried crispy.",
    history:
      "Indian-Muslim (Mamak) breakfast staple, brought by Tamil immigrants.",
    recipeUrl: "https://www.nationaldishes.org/malaysia/roti-canai/",
    sources: [
      "https://www.nationaldishes.org/malaysia/roti-canai/",
      "https://en.wikipedia.org/wiki/Roti_canai"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Singapore (4 dishes)
  {
    id: "sg-chili-crab",
    title: "Chili Crab",
    cuisine: "Singaporean",
    countryIso: "SG",
    summary:
      "Mud crab stir-fried in sweet-spicy tomato-chili sauce, eaten with fried buns.",
    history:
      "Created in 1956 by Cher Yam Tian, now Singapore's national dish.",
    recipeUrl: "https://www.nationaldishes.org/singapore/chili-crab/",
    sources: [
      "https://www.nationaldishes.org/singapore/chili-crab/",
      "https://en.wikipedia.org/wiki/Chilli_crab"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "sg-hainanese-chicken-rice",
    title: "Hainanese Chicken Rice",
    cuisine: "Singaporean",
    countryIso: "SG",
    summary:
      "Poached chicken with fragrant rice cooked in chicken broth, served with ginger-chili sauce.",
    history:
      "Brought by Hainanese immigrants, adapted and perfected in Singapore hawker centers.",
    recipeUrl: "https://www.nationaldishes.org/singapore/chicken-rice/",
    sources: [
      "https://www.nationaldishes.org/singapore/chicken-rice/",
      "https://en.wikipedia.org/wiki/Hainanese_chicken_rice"
    ],
    signals: ["main"]
  },
  {
    id: "sg-laksa",
    title: "Laksa (Singaporean)",
    cuisine: "Singaporean",
    countryIso: "SG",
    summary:
      "Spicy coconut curry noodle soup with prawns, fishcake, and cockles in rich broth.",
    history:
      "Katong laksa variant with cut noodles, eaten with spoon only, Peranakan heritage.",
    recipeUrl: "https://www.nationaldishes.org/singapore/laksa/",
    sources: [
      "https://www.nationaldishes.org/singapore/laksa/",
      "https://en.wikipedia.org/wiki/Laksa"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "sg-kaya-toast",
    title: "Kaya Toast",
    cuisine: "Singaporean",
    countryIso: "SG",
    summary:
      "Toasted bread with coconut-egg jam and butter, eaten with soft-boiled eggs and coffee.",
    history:
      "Hainanese kopitiam breakfast tradition, kaya jam recipe perfected over generations.",
    recipeUrl: "https://www.nationaldishes.org/singapore/kaya-toast/",
    sources: [
      "https://www.nationaldishes.org/singapore/kaya-toast/",
      "https://en.wikipedia.org/wiki/Kaya_toast"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Philippines (4 dishes)
  {
    id: "ph-adobo",
    title: "Adobo",
    cuisine: "Filipino",
    countryIso: "PH",
    summary:
      "Chicken or pork braised in vinegar, soy sauce, garlic, and bay leaves until tender.",
    history:
      "Pre-colonial vinegar preservation method, named by Spanish, Philippines' national dish.",
    recipeUrl: "https://www.nationaldishes.org/philippines/adobo/",
    sources: [
      "https://www.nationaldishes.org/philippines/adobo/",
      "https://en.wikipedia.org/wiki/Philippine_adobo"
    ],
    signals: ["main"]
  },
  {
    id: "ph-sinigang",
    title: "Sinigang",
    cuisine: "Filipino",
    countryIso: "PH",
    summary:
      "Sour soup with pork, shrimp, or fish, tamarind broth, and vegetables like kangkong.",
    history:
      "Ancient Filipino sour soup using indigenous fruits, comfort food for all occasions.",
    recipeUrl: "https://www.nationaldishes.org/philippines/sinigang/",
    sources: [
      "https://www.nationaldishes.org/philippines/sinigang/",
      "https://en.wikipedia.org/wiki/Sinigang"
    ],
    signals: ["main"]
  },
  {
    id: "ph-lechon",
    title: "Lechon",
    cuisine: "Filipino",
    countryIso: "PH",
    summary:
      "Whole roasted pig with crispy crackling skin, stuffed with lemongrass and spices.",
    history:
      "Spanish colonial influence, centerpiece of Filipino fiestas and celebrations.",
    recipeUrl: "https://www.nationaldishes.org/philippines/lechon/",
    sources: [
      "https://www.nationaldishes.org/philippines/lechon/",
      "https://en.wikipedia.org/wiki/Lechon"
    ],
    signals: ["main"]
  },
  {
    id: "ph-halo-halo",
    title: "Halo-Halo",
    cuisine: "Filipino",
    countryIso: "PH",
    summary:
      "Shaved ice dessert with sweetened beans, fruits, jellies, leche flan, and purple yam ice cream.",
    history:
      "Meaning mix-mix, evolved from Japanese kakigori during American colonial period.",
    recipeUrl: "https://www.nationaldishes.org/philippines/halo-halo/",
    sources: [
      "https://www.nationaldishes.org/philippines/halo-halo/",
      "https://en.wikipedia.org/wiki/Halo-halo"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Taiwan (4 dishes)
  {
    id: "tw-beef-noodle-soup",
    title: "Beef Noodle Soup",
    cuisine: "Taiwanese",
    countryIso: "TW",
    summary:
      "Braised beef in rich spiced broth with thick wheat noodles, bok choy, and pickled mustard greens.",
    history:
      "Created by Sichuan refugees in 1940s Taiwan, now Taiwan's national dish.",
    recipeUrl: "https://www.nationaldishes.org/taiwan/beef-noodle-soup/",
    sources: [
      "https://www.nationaldishes.org/taiwan/beef-noodle-soup/",
      "https://en.wikipedia.org/wiki/Beef_noodle_soup"
    ],
    signals: ["main"]
  },
  {
    id: "tw-xiaolongbao",
    title: "Xiaolongbao (Taiwanese)",
    cuisine: "Taiwanese",
    countryIso: "TW",
    summary:
      "Soup dumplings with thin skin and hot broth, Din Tai Fung made them world-famous.",
    history:
      "Shanghai immigrants brought the recipe, perfected in Taiwan to global acclaim.",
    recipeUrl: "https://www.nationaldishes.org/taiwan/xiaolongbao/",
    sources: [
      "https://www.nationaldishes.org/taiwan/xiaolongbao/",
      "https://en.wikipedia.org/wiki/Xiaolongbao"
    ],
    signals: ["appetizer"]
  },
  {
    id: "tw-bubble-tea",
    title: "Bubble Tea (Boba)",
    cuisine: "Taiwanese",
    countryIso: "TW",
    summary:
      "Sweet milk tea with chewy tapioca pearls, served cold with wide straws.",
    history:
      "Invented in 1980s Taichung, sparked global bubble tea phenomenon.",
    recipeUrl: "https://www.nationaldishes.org/taiwan/bubble-tea/",
    sources: [
      "https://www.nationaldishes.org/taiwan/bubble-tea/",
      "https://en.wikipedia.org/wiki/Bubble_tea"
    ],
    signals: ["drink", "vegetarian"]
  },
  {
    id: "tw-stinky-tofu",
    title: "Stinky Tofu",
    cuisine: "Taiwanese",
    countryIso: "TW",
    summary:
      "Fermented tofu deep-fried crispy outside, soft inside, served with pickled cabbage.",
    history:
      "Night market icon with pungent smell, acquired taste beloved by locals.",
    recipeUrl: "https://www.nationaldishes.org/taiwan/stinky-tofu/",
    sources: [
      "https://www.nationaldishes.org/taiwan/stinky-tofu/",
      "https://en.wikipedia.org/wiki/Stinky_tofu"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Myanmar (4 dishes)
  {
    id: "mm-mohinga",
    title: "Mohinga",
    cuisine: "Burmese",
    countryIso: "MM",
    summary:
      "Fish soup with rice noodles, lemongrass, ginger, and crispy fritters, Myanmar's national dish.",
    history:
      "Traditional breakfast eaten across Myanmar, each region has unique variations.",
    recipeUrl: "https://www.nationaldishes.org/myanmar/mohinga/",
    sources: [
      "https://www.nationaldishes.org/myanmar/mohinga/",
      "https://en.wikipedia.org/wiki/Mohinga"
    ],
    signals: ["main"]
  },
  {
    id: "mm-tea-leaf-salad",
    title: "Lahpet (Tea Leaf Salad)",
    cuisine: "Burmese",
    countryIso: "MM",
    summary:
      "Fermented tea leaves mixed with fried beans, sesame, garlic, tomatoes, and lime.",
    history:
      "Ancient Burmese dish, tea leaves traditionally offered at important ceremonies.",
    recipeUrl: "https://www.nationaldishes.org/myanmar/tea-leaf-salad/",
    sources: [
      "https://www.nationaldishes.org/myanmar/tea-leaf-salad/",
      "https://en.wikipedia.org/wiki/Lahpet"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "mm-shan-noodles",
    title: "Shan Noodles",
    cuisine: "Burmese",
    countryIso: "MM",
    summary:
      "Rice noodles in savory chicken-tomato sauce or clear broth, topped with peanuts and herbs.",
    history:
      "From Shan State, popular breakfast or snack throughout Myanmar.",
    recipeUrl: "https://www.nationaldishes.org/myanmar/shan-noodles/",
    sources: [
      "https://www.nationaldishes.org/myanmar/shan-noodles/",
      "https://en.wikipedia.org/wiki/Shan_noodles"
    ],
    signals: ["main"]
  },
  {
    id: "mm-samusa",
    title: "Samusa",
    cuisine: "Burmese",
    countryIso: "MM",
    summary:
      "Triangular pastry filled with potato, peas, and spices, served with tamarind chutney.",
    history:
      "Indian samosa adapted with Burmese flavors, popular street food snack.",
    recipeUrl: "https://www.nationaldishes.org/myanmar/samusa/",
    sources: [
      "https://en.wikipedia.org/wiki/Samosa",
      "https://www.nationaldishes.org/myanmar/samusa/"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Cambodia (4 dishes)
  {
    id: "kh-amok",
    title: "Amok",
    cuisine: "Cambodian",
    countryIso: "KH",
    summary:
      "Fish curry steamed in banana leaves with coconut milk, lemongrass, and turmeric.",
    history:
      "Cambodia's national dish, ancient Khmer recipe with royal court origins.",
    recipeUrl: "https://www.nationaldishes.org/cambodia/amok/",
    sources: [
      "https://www.nationaldishes.org/cambodia/amok/",
      "https://en.wikipedia.org/wiki/Amok_(dish)"
    ],
    signals: ["main"]
  },
  {
    id: "kh-bai-sach-chrouk",
    title: "Bai Sach Chrouk",
    cuisine: "Cambodian",
    countryIso: "KH",
    summary:
      "Grilled pork marinated in coconut milk and garlic, served over rice with pickles.",
    history:
      "Traditional Cambodian breakfast, street vendors prepare it fresh each morning.",
    recipeUrl: "https://www.nationaldishes.org/cambodia/bai-sach-chrouk/",
    sources: [
      "https://www.nationaldishes.org/cambodia/bai-sach-chrouk/",
      "https://en.wikipedia.org/wiki/Bai_sach_chrouk"
    ],
    signals: ["main"]
  },
  {
    id: "kh-nom-banh-chok",
    title: "Nom Banh Chok",
    cuisine: "Cambodian",
    countryIso: "KH",
    summary:
      "Fresh rice noodles with fish-based green curry gravy, cucumbers, and herbs.",
    history:
      "Khmer noodles eaten for breakfast, curry paste made from lemongrass and turmeric.",
    recipeUrl: "https://www.nationaldishes.org/cambodia/nom-banh-chok/",
    sources: [
      "https://www.nationaldishes.org/cambodia/nom-banh-chok/",
      "https://en.wikipedia.org/wiki/Nom_banh_chok"
    ],
    signals: ["main"]
  },
  {
    id: "kh-num-pang",
    title: "Num Pang",
    cuisine: "Cambodian",
    countryIso: "KH",
    summary:
      "Baguette sandwich with pâté, pickled vegetables, cilantro, and grilled meat or eggs.",
    history:
      "French colonial influence, similar to Vietnamese bánh mì with Khmer twists.",
    recipeUrl: "https://www.nationaldishes.org/cambodia/num-pang/",
    sources: [
      "https://www.nationaldishes.org/cambodia/num-pang/",
      "https://en.wikipedia.org/wiki/Num_pang"
    ],
    signals: ["main"]
  },
  // Laos (4 dishes)
  {
    id: "la-larb",
    title: "Larb",
    cuisine: "Lao",
    countryIso: "LA",
    summary:
      "Minced meat salad with lime, fish sauce, mint, cilantro, and toasted rice powder.",
    history:
      "National dish of Laos, often considered the oldest Lao dish still eaten today.",
    recipeUrl: "https://www.nationaldishes.org/laos/larb/",
    sources: [
      "https://www.nationaldishes.org/laos/larb/",
      "https://en.wikipedia.org/wiki/Larb"
    ],
    signals: ["main"]
  },
  {
    id: "la-sticky-rice",
    title: "Sticky Rice (Khao Niao)",
    cuisine: "Lao",
    countryIso: "LA",
    summary:
      "Glutinous rice steamed in bamboo basket, eaten with hands as staple at every meal.",
    history:
      "Laos eats more sticky rice per capita than any country, cultural identity food.",
    recipeUrl: "https://www.nationaldishes.org/laos/sticky-rice/",
    sources: [
      "https://www.nationaldishes.org/laos/sticky-rice/",
      "https://en.wikipedia.org/wiki/Glutinous_rice"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "la-tam-mak-hoong",
    title: "Tam Mak Hoong (Papaya Salad)",
    cuisine: "Lao",
    countryIso: "LA",
    summary:
      "Spicy green papaya salad pounded with chili, lime, fish sauce, and fermented crab.",
    history:
      "Lao version of som tam, fierce flavors with fermented crab paste.",
    recipeUrl: "https://www.nationaldishes.org/laos/papaya-salad/",
    sources: [
      "https://www.nationaldishes.org/laos/papaya-salad/",
      "https://en.wikipedia.org/wiki/Green_papaya_salad"
    ],
    signals: ["appetizer", "spicy"]
  },
  {
    id: "la-ping-kai",
    title: "Ping Kai (Grilled Chicken)",
    cuisine: "Lao",
    countryIso: "LA",
    summary:
      "Marinated chicken grilled over charcoal, served with sticky rice and spicy dipping sauce.",
    history:
      "Street food staple, whole chickens butterflied and grilled roadside.",
    recipeUrl: "https://www.nationaldishes.org/laos/grilled-chicken/",
    sources: [
      "https://www.nationaldishes.org/laos/grilled-chicken/",
      "https://en.wikipedia.org/wiki/Ping_kai"
    ],
    signals: ["main", "spicy"]
  },
  // Bangladesh (4 dishes)
  {
    id: "bd-rice-fish",
    title: "Rice and Fish",
    cuisine: "Bangladeshi",
    countryIso: "BD",
    summary:
      "Steamed rice with various fish curries, the everyday meal of Bangladesh.",
    history:
      "Traditional staple reflecting Bangladesh's rivers and rice paddies, eaten daily.",
    recipeUrl: "https://www.nationaldishes.org/bangladesh/rice-and-fish/",
    sources: [
      "https://www.nationaldishes.org/bangladesh/rice-and-fish/",
      "https://en.wikipedia.org/wiki/Bangladeshi_cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "bd-biryani",
    title: "Biryani (Bangladeshi)",
    cuisine: "Bangladeshi",
    countryIso: "BD",
    summary:
      "Fragrant rice with spiced meat, potatoes, boiled eggs, yogurt, and saffron.",
    history:
      "Mughal influence, Dhaka biryani uses mustard oil and potatoes uniquely.",
    recipeUrl: "https://www.nationaldishes.org/bangladesh/biryani/",
    sources: [
      "https://www.nationaldishes.org/bangladesh/biryani/",
      "https://en.wikipedia.org/wiki/Biryani"
    ],
    signals: ["main"]
  },
  {
    id: "bd-pitha",
    title: "Pitha",
    cuisine: "Bangladeshi",
    countryIso: "BD",
    summary:
      "Rice flour cakes steamed or fried, sweet or savory, eaten during harvest festivals.",
    history:
      "Ancient Bengali tradition, hundreds of pitha varieties for winter celebrations.",
    recipeUrl: "https://www.nationaldishes.org/bangladesh/pitha/",
    sources: [
      "https://www.nationaldishes.org/bangladesh/pitha/",
      "https://en.wikipedia.org/wiki/Pitha"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "bd-hilsa-curry",
    title: "Hilsa Curry",
    cuisine: "Bangladeshi",
    countryIso: "BD",
    summary:
      "National fish hilsa cooked in mustard paste with green chilies and turmeric.",
    history:
      "Hilsa is Bangladesh's national fish, monsoon delicacy from rivers and Bay of Bengal.",
    recipeUrl: "https://www.nationaldishes.org/bangladesh/hilsa-curry/",
    sources: [
      "https://www.nationaldishes.org/bangladesh/hilsa-curry/",
      "https://en.wikipedia.org/wiki/Ilish"
    ],
    signals: ["main", "spicy"]
  },
  // Pakistan (4 dishes)
  {
    id: "pk-biryani",
    title: "Biryani (Pakistani)",
    cuisine: "Pakistani",
    countryIso: "PK",
    summary:
      "Layered rice with spiced meat, yogurt, fried onions, and aromatic spices.",
    history:
      "Mughal legacy, Karachi and Lahore biryanis are distinct regional styles.",
    recipeUrl: "https://www.nationaldishes.org/pakistan/biryani/",
    sources: [
      "https://www.nationaldishes.org/pakistan/biryani/",
      "https://en.wikipedia.org/wiki/Biryani"
    ],
    signals: ["main"]
  },
  {
    id: "pk-nihari",
    title: "Nihari",
    cuisine: "Pakistani",
    countryIso: "PK",
    summary:
      "Slow-cooked beef stew with bone marrow, spices, and wheat flour, garnished with ginger.",
    history:
      "Mughal-era breakfast dish from Old Delhi, now Pakistani national treasure.",
    recipeUrl: "https://www.nationaldishes.org/pakistan/nihari/",
    sources: [
      "https://www.nationaldishes.org/pakistan/nihari/",
      "https://en.wikipedia.org/wiki/Nihari"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "pk-chapli-kebab",
    title: "Chapli Kebab",
    cuisine: "Pakistani",
    countryIso: "PK",
    summary:
      "Flat minced meat patty with coriander, tomatoes, and spices, fried crispy.",
    history:
      "Pashtun specialty from Peshawar, named for chappal (sandal) shape.",
    recipeUrl: "https://www.nationaldishes.org/pakistan/chapli-kebab/",
    sources: [
      "https://www.nationaldishes.org/pakistan/chapli-kebab/",
      "https://en.wikipedia.org/wiki/Chapli_kebab"
    ],
    signals: ["main"]
  },
  {
    id: "pk-halwa-puri",
    title: "Halwa Puri",
    cuisine: "Pakistani",
    countryIso: "PK",
    summary:
      "Breakfast combo of sweet semolina halwa, fried bread, and chickpea curry.",
    history:
      "Sunday breakfast tradition, social meal shared with family and friends.",
    recipeUrl: "https://www.nationaldishes.org/pakistan/halwa-puri/",
    sources: [
      "https://www.nationaldishes.org/pakistan/halwa-puri/",
      "https://en.wikipedia.org/wiki/Halwa_puri"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Sri Lanka (4 dishes)
  {
    id: "lk-rice-curry",
    title: "Rice and Curry",
    cuisine: "Sri Lankan",
    countryIso: "LK",
    summary:
      "Steamed rice with multiple curries including dhal, vegetables, fish, and sambols.",
    history:
      "Sri Lanka's national dish, every meal features rice with 4-5 accompanying curries.",
    recipeUrl: "https://www.nationaldishes.org/sri-lanka/rice-and-curry/",
    sources: [
      "https://www.nationaldishes.org/sri-lanka/rice-and-curry/",
      "https://en.wikipedia.org/wiki/Sri_Lankan_cuisine"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "lk-kottu-roti",
    title: "Kottu Roti",
    cuisine: "Sri Lankan",
    countryIso: "LK",
    summary:
      "Chopped roti stir-fried with vegetables, egg, and meat, rhythmically beaten on griddle.",
    history:
      "Street food created in 1980s, sound of metal blades chopping is iconic.",
    recipeUrl: "https://www.nationaldishes.org/sri-lanka/kottu-roti/",
    sources: [
      "https://www.nationaldishes.org/sri-lanka/kottu-roti/",
      "https://en.wikipedia.org/wiki/Kottu"
    ],
    signals: ["main"]
  },
  {
    id: "lk-hoppers",
    title: "Hoppers (Appa)",
    cuisine: "Sri Lankan",
    countryIso: "LK",
    summary:
      "Bowl-shaped coconut milk pancakes with crispy edges, served plain or with egg center.",
    history:
      "South Indian influence, breakfast staple eaten with sambol and curry.",
    recipeUrl: "https://www.nationaldishes.org/sri-lanka/hoppers/",
    sources: [
      "https://www.nationaldishes.org/sri-lanka/hoppers/",
      "https://en.wikipedia.org/wiki/Appam"
    ],
    signals: ["snack"]
  },
  {
    id: "lk-lamprais",
    title: "Lamprais",
    cuisine: "Sri Lankan",
    countryIso: "LK",
    summary:
      "Dutch Burgher dish of rice, curries, meatballs, and sambol baked in banana leaf.",
    history:
      "Dutch colonial legacy meaning rice packet, labor-intensive festive dish.",
    recipeUrl: "https://www.nationaldishes.org/sri-lanka/lamprais/",
    sources: [
      "https://www.nationaldishes.org/sri-lanka/lamprais/",
      "https://en.wikipedia.org/wiki/Lamprais"
    ],
    signals: ["main"]
  },
  // Nepal (4 dishes)
  {
    id: "np-dal-bhat",
    title: "Dal Bhat",
    cuisine: "Nepali",
    countryIso: "NP",
    summary:
      "Lentil soup with steamed rice, vegetable curry, pickle, and papad, eaten twice daily.",
    history:
      "Nepal's staple meal, gives strength to Sherpas and trekkers in the Himalayas.",
    recipeUrl: "https://www.nationaldishes.org/nepal/dal-bhat/",
    sources: [
      "https://www.nationaldishes.org/nepal/dal-bhat/",
      "https://en.wikipedia.org/wiki/Dal_bhat"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "np-momo",
    title: "Momo",
    cuisine: "Nepali",
    countryIso: "NP",
    summary:
      "Steamed dumplings filled with buffalo, chicken, or vegetables, served with spicy tomato chutney.",
    history:
      "Tibetan influence, now Nepal's favorite snack and street food nationwide.",
    recipeUrl: "https://www.nationaldishes.org/nepal/momo/",
    sources: [
      "https://www.nationaldishes.org/nepal/momo/",
      "https://en.wikipedia.org/wiki/Momo_(food)"
    ],
    signals: ["snack"]
  },
  {
    id: "np-gundruk",
    title: "Gundruk",
    cuisine: "Nepali",
    countryIso: "NP",
    summary:
      "Fermented leafy greens soup, tangy and nutritious, mountain preservation technique.",
    history:
      "Ancient Himalayan fermentation, provides vitamins during winter when fresh greens scarce.",
    recipeUrl: "https://www.nationaldishes.org/nepal/gundruk/",
    sources: [
      "https://www.nationaldishes.org/nepal/gundruk/",
      "https://en.wikipedia.org/wiki/Gundruk"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "np-sel-roti",
    title: "Sel Roti",
    cuisine: "Nepali",
    countryIso: "NP",
    summary:
      "Sweet rice flour doughnut, deep-fried crispy, eaten during festivals like Tihar.",
    history:
      "Traditional festive bread, ring shape has cultural and religious significance.",
    recipeUrl: "https://www.nationaldishes.org/nepal/sel-roti/",
    sources: [
      "https://www.nationaldishes.org/nepal/sel-roti/",
      "https://en.wikipedia.org/wiki/Sel_roti"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Mongolia (4 dishes)
  {
    id: "mn-buuz",
    title: "Buuz",
    cuisine: "Mongolian",
    countryIso: "MN",
    summary:
      "Steamed dumplings filled with mutton or beef, onions, and spices, eaten during Lunar New Year.",
    history:
      "Mongolian version of Chinese baozi, essential for Tsagaan Sar celebrations.",
    recipeUrl: "https://www.nationaldishes.org/mongolia/buuz/",
    sources: [
      "https://www.nationaldishes.org/mongolia/buuz/",
      "https://en.wikipedia.org/wiki/Buuz"
    ],
    signals: ["main"]
  },
  {
    id: "mn-khuushuur",
    title: "Khuushuur",
    cuisine: "Mongolian",
    countryIso: "MN",
    summary:
      "Fried meat pastry, flattened dumpling filled with mutton and onions, crispy outside.",
    history:
      "Nomadic food for Naadam Festival, deep-fried version of buuz.",
    recipeUrl: "https://www.nationaldishes.org/mongolia/khuushuur/",
    sources: [
      "https://www.nationaldishes.org/mongolia/khuushuur/",
      "https://en.wikipedia.org/wiki/Khuushuur"
    ],
    signals: ["main"]
  },
  {
    id: "mn-tsuivan",
    title: "Tsuivan",
    cuisine: "Mongolian",
    countryIso: "MN",
    summary:
      "Hand-pulled noodles stir-fried with mutton and vegetables, hearty one-pot meal.",
    history:
      "Nomadic dish cooked in single pot over fire, minimal ingredients for maximum energy.",
    recipeUrl: "https://www.nationaldishes.org/mongolia/tsuivan/",
    sources: [
      "https://www.nationaldishes.org/mongolia/tsuivan/",
      "https://en.wikipedia.org/wiki/Tsuivan"
    ],
    signals: ["main"]
  },
  {
    id: "mn-airag",
    title: "Airag (Fermented Mare's Milk)",
    cuisine: "Mongolian",
    countryIso: "MN",
    summary:
      "Slightly alcoholic fermented horse milk, traditional nomadic summer drink.",
    history:
      "Ancient Mongolian beverage, symbol of hospitality and nomadic culture for millennia.",
    recipeUrl: "https://www.nationaldishes.org/mongolia/airag/",
    sources: [
      "https://www.nationaldishes.org/mongolia/airag/",
      "https://en.wikipedia.org/wiki/Kumis"
    ],
    signals: ["drink"]
  },
  // Kazakhstan (4 dishes)
  {
    id: "kz-beshbarmak",
    title: "Beshbarmak",
    cuisine: "Kazakh",
    countryIso: "KZ",
    summary:
      "Boiled horse or lamb meat over flat noodles with onion sauce, Kazakhstan's national dish.",
    history:
      "Meaning five fingers, traditionally eaten with hands, centerpiece of celebrations.",
    recipeUrl: "https://www.nationaldishes.org/kazakhstan/beshbarmak/",
    sources: [
      "https://www.nationaldishes.org/kazakhstan/beshbarmak/",
      "https://en.wikipedia.org/wiki/Beshbarmak"
    ],
    signals: ["main"]
  },
  {
    id: "kz-baursak",
    title: "Baursak",
    cuisine: "Kazakh",
    countryIso: "KZ",
    summary:
      "Fried dough balls, crispy outside and fluffy inside, served with tea or honey.",
    history:
      "Nomadic bread fried in oil, essential hospitality food for guests.",
    recipeUrl: "https://www.nationaldishes.org/kazakhstan/baursak/",
    sources: [
      "https://www.nationaldishes.org/kazakhstan/baursak/",
      "https://en.wikipedia.org/wiki/Baursak"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "kz-kazy",
    title: "Kazy",
    cuisine: "Kazakh",
    countryIso: "KZ",
    summary:
      "Horse meat sausage with ribs, air-dried and boiled, delicacy for special occasions.",
    history:
      "Nomadic preservation method, considered one of Kazakhstan's finest foods.",
    recipeUrl: "https://www.nationaldishes.org/kazakhstan/kazy/",
    sources: [
      "https://www.nationaldishes.org/kazakhstan/kazy/",
      "https://en.wikipedia.org/wiki/Kazy"
    ],
    signals: ["main"]
  },
  {
    id: "kz-kumis",
    title: "Kumis",
    cuisine: "Kazakh",
    countryIso: "KZ",
    summary:
      "Fermented mare's milk with slightly sour taste and low alcohol content.",
    history:
      "Ancient Turkic drink, health beverage prized by steppe nomads for centuries.",
    recipeUrl: "https://www.nationaldishes.org/kazakhstan/kumis/",
    sources: [
      "https://www.nationaldishes.org/kazakhstan/kumis/",
      "https://en.wikipedia.org/wiki/Kumis"
    ],
    signals: ["drink"]
  },
  // Uzbekistan (4 dishes)
  {
    id: "uz-plov",
    title: "Plov (Osh)",
    cuisine: "Uzbek",
    countryIso: "UZ",
    summary:
      "Rice pilaf with lamb, carrots, onions, and spices cooked in large kazan pot.",
    history:
      "Uzbekistan's national dish, ancient Silk Road recipe central to celebrations.",
    recipeUrl: "https://www.nationaldishes.org/uzbekistan/plov/",
    sources: [
      "https://www.nationaldishes.org/uzbekistan/plov/",
      "https://en.wikipedia.org/wiki/Pilaf"
    ],
    signals: ["main"]
  },
  {
    id: "uz-samsa",
    title: "Samsa",
    cuisine: "Uzbek",
    countryIso: "UZ",
    summary:
      "Baked pastry filled with meat and onions, golden and flaky from tandoor oven.",
    history:
      "Silk Road snack baked in clay ovens, triangular shape traditional.",
    recipeUrl: "https://www.nationaldishes.org/uzbekistan/samsa/",
    sources: [
      "https://www.nationaldishes.org/uzbekistan/samsa/",
      "https://en.wikipedia.org/wiki/Samosa"
    ],
    signals: ["snack"]
  },
  {
    id: "uz-lagman",
    title: "Lagman",
    cuisine: "Uzbek",
    countryIso: "UZ",
    summary:
      "Hand-pulled noodles with lamb and vegetable stir-fry in spiced broth or sauce.",
    history:
      "Uyghur noodle dish popular across Central Asia, each region has variations.",
    recipeUrl: "https://www.nationaldishes.org/uzbekistan/lagman/",
    sources: [
      "https://www.nationaldishes.org/uzbekistan/lagman/",
      "https://en.wikipedia.org/wiki/Laghman"
    ],
    signals: ["main"]
  },
  {
    id: "uz-manti",
    title: "Manti",
    cuisine: "Uzbek",
    countryIso: "UZ",
    summary:
      "Steamed dumplings filled with spiced lamb and pumpkin, topped with yogurt and butter.",
    history:
      "Turkish origin, adapted throughout Central Asia with regional fillings.",
    recipeUrl: "https://www.nationaldishes.org/uzbekistan/manti/",
    sources: [
      "https://www.nationaldishes.org/uzbekistan/manti/",
      "https://en.wikipedia.org/wiki/Manti_(food)"
    ],
    signals: ["main"]
  },
  // Turkmenistan (4 dishes)
  {
    id: "tm-plov",
    title: "Plov (Turkmen)",
    cuisine: "Turkmen",
    countryIso: "TM",
    summary:
      "Rice pilaf with lamb, carrots, and dried fruits like raisins and apricots.",
    history:
      "National dish with sweet-savory profile, wedding and celebration centerpiece.",
    recipeUrl: "https://www.nationaldishes.org/turkmenistan/plov/",
    sources: [
      "https://www.nationaldishes.org/turkmenistan/plov/",
      "https://en.wikipedia.org/wiki/Pilaf"
    ],
    signals: ["main"]
  },
  {
    id: "tm-shurpa",
    title: "Shurpa",
    cuisine: "Turkmen",
    countryIso: "TM",
    summary:
      "Hearty lamb soup with potatoes, carrots, onions, and tomatoes in rich broth.",
    history:
      "Traditional nomadic soup, warming meal for cold desert nights.",
    recipeUrl: "https://www.nationaldishes.org/turkmenistan/shurpa/",
    sources: [
      "https://www.nationaldishes.org/turkmenistan/shurpa/",
      "https://en.wikipedia.org/wiki/Shurpa"
    ],
    signals: ["main"]
  },
  {
    id: "tm-gutap",
    title: "Gutap",
    cuisine: "Turkmen",
    countryIso: "TM",
    summary:
      "Half-moon fried pastries filled with meat, spinach, or pumpkin, crispy and savory.",
    history:
      "Traditional flatbread pastry, different fillings for different seasons.",
    recipeUrl: "https://www.nationaldishes.org/turkmenistan/gutap/",
    sources: [
      "https://www.nationaldishes.org/turkmenistan/gutap/",
      "https://en.wikipedia.org/wiki/Gutap"
    ],
    signals: ["snack"]
  },
  {
    id: "tm-chal",
    title: "Chal",
    cuisine: "Turkmen",
    countryIso: "TM",
    summary:
      "Fermented camel milk drink, sour and slightly fizzy, traditional desert beverage.",
    history:
      "Nomadic drink from Karakum Desert, nutritious and refreshing in harsh climate.",
    recipeUrl: "https://www.nationaldishes.org/turkmenistan/chal/",
    sources: [
      "https://www.nationaldishes.org/turkmenistan/chal/",
      "https://en.wikipedia.org/wiki/Kumis"
    ],
    signals: ["drink"]
  },
  // Georgia (4 dishes)
  {
    id: "ge-khachapuri",
    title: "Khachapuri",
    cuisine: "Georgian",
    countryIso: "GE",
    summary:
      "Cheese-filled bread boat topped with egg and butter, Georgia's national dish.",
    history:
      "Ancient recipe from Adjara region, each region has unique khachapuri style.",
    recipeUrl: "https://www.nationaldishes.org/georgia/khachapuri/",
    sources: [
      "https://www.nationaldishes.org/georgia/khachapuri/",
      "https://en.wikipedia.org/wiki/Khachapuri"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ge-khinkali",
    title: "Khinkali",
    cuisine: "Georgian",
    countryIso: "GE",
    summary:
      "Large soup dumplings filled with spiced meat and broth, twisted top knob not eaten.",
    history:
      "Mountain tradition from Mtskheta region, eating technique is cultural ritual.",
    recipeUrl: "https://www.nationaldishes.org/georgia/khinkali/",
    sources: [
      "https://www.nationaldishes.org/georgia/khinkali/",
      "https://en.wikipedia.org/wiki/Khinkali"
    ],
    signals: ["main"]
  },
  {
    id: "ge-churchkhela",
    title: "Churchkhela",
    cuisine: "Georgian",
    countryIso: "GE",
    summary:
      "Walnut strings dipped in grape must, forming candle-shaped candy, Georgian Snickers.",
    history:
      "Ancient warrior food from Kakheti, energy snack for soldiers on campaigns.",
    recipeUrl: "https://www.nationaldishes.org/georgia/churchkhela/",
    sources: [
      "https://www.nationaldishes.org/georgia/churchkhela/",
      "https://en.wikipedia.org/wiki/Churchkhela"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "ge-chakapuli",
    title: "Chakapuli",
    cuisine: "Georgian",
    countryIso: "GE",
    summary:
      "Spring lamb stew with tarragon, plums, white wine, and herbs, tangy and aromatic.",
    history:
      "Easter specialty showcasing fresh spring herbs, sour flavor profile unique to Georgia.",
    recipeUrl: "https://www.nationaldishes.org/georgia/chakapuli/",
    sources: [
      "https://www.nationaldishes.org/georgia/chakapuli/",
      "https://en.wikipedia.org/wiki/Chakapuli"
    ],
    signals: ["main"]
  },
  // United Arab Emirates (4 dishes)
  {
    id: "ae-machboos",
    title: "Machboos",
    cuisine: "Emirati",
    countryIso: "AE",
    summary:
      "Spiced rice with chicken or lamb, dried limes, saffron, and aromatic spices, UAE's national dish.",
    history:
      "Traditional Gulf rice dish influenced by Indian biryani and Persian pilaf, served at celebrations.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kabsa",
    sources: [
      "https://en.wikipedia.org/wiki/Kabsa",
      "https://www.visitdubai.com/en/articles/emirati-food"
    ],
    signals: ["main"]
  },
  {
    id: "ae-shawarma",
    title: "Shawarma",
    cuisine: "Emirati",
    countryIso: "AE",
    summary:
      "Marinated meat roasted on vertical spit, shaved thin and wrapped in flatbread with tahini and vegetables.",
    history:
      "Ottoman Turkish origin, now ubiquitous Middle Eastern street food across the UAE.",
    recipeUrl: "https://en.wikipedia.org/wiki/Shawarma",
    sources: [
      "https://en.wikipedia.org/wiki/Shawarma",
      "https://www.visitdubai.com/en/articles/emirati-food"
    ],
    signals: ["main"]
  },
  {
    id: "ae-luqaimat",
    title: "Luqaimat",
    cuisine: "Emirati",
    countryIso: "AE",
    summary:
      "Sweet dumplings drizzled with date syrup or honey, crispy outside and soft inside.",
    history:
      "Traditional Ramadan dessert, golden dough balls enjoyed across the Gulf states.",
    recipeUrl: "https://en.wikipedia.org/wiki/Luqaimat",
    sources: [
      "https://en.wikipedia.org/wiki/Luqaimat",
      "https://www.visitdubai.com/en/articles/emirati-food"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "ae-harees",
    title: "Harees",
    cuisine: "Emirati",
    countryIso: "AE",
    summary:
      "Wheat and meat porridge slow-cooked until creamy, flavored with ghee and cinnamon.",
    history:
      "Ancient Arabian dish dating back to pre-Islamic times, essential during Ramadan and weddings.",
    recipeUrl: "https://en.wikipedia.org/wiki/Harees",
    sources: [
      "https://en.wikipedia.org/wiki/Harees",
      "https://www.visitdubai.com/en/articles/emirati-food"
    ],
    signals: ["main"]
  },
  // Saudi Arabia (4 dishes)
  {
    id: "sa-kabsa",
    title: "Kabsa",
    cuisine: "Saudi Arabian",
    countryIso: "SA",
    summary:
      "Fragrant rice with meat, vegetables, and spice mixture including cardamom, saffron, and cinnamon.",
    history:
      "National dish of Saudi Arabia, Bedouin origin, prepared for honored guests and celebrations.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kabsa",
    sources: [
      "https://en.wikipedia.org/wiki/Kabsa",
      "https://www.saudiarabiatourism.com/en/food-drink"
    ],
    signals: ["main"]
  },
  {
    id: "sa-mutabbaq",
    title: "Mutabbaq",
    cuisine: "Saudi Arabian",
    countryIso: "SA",
    summary:
      "Stuffed savory pancake with minced meat, eggs, and vegetables, folded and pan-fried crispy.",
    history:
      "Yemeni origin, popular street food in Saudi Arabia during Ramadan, name means folded.",
    recipeUrl: "https://en.wikipedia.org/wiki/Murtabak",
    sources: [
      "https://en.wikipedia.org/wiki/Murtabak",
      "https://www.saudiarabiatourism.com/en/food-drink"
    ],
    signals: ["snack"]
  },
  {
    id: "sa-jareesh",
    title: "Jareesh",
    cuisine: "Saudi Arabian",
    countryIso: "SA",
    summary:
      "Cracked wheat cooked with meat, yogurt, and spices into thick porridge-like consistency.",
    history:
      "Ancient Arabian comfort food, traditional Najd region dish prepared during special occasions.",
    recipeUrl: "https://en.wikipedia.org/wiki/Jareesh",
    sources: [
      "https://en.wikipedia.org/wiki/Jareesh",
      "https://www.saudiarabiatourism.com/en/food-drink"
    ],
    signals: ["main"]
  },
  {
    id: "sa-arabic-coffee",
    title: "Arabic Coffee (Qahwa)",
    cuisine: "Saudi Arabian",
    countryIso: "SA",
    summary:
      "Lightly roasted coffee spiced with cardamom, served in small cups as symbol of hospitality.",
    history:
      "Bedouin tradition central to Saudi culture, preparation and serving follows strict customs.",
    recipeUrl: "https://en.wikipedia.org/wiki/Arabic_coffee",
    sources: [
      "https://en.wikipedia.org/wiki/Arabic_coffee",
      "https://www.saudiarabiatourism.com/en/food-drink"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Israel (4 dishes)
  {
    id: "il-hummus",
    title: "Hummus",
    cuisine: "Israeli",
    countryIso: "IL",
    summary:
      "Chickpea purée blended with tahini, lemon juice, and garlic, drizzled with olive oil.",
    history:
      "Ancient Levantine dish, fierce debates over origins, Israeli breakfast and mezze staple.",
    recipeUrl: "https://en.wikipedia.org/wiki/Hummus",
    sources: [
      "https://en.wikipedia.org/wiki/Hummus",
      "https://www.goisrael.com/eat-drink/israeli-food"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "il-falafel",
    title: "Falafel",
    cuisine: "Israeli",
    countryIso: "IL",
    summary:
      "Deep-fried chickpea balls spiced with herbs, served in pita with tahini and salad.",
    history:
      "Possibly Egyptian origin, adopted as Israeli national food, ubiquitous street food since 1950s.",
    recipeUrl: "https://en.wikipedia.org/wiki/Falafel",
    sources: [
      "https://en.wikipedia.org/wiki/Falafel",
      "https://www.goisrael.com/eat-drink/israeli-food"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "il-shakshuka",
    title: "Shakshuka",
    cuisine: "Israeli",
    countryIso: "IL",
    summary:
      "Poached eggs in spiced tomato sauce with peppers, onions, and cumin, eaten with bread.",
    history:
      "North African Jewish origin, brought by immigrants, now iconic Israeli breakfast dish.",
    recipeUrl: "https://en.wikipedia.org/wiki/Shakshouka",
    sources: [
      "https://en.wikipedia.org/wiki/Shakshouka",
      "https://www.goisrael.com/eat-drink/israeli-food"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "il-sabich",
    title: "Sabich",
    cuisine: "Israeli",
    countryIso: "IL",
    summary:
      "Pita sandwich with fried eggplant, hard-boiled eggs, hummus, tahini, and Israeli salad.",
    history:
      "Iraqi Jewish Sabbath morning meal, transformed into popular Israeli street food.",
    recipeUrl: "https://en.wikipedia.org/wiki/Sabich",
    sources: [
      "https://en.wikipedia.org/wiki/Sabich",
      "https://www.goisrael.com/eat-drink/israeli-food"
    ],
    signals: ["main", "vegetarian"]
  },
  // Turkey (4 dishes)
  {
    id: "tr-kebab",
    title: "Kebab",
    cuisine: "Turkish",
    countryIso: "TR",
    summary:
      "Grilled or skewered meat seasoned with spices, served with rice, bread, and grilled vegetables.",
    history:
      "Ancient Turkish cooking method, hundreds of regional varieties, cultural icon worldwide.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kebab",
    sources: [
      "https://en.wikipedia.org/wiki/Kebab",
      "https://www.goturkiye.com/turkish-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "tr-baklava",
    title: "Baklava",
    cuisine: "Turkish",
    countryIso: "TR",
    summary:
      "Layered filo pastry with chopped nuts and honey syrup, sweet and flaky Ottoman dessert.",
    history:
      "Ottoman palace kitchens refined this ancient sweet, Gaziantep region particularly famous.",
    recipeUrl: "https://en.wikipedia.org/wiki/Baklava",
    sources: [
      "https://en.wikipedia.org/wiki/Baklava",
      "https://www.goturkiye.com/turkish-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "tr-meze",
    title: "Meze",
    cuisine: "Turkish",
    countryIso: "TR",
    summary:
      "Assortment of small dishes including stuffed grape leaves, eggplant salad, and white cheese.",
    history:
      "Ottoman tradition of sharing appetizers, social dining experience with raki or wine.",
    recipeUrl: "https://en.wikipedia.org/wiki/Meze",
    sources: [
      "https://en.wikipedia.org/wiki/Meze",
      "https://www.goturkiye.com/turkish-cuisine"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "tr-turkish-coffee",
    title: "Turkish Coffee",
    cuisine: "Turkish",
    countryIso: "TR",
    summary:
      "Finely ground coffee brewed in cezve pot, served unfiltered with thick foam and grounds.",
    history:
      "UNESCO Intangible Cultural Heritage, coffee fortune-telling tradition, brought from Yemen in 1500s.",
    recipeUrl: "https://en.wikipedia.org/wiki/Turkish_coffee",
    sources: [
      "https://en.wikipedia.org/wiki/Turkish_coffee",
      "https://www.goturkiye.com/turkish-cuisine"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Iran (4 dishes)
  {
    id: "ir-chelo-kebab",
    title: "Chelo Kebab",
    cuisine: "Iranian",
    countryIso: "IR",
    summary:
      "Saffron rice with grilled meat skewers, tomato, and butter, Iran's national dish.",
    history:
      "Persian tradition dating centuries, combining perfect rice tahdig crust with juicy kebabs.",
    recipeUrl: "https://en.wikipedia.org/wiki/Chelo_kabab",
    sources: [
      "https://en.wikipedia.org/wiki/Chelo_kabab",
      "https://www.iranchamber.com/culture/articles/iranian_cuisine.php"
    ],
    signals: ["main"]
  },
  {
    id: "ir-ghormeh-sabzi",
    title: "Ghormeh Sabzi",
    cuisine: "Iranian",
    countryIso: "IR",
    summary:
      "Herb stew with kidney beans, dried limes, and lamb, aromatic with fenugreek and parsley.",
    history:
      "Ancient Persian stew, considered Iran's national dish by many, complex layered flavors.",
    recipeUrl: "https://en.wikipedia.org/wiki/Ghormeh_sabzi",
    sources: [
      "https://en.wikipedia.org/wiki/Ghormeh_sabzi",
      "https://www.iranchamber.com/culture/articles/iranian_cuisine.php"
    ],
    signals: ["main"]
  },
  {
    id: "ir-tahdig",
    title: "Tahdig",
    cuisine: "Iranian",
    countryIso: "IR",
    summary:
      "Crispy rice crust from bottom of pot, golden and crunchy, most prized part of Persian rice.",
    history:
      "Art of Persian rice cooking, achieving perfect tahdig shows culinary mastery.",
    recipeUrl: "https://en.wikipedia.org/wiki/Tahdig",
    sources: [
      "https://en.wikipedia.org/wiki/Tahdig",
      "https://www.iranchamber.com/culture/articles/iranian_cuisine.php"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "ir-fesenjan",
    title: "Fesenjan",
    cuisine: "Iranian",
    countryIso: "IR",
    summary:
      "Pomegranate walnut stew with chicken or duck, sweet-sour sauce from northern Iran.",
    history:
      "Ancient recipe from Gilan province, symbolizes Persian cuisine's sophisticated flavors.",
    recipeUrl: "https://en.wikipedia.org/wiki/Fesenjan",
    sources: [
      "https://en.wikipedia.org/wiki/Fesenjan",
      "https://www.iranchamber.com/culture/articles/iranian_cuisine.php"
    ],
    signals: ["main"]
  },
  // Iraq (4 dishes)
  {
    id: "iq-masgouf",
    title: "Masgouf",
    cuisine: "Iraqi",
    countryIso: "IQ",
    summary:
      "Grilled carp marinated with olive oil, salt, tamarind, and turmeric, Iraq's national dish.",
    history:
      "Ancient Mesopotamian cooking method, fish split open and grilled over wood fire by Tigris River.",
    recipeUrl: "https://en.wikipedia.org/wiki/Masgouf",
    sources: [
      "https://en.wikipedia.org/wiki/Masgouf",
      "https://www.tasteatlas.com/iraqi-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "iq-dolma",
    title: "Dolma",
    cuisine: "Iraqi",
    countryIso: "IQ",
    summary:
      "Vegetables and grape leaves stuffed with rice and meat, cooked in tomato sauce.",
    history:
      "Iraqi version particularly uses chard leaves and onions, popular across Middle East.",
    recipeUrl: "https://en.wikipedia.org/wiki/Dolma",
    sources: [
      "https://en.wikipedia.org/wiki/Dolma",
      "https://www.tasteatlas.com/iraqi-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "iq-tashreeb",
    title: "Tashreeb",
    cuisine: "Iraqi",
    countryIso: "IQ",
    summary:
      "Bread soaked in lamb or chicken stew with chickpeas and tomatoes, comfort food.",
    history:
      "Traditional Iraqi dish, layers of flatbread absorb rich meat broth, eaten communally.",
    recipeUrl: "https://www.tasteatlas.com/tashreeb",
    sources: [
      "https://www.tasteatlas.com/tashreeb",
      "https://www.tasteatlas.com/iraqi-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "iq-kleicha",
    title: "Kleicha",
    cuisine: "Iraqi",
    countryIso: "IQ",
    summary:
      "Date-filled cookies spiced with cardamom, traditional for holidays and celebrations.",
    history:
      "Ancient recipe dating to Sumerian times, Iraq's national cookie, shape-pressing is art form.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kleicha",
    sources: [
      "https://en.wikipedia.org/wiki/Kleicha",
      "https://www.tasteatlas.com/iraqi-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Jordan (4 dishes)
  {
    id: "jo-mansaf",
    title: "Mansaf",
    cuisine: "Jordanian",
    countryIso: "JO",
    summary:
      "Lamb cooked in fermented yogurt sauce, served over rice with almonds and pine nuts.",
    history:
      "Jordan's national dish, Bedouin origin, served on special occasions and to honor guests.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mansaf",
    sources: [
      "https://en.wikipedia.org/wiki/Mansaf",
      "https://www.visitjordan.com/article/jordanian-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "jo-maqluba",
    title: "Maqluba",
    cuisine: "Jordanian",
    countryIso: "JO",
    summary:
      "Upside-down rice dish with meat and vegetables, flipped onto serving platter.",
    history:
      "Name means upside-down in Arabic, traditional one-pot Palestinian and Jordanian dish.",
    recipeUrl: "https://en.wikipedia.org/wiki/Maqluba",
    sources: [
      "https://en.wikipedia.org/wiki/Maqluba",
      "https://www.visitjordan.com/article/jordanian-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "jo-knafeh",
    title: "Knafeh",
    cuisine: "Jordanian",
    countryIso: "JO",
    summary:
      "Cheese pastry soaked in sugar syrup, made with shredded filo and orange blossom water.",
    history:
      "Palestinian sweet popular across Levant, Nablus version most famous, served hot.",
    recipeUrl: "https://en.wikipedia.org/wiki/Knafeh",
    sources: [
      "https://en.wikipedia.org/wiki/Knafeh",
      "https://www.visitjordan.com/article/jordanian-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "jo-zarb",
    title: "Zarb",
    cuisine: "Jordanian",
    countryIso: "JO",
    summary:
      "Meat and vegetables cooked underground in covered pit, Bedouin barbecue style.",
    history:
      "Ancient Bedouin cooking method from Petra region, smoky flavors from desert herbs.",
    recipeUrl: "https://www.visitjordan.com/article/jordanian-cuisine",
    sources: [
      "https://www.visitjordan.com/article/jordanian-cuisine",
      "https://www.tasteatlas.com/zarb"
    ],
    signals: ["main"]
  },
  // Lebanon (4 dishes)
  {
    id: "lb-tabbouleh",
    title: "Tabbouleh",
    cuisine: "Lebanese",
    countryIso: "LB",
    summary:
      "Parsley salad with bulgur, tomatoes, mint, olive oil, and lemon juice, fresh and vibrant.",
    history:
      "Ancient Levantine dish from Mount Lebanon, more herbs than grain distinguishes Lebanese version.",
    recipeUrl: "https://en.wikipedia.org/wiki/Tabbouleh",
    sources: [
      "https://en.wikipedia.org/wiki/Tabbouleh",
      "https://www.destinationlebanon.gov.lb/en/food-drink"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "lb-kibbeh",
    title: "Kibbeh",
    cuisine: "Lebanese",
    countryIso: "LB",
    summary:
      "Bulgur and minced meat croquettes, spiced with onion and pine nuts, Lebanon's national dish.",
    history:
      "Ancient Levantine recipe with dozens of variations, raw kibbeh considered delicacy.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kibbeh",
    sources: [
      "https://en.wikipedia.org/wiki/Kibbeh",
      "https://www.destinationlebanon.gov.lb/en/food-drink"
    ],
    signals: ["main"]
  },
  {
    id: "lb-fattoush",
    title: "Fattoush",
    cuisine: "Lebanese",
    countryIso: "LB",
    summary:
      "Levantine bread salad with mixed greens, vegetables, and crispy pita chips in sumac dressing.",
    history:
      "Peasant dish using stale bread, now beloved mezze across Lebanon and Syria.",
    recipeUrl: "https://en.wikipedia.org/wiki/Fattoush",
    sources: [
      "https://en.wikipedia.org/wiki/Fattoush",
      "https://www.destinationlebanon.gov.lb/en/food-drink"
    ],
    signals: ["appetizer", "vegetarian"]
  },
  {
    id: "lb-manakish",
    title: "Manakish",
    cuisine: "Lebanese",
    countryIso: "LB",
    summary:
      "Flatbread topped with za'atar, cheese, or ground meat, Lebanese breakfast staple.",
    history:
      "Ancient Levantine bread, baked in communal ovens, eaten fresh with vegetables and labneh.",
    recipeUrl: "https://en.wikipedia.org/wiki/Manakish",
    sources: [
      "https://en.wikipedia.org/wiki/Manakish",
      "https://www.destinationlebanon.gov.lb/en/food-drink"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Syria (4 dishes)
  {
    id: "sy-kibbeh-bil-sanieh",
    title: "Kibbeh bil Sanieh",
    cuisine: "Syrian",
    countryIso: "SY",
    summary:
      "Baked bulgur and meat pie layered with spiced ground meat, pine nuts, and onions.",
    history:
      "Syrian national dish, ancient recipe from Damascus, every family has unique seasoning.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kibbeh",
    sources: [
      "https://en.wikipedia.org/wiki/Kibbeh",
      "https://www.tasteatlas.com/syrian-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "sy-fatteh",
    title: "Fatteh",
    cuisine: "Syrian",
    countryIso: "SY",
    summary:
      "Layered dish with toasted bread, chickpeas, yogurt, and pine nuts, Syrian comfort food.",
    history:
      "Damascus specialty, name means crushed, variations for breakfast or main meals.",
    recipeUrl: "https://en.wikipedia.org/wiki/Fattah",
    sources: [
      "https://en.wikipedia.org/wiki/Fattah",
      "https://www.tasteatlas.com/syrian-cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "sy-muhammara",
    title: "Muhammara",
    cuisine: "Syrian",
    countryIso: "SY",
    summary:
      "Roasted red pepper and walnut dip with pomegranate molasses, sweet and smoky from Aleppo.",
    history:
      "Aleppo specialty, name means reddened in Arabic, traditional mezze with rich history.",
    recipeUrl: "https://en.wikipedia.org/wiki/Muhammara",
    sources: [
      "https://en.wikipedia.org/wiki/Muhammara",
      "https://www.tasteatlas.com/syrian-cuisine"
    ],
    signals: ["appetizer", "vegetarian", "spicy"]
  },
  {
    id: "sy-barazek",
    title: "Barazek",
    cuisine: "Syrian",
    countryIso: "SY",
    summary:
      "Sesame cookies topped with pistachios, buttery and crisp, Syrian sweet treat.",
    history:
      "Damascus bakery tradition, elegant cookies served with Arabic coffee for guests.",
    recipeUrl: "https://www.tasteatlas.com/barazek",
    sources: [
      "https://www.tasteatlas.com/barazek",
      "https://www.tasteatlas.com/syrian-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Yemen (4 dishes)
  {
    id: "ye-saltah",
    title: "Saltah",
    cuisine: "Yemeni",
    countryIso: "YE",
    summary:
      "Meat stew with fenugreek froth, vegetables, and spices, Yemen's national dish.",
    history:
      "Traditional lunch dish served bubbling hot in stone pot, hulba froth signature element.",
    recipeUrl: "https://en.wikipedia.org/wiki/Saltah_(dish)",
    sources: [
      "https://en.wikipedia.org/wiki/Saltah_(dish)",
      "https://www.tasteatlas.com/yemeni-cuisine"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "ye-mandi",
    title: "Mandi",
    cuisine: "Yemeni",
    countryIso: "YE",
    summary:
      "Rice and meat cooked in underground clay oven, smoky and tender, Hadhrami specialty.",
    history:
      "Ancient Yemeni cooking technique, meat and rice absorb smoke flavors from burning wood.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mandi_(food)",
    sources: [
      "https://en.wikipedia.org/wiki/Mandi_(food)",
      "https://www.tasteatlas.com/yemeni-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "ye-fahsa",
    title: "Fahsa",
    cuisine: "Yemeni",
    countryIso: "YE",
    summary:
      "Lamb stew with fenugreek and spices, similar to saltah but uses lamb shoulder.",
    history:
      "San'a specialty, served in traditional stone bowl, eaten with Yemeni bread.",
    recipeUrl: "https://www.tasteatlas.com/fahsa",
    sources: [
      "https://www.tasteatlas.com/fahsa",
      "https://www.tasteatlas.com/yemeni-cuisine"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "ye-bint-al-sahn",
    title: "Bint al Sahn",
    cuisine: "Yemeni",
    countryIso: "YE",
    summary:
      "Layered honey cake with butter and black seeds, sweet pastry for celebrations.",
    history:
      "Traditional Yemeni dessert meaning daughter of the plate, served at weddings and Eid.",
    recipeUrl: "https://en.wikipedia.org/wiki/Bint_al_sahn",
    sources: [
      "https://en.wikipedia.org/wiki/Bint_al_sahn",
      "https://www.tasteatlas.com/yemeni-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Oman (4 dishes)
  {
    id: "om-shuwa",
    title: "Shuwa",
    cuisine: "Omani",
    countryIso: "OM",
    summary:
      "Slow-roasted lamb marinated in spices, wrapped in banana leaves and cooked underground for days.",
    history:
      "Oman's national dish for Eid celebrations, preparation is communal village ritual.",
    recipeUrl: "https://en.wikipedia.org/wiki/Shuwa",
    sources: [
      "https://en.wikipedia.org/wiki/Shuwa",
      "https://www.experienceoman.om/en/discover/omani-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "om-majboos",
    title: "Majboos",
    cuisine: "Omani",
    countryIso: "OM",
    summary:
      "Spiced rice with meat or fish, saffron, dried limes, and aromatic Gulf spices.",
    history:
      "Omani version of Gulf rice dish, influenced by Indian and Persian trading history.",
    recipeUrl: "https://www.tasteatlas.com/majboos",
    sources: [
      "https://www.tasteatlas.com/majboos",
      "https://www.experienceoman.om/en/discover/omani-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "om-halwa",
    title: "Omani Halwa",
    cuisine: "Omani",
    countryIso: "OM",
    summary:
      "Gelatinous sweet made with sugar, rosewater, saffron, and nuts, sticky and fragrant.",
    history:
      "Royal delicacy dating back centuries, offered with Omani coffee as hospitality gesture.",
    recipeUrl: "https://en.wikipedia.org/wiki/Halva",
    sources: [
      "https://en.wikipedia.org/wiki/Halva",
      "https://www.experienceoman.om/en/discover/omani-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  {
    id: "om-mashuai",
    title: "Mashuai",
    cuisine: "Omani",
    countryIso: "OM",
    summary:
      "Grilled kingfish with lemon rice, traditional coastal Omani dish with tangy flavors.",
    history:
      "Coastal specialty reflecting Oman's maritime heritage, simple preparation highlights fresh fish.",
    recipeUrl: "https://www.tasteatlas.com/mashuai",
    sources: [
      "https://www.tasteatlas.com/mashuai",
      "https://www.experienceoman.om/en/discover/omani-cuisine"
    ],
    signals: ["main"]
  },
  // Kuwait (4 dishes)
  {
    id: "kw-machboos",
    title: "Machboos (Kuwaiti)",
    cuisine: "Kuwaiti",
    countryIso: "KW",
    summary:
      "Spiced rice with chicken or lamb, Kuwait's national dish with Gulf spices and dried limes.",
    history:
      "Traditional Kuwaiti dish for gatherings, each family has secret spice blend recipe.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kabsa",
    sources: [
      "https://en.wikipedia.org/wiki/Kabsa",
      "https://www.tasteatlas.com/kuwaiti-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "kw-gabout",
    title: "Gabout",
    cuisine: "Kuwaiti",
    countryIso: "KW",
    summary:
      "Bread dough balls cooked with meat stew, Kuwaiti comfort food similar to dumplings.",
    history:
      "Traditional homestyle dish, dough absorbs rich meat gravy, winter favorite.",
    recipeUrl: "https://www.tasteatlas.com/gabout",
    sources: [
      "https://www.tasteatlas.com/gabout",
      "https://www.tasteatlas.com/kuwaiti-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "kw-mutabbaq-samak",
    title: "Mutabbaq Samak",
    cuisine: "Kuwaiti",
    countryIso: "KW",
    summary:
      "Spiced rice layered with fried fish, aromatic with Gulf spices and caramelized onions.",
    history:
      "Coastal Kuwaiti specialty reflecting pearl diving heritage, Friday family meal tradition.",
    recipeUrl: "https://www.tasteatlas.com/mutabbaq-samak",
    sources: [
      "https://www.tasteatlas.com/mutabbaq-samak",
      "https://www.tasteatlas.com/kuwaiti-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "kw-gers-ogaily",
    title: "Gers Ogaily",
    cuisine: "Kuwaiti",
    countryIso: "KW",
    summary:
      "Saffron cake flavored with cardamom and rosewater, golden tea-time sweet.",
    history:
      "Modern Kuwaiti dessert, popular during Ramadan and celebrations, often made at home.",
    recipeUrl: "https://www.tasteatlas.com/gers-ogaily",
    sources: [
      "https://www.tasteatlas.com/gers-ogaily",
      "https://www.tasteatlas.com/kuwaiti-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Afghanistan (4 dishes)
  {
    id: "af-kabuli-pulao",
    title: "Kabuli Pulao",
    cuisine: "Afghan",
    countryIso: "AF",
    summary:
      "Steamed rice with lamb, carrots, raisins, and almonds, Afghanistan's national dish.",
    history:
      "Named after Kabul, wedding centerpiece, sweet and savory rice represents Afghan hospitality.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kabuli_palaw",
    sources: [
      "https://en.wikipedia.org/wiki/Kabuli_palaw",
      "https://www.tasteatlas.com/afghan-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "af-mantu",
    title: "Mantu",
    cuisine: "Afghan",
    countryIso: "AF",
    summary:
      "Steamed dumplings filled with spiced meat and onions, topped with yogurt and lentils.",
    history:
      "Central Asian dumpling adapted in Afghanistan, labor-intensive dish for special occasions.",
    recipeUrl: "https://en.wikipedia.org/wiki/Manti_(food)",
    sources: [
      "https://en.wikipedia.org/wiki/Manti_(food)",
      "https://www.tasteatlas.com/afghan-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "af-ashak",
    title: "Ashak",
    cuisine: "Afghan",
    countryIso: "AF",
    summary:
      "Leek-filled dumplings with meat sauce and yogurt, Afghan comfort food specialty.",
    history:
      "Traditional Afghan dish particularly popular in Kabul, vegetarian filling distinguishes it.",
    recipeUrl: "https://www.tasteatlas.com/ashak",
    sources: [
      "https://www.tasteatlas.com/ashak",
      "https://www.tasteatlas.com/afghan-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "af-bolani",
    title: "Bolani",
    cuisine: "Afghan",
    countryIso: "AF",
    summary:
      "Stuffed flatbread with potatoes, lentils, or pumpkin, pan-fried crispy, Afghan street food.",
    history:
      "Traditional Afghan flatbread snack, eaten with yogurt or chutney, popular during Ramadan.",
    recipeUrl: "https://en.wikipedia.org/wiki/Bolani",
    sources: [
      "https://en.wikipedia.org/wiki/Bolani",
      "https://www.tasteatlas.com/afghan-cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  // Tajikistan (4 dishes)
  {
    id: "tj-oshi-palav",
    title: "Oshi Palav",
    cuisine: "Tajik",
    countryIso: "TJ",
    summary:
      "Tajik pilaf with meat, carrots, onions, and spices, national dish similar to plov.",
    history:
      "Tajikistan's most important dish, Persian influence, centerpiece of celebrations and weddings.",
    recipeUrl: "https://en.wikipedia.org/wiki/Pilaf",
    sources: [
      "https://en.wikipedia.org/wiki/Pilaf",
      "https://www.tasteatlas.com/tajik-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "tj-qurutob",
    title: "Qurutob",
    cuisine: "Tajik",
    countryIso: "TJ",
    summary:
      "Bread pieces soaked in qurut sauce with vegetables and herbs, Tajik national dish.",
    history:
      "Traditional Tajik dish using dried yogurt balls, represents nomadic preservation methods.",
    recipeUrl: "https://en.wikipedia.org/wiki/Qurutob",
    sources: [
      "https://en.wikipedia.org/wiki/Qurutob",
      "https://www.tasteatlas.com/tajik-cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "tj-sambusa",
    title: "Sambusa",
    cuisine: "Tajik",
    countryIso: "TJ",
    summary:
      "Baked pastries filled with meat, pumpkin, or potatoes, triangular Tajik snack.",
    history:
      "Silk Road legacy, Tajik version baked in tandoor ovens, popular street food.",
    recipeUrl: "https://en.wikipedia.org/wiki/Samosa",
    sources: [
      "https://en.wikipedia.org/wiki/Samosa",
      "https://www.tasteatlas.com/tajik-cuisine"
    ],
    signals: ["snack"]
  },
  {
    id: "tj-shir-choy",
    title: "Shir Choy",
    cuisine: "Tajik",
    countryIso: "TJ",
    summary:
      "Milk tea with salt and butter, traditional Pamiri tea from mountain regions.",
    history:
      "Mountain hospitality drink, provides warmth and calories in harsh Pamir climate.",
    recipeUrl: "https://www.tasteatlas.com/shir-choy",
    sources: [
      "https://www.tasteatlas.com/shir-choy",
      "https://www.tasteatlas.com/tajik-cuisine"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Kyrgyzstan (4 dishes)
  {
    id: "kg-beshbarmak",
    title: "Beshbarmak (Kyrgyz)",
    cuisine: "Kyrgyz",
    countryIso: "KG",
    summary:
      "Boiled meat with flat noodles and onion sauce, Kyrgyzstan's national dish.",
    history:
      "Nomadic tradition meaning five fingers, eaten with hands, centerpiece of celebrations.",
    recipeUrl: "https://en.wikipedia.org/wiki/Beshbarmak",
    sources: [
      "https://en.wikipedia.org/wiki/Beshbarmak",
      "https://www.tasteatlas.com/kyrgyz-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "kg-plov",
    title: "Plov (Kyrgyz)",
    cuisine: "Kyrgyz",
    countryIso: "KG",
    summary:
      "Rice pilaf with lamb, carrots, and onions, Kyrgyz version with local spice variations.",
    history:
      "Central Asian staple adapted by Kyrgyz nomads, cooked in large kazan for gatherings.",
    recipeUrl: "https://en.wikipedia.org/wiki/Pilaf",
    sources: [
      "https://en.wikipedia.org/wiki/Pilaf",
      "https://www.tasteatlas.com/kyrgyz-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "kg-laghman",
    title: "Laghman (Kyrgyz)",
    cuisine: "Kyrgyz",
    countryIso: "KG",
    summary:
      "Hand-pulled noodles with meat and vegetable stir-fry, Dungan influence in Kyrgyzstan.",
    history:
      "Brought by Dungan people from China, now beloved Kyrgyz dish with regional variations.",
    recipeUrl: "https://en.wikipedia.org/wiki/Laghman",
    sources: [
      "https://en.wikipedia.org/wiki/Laghman",
      "https://www.tasteatlas.com/kyrgyz-cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "kg-kymyz",
    title: "Kymyz",
    cuisine: "Kyrgyz",
    countryIso: "KG",
    summary:
      "Fermented mare's milk, slightly alcoholic and sour, traditional Kyrgyz summer drink.",
    history:
      "Ancient nomadic beverage, health drink central to Kyrgyz culture, offered to honored guests.",
    recipeUrl: "https://en.wikipedia.org/wiki/Kumis",
    sources: [
      "https://en.wikipedia.org/wiki/Kumis",
      "https://www.tasteatlas.com/kyrgyz-cuisine"
    ],
    signals: ["drink"]
  },
  // Maldives (4 dishes)
  {
    id: "mv-garudhiya",
    title: "Garudhiya",
    cuisine: "Maldivian",
    countryIso: "MV",
    summary:
      "Clear fish soup with tuna, curry leaves, and lime, served with rice and condiments.",
    history:
      "Maldives' national dish, reflects island fishing culture, eaten daily across the atolls.",
    recipeUrl: "https://en.wikipedia.org/wiki/Garudhiya",
    sources: [
      "https://en.wikipedia.org/wiki/Garudhiya",
      "https://www.visitmaldives.com/en/cuisine"
    ],
    signals: ["main"]
  },
  {
    id: "mv-mas-huni",
    title: "Mas Huni",
    cuisine: "Maldivian",
    countryIso: "MV",
    summary:
      "Shredded smoked tuna with coconut, onion, and chili, traditional Maldivian breakfast.",
    history:
      "Ancient breakfast dish, eaten with roshi flatbread, simple ingredients showcase island flavors.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mas_huni",
    sources: [
      "https://en.wikipedia.org/wiki/Mas_huni",
      "https://www.visitmaldives.com/en/cuisine"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "mv-bis-keemiya",
    title: "Bis Keemiya",
    cuisine: "Maldivian",
    countryIso: "MV",
    summary:
      "Fried pastry rolls filled with tuna, egg, and cabbage, Maldivian samosa-style snack.",
    history:
      "Influenced by South Asian samosas, adapted with local fish, popular street food snack.",
    recipeUrl: "https://www.visitmaldives.com/en/cuisine",
    sources: [
      "https://www.visitmaldives.com/en/cuisine",
      "https://www.tasteatlas.com/maldivian-cuisine"
    ],
    signals: ["snack"]
  },
  {
    id: "mv-bondi",
    title: "Bondi",
    cuisine: "Maldivian",
    countryIso: "MV",
    summary:
      "Sweet coconut and rice snack shaped into balls, traditional Maldivian dessert.",
    history:
      "Festival sweet made for celebrations, coconut reflects island's abundant palm trees.",
    recipeUrl: "https://www.visitmaldives.com/en/cuisine",
    sources: [
      "https://www.visitmaldives.com/en/cuisine",
      "https://www.tasteatlas.com/maldivian-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Bhutan (4 dishes)
  {
    id: "bt-ema-datshi",
    title: "Ema Datshi",
    cuisine: "Bhutanese",
    countryIso: "BT",
    summary:
      "Chili and cheese stew, Bhutan's national dish with hot peppers and yak cheese.",
    history:
      "Quintessential Bhutanese dish eaten daily, chilies considered vegetables not spice here.",
    recipeUrl: "https://en.wikipedia.org/wiki/Ema_datshi",
    sources: [
      "https://en.wikipedia.org/wiki/Ema_datshi",
      "https://www.tourism.gov.bt/food"
    ],
    signals: ["main", "spicy", "vegetarian"]
  },
  {
    id: "bt-momos",
    title: "Momos (Bhutanese)",
    cuisine: "Bhutanese",
    countryIso: "BT",
    summary:
      "Steamed dumplings filled with meat or cheese, served with spicy tomato chutney.",
    history:
      "Tibetan influence, adapted by Bhutanese with local ingredients, popular snack nationwide.",
    recipeUrl: "https://en.wikipedia.org/wiki/Momo_(food)",
    sources: [
      "https://en.wikipedia.org/wiki/Momo_(food)",
      "https://www.tourism.gov.bt/food"
    ],
    signals: ["snack"]
  },
  {
    id: "bt-phaksha-paa",
    title: "Phaksha Paa",
    cuisine: "Bhutanese",
    countryIso: "BT",
    summary:
      "Pork cooked with red chilies and radishes, spicy Bhutanese pork dish.",
    history:
      "Traditional mountain dish, preserved pork cooked with abundant chilies, winter favorite.",
    recipeUrl: "https://www.tourism.gov.bt/food",
    sources: [
      "https://www.tourism.gov.bt/food",
      "https://www.tasteatlas.com/bhutanese-cuisine"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "bt-suja",
    title: "Suja (Butter Tea)",
    cuisine: "Bhutanese",
    countryIso: "BT",
    summary:
      "Salted butter tea made with yak butter, traditional Himalayan drink served to guests.",
    history:
      "Tibetan tradition in Bhutan, provides warmth and calories in high altitude, hospitality symbol.",
    recipeUrl: "https://en.wikipedia.org/wiki/Butter_tea",
    sources: [
      "https://en.wikipedia.org/wiki/Butter_tea",
      "https://www.tourism.gov.bt/food"
    ],
    signals: ["drink", "vegetarian"]
  },
  // Thailand (4 dishes)
  {
    id: "th-pad-thai",
    title: "Pad Thai",
    cuisine: "Thai",
    countryIso: "TH",
    summary:
      "Stir-fried rice noodles with shrimp, tofu, peanuts, and tamarind sauce, Thailand's national dish.",
    history:
      "Created in 1930s as part of nationalism campaign, now iconic Thai street food worldwide.",
    recipeUrl: "https://en.wikipedia.org/wiki/Pad_thai",
    sources: [
      "https://en.wikipedia.org/wiki/Pad_thai",
      "https://www.tourismthailand.org/Food-and-Drink"
    ],
    signals: ["main"]
  },
  {
    id: "th-tom-yum",
    title: "Tom Yum Goong",
    cuisine: "Thai",
    countryIso: "TH",
    summary:
      "Hot and sour soup with shrimp, lemongrass, galangal, and kaffir lime leaves.",
    history:
      "Central Thai soup combining sour, spicy, and savory flavors, most famous Thai soup globally.",
    recipeUrl: "https://en.wikipedia.org/wiki/Tom_yum",
    sources: [
      "https://en.wikipedia.org/wiki/Tom_yum",
      "https://www.tourismthailand.org/Food-and-Drink"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "th-green-curry",
    title: "Green Curry (Gaeng Keow Wan)",
    cuisine: "Thai",
    countryIso: "TH",
    summary:
      "Coconut curry with green chilies, Thai basil, bamboo shoots, and meat or vegetables.",
    history:
      "Central Thai curry, green from fresh chilies, balance of spicy, sweet, and savory flavors.",
    recipeUrl: "https://en.wikipedia.org/wiki/Green_curry",
    sources: [
      "https://en.wikipedia.org/wiki/Green_curry",
      "https://www.tourismthailand.org/Food-and-Drink"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "th-mango-sticky-rice",
    title: "Mango Sticky Rice (Khao Niao Mamuang)",
    cuisine: "Thai",
    countryIso: "TH",
    summary:
      "Sweet coconut sticky rice with ripe mango slices, Thailand's beloved dessert.",
    history:
      "Traditional Thai dessert, seasonal treat when mangoes ripen, street vendor specialty.",
    recipeUrl: "https://en.wikipedia.org/wiki/Mango_sticky_rice",
    sources: [
      "https://en.wikipedia.org/wiki/Mango_sticky_rice",
      "https://www.tourismthailand.org/Food-and-Drink"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Brunei (4 dishes)
  {
    id: "bn-ambuyat",
    title: "Ambuyat",
    cuisine: "Bruneian",
    countryIso: "BN",
    summary:
      "Starchy sago paste eaten with bamboo prongs, Brunei's national dish served with savory dips.",
    history:
      "Traditional indigenous dish made from sago palm, neutral base for flavorful sauces.",
    recipeUrl: "https://en.wikipedia.org/wiki/Ambuyat",
    sources: [
      "https://en.wikipedia.org/wiki/Ambuyat",
      "https://www.tasteatlas.com/bruneian-cuisine"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "bn-nasi-katok",
    title: "Nasi Katok",
    cuisine: "Bruneian",
    countryIso: "BN",
    summary:
      "Fried chicken with rice and sambal, Brunei's most popular fast food dish.",
    history:
      "Simple local dish meaning knock on rice, affordable meal from roadside stalls nationwide.",
    recipeUrl: "https://www.tasteatlas.com/nasi-katok",
    sources: [
      "https://www.tasteatlas.com/nasi-katok",
      "https://www.tasteatlas.com/bruneian-cuisine"
    ],
    signals: ["main", "spicy"]
  },
  {
    id: "bn-kelupis",
    title: "Kelupis",
    cuisine: "Bruneian",
    countryIso: "BN",
    summary:
      "Sticky rice wrapped in daun nyirik leaves, traditional Bruneian snack cooked in coconut milk.",
    history:
      "Traditional indigenous rice cake, wrapped in triangular leaf parcels, festival food.",
    recipeUrl: "https://www.tasteatlas.com/kelupis",
    sources: [
      "https://www.tasteatlas.com/kelupis",
      "https://www.tasteatlas.com/bruneian-cuisine"
    ],
    signals: ["snack", "vegetarian"]
  },
  {
    id: "bn-kueh-mor",
    title: "Kueh Mor",
    cuisine: "Bruneian",
    countryIso: "BN",
    summary:
      "Traditional cake made with flour, sugar, and eggs, soft and fragrant Bruneian sweet.",
    history:
      "Malay heritage cake, commonly served at weddings and religious celebrations.",
    recipeUrl: "https://www.tasteatlas.com/kueh-mor",
    sources: [
      "https://www.tasteatlas.com/kueh-mor",
      "https://www.tasteatlas.com/bruneian-cuisine"
    ],
    signals: ["dessert", "vegetarian"]
  },
  // Timor-Leste (4 dishes)
  {
    id: "tl-ikan-sabuko",
    title: "Ikan Sabuko",
    cuisine: "Timorese",
    countryIso: "TL",
    summary:
      "Grilled fish with tamarind sauce, lime, and spices, Timor-Leste coastal specialty.",
    history:
      "Traditional coastal dish reflecting fishing culture, Portuguese and Indonesian influences.",
    recipeUrl: "https://www.tasteatlas.com/timorese-cuisine",
    sources: [
      "https://www.tasteatlas.com/timorese-cuisine",
      "https://www.timor-leste.gov.tl/culture/food"
    ],
    signals: ["main"]
  },
  {
    id: "tl-batar-daan",
    title: "Batar Daan",
    cuisine: "Timorese",
    countryIso: "TL",
    summary:
      "Corn and pumpkin stew with mung beans, traditional Timorese vegetarian dish.",
    history:
      "Indigenous dish using local crops, staple food in mountain regions of Timor-Leste.",
    recipeUrl: "https://www.tasteatlas.com/timorese-cuisine",
    sources: [
      "https://www.tasteatlas.com/timorese-cuisine",
      "https://www.timor-leste.gov.tl/culture/food"
    ],
    signals: ["main", "vegetarian"]
  },
  {
    id: "tl-caril",
    title: "Caril",
    cuisine: "Timorese",
    countryIso: "TL",
    summary:
      "Curry with chicken, potatoes, and vegetables, Portuguese-influenced Timorese dish.",
    history:
      "Portuguese colonial legacy, Timorese adaptation with local spices and ingredients.",
    recipeUrl: "https://www.tasteatlas.com/timorese-cuisine",
    sources: [
      "https://www.tasteatlas.com/timorese-cuisine",
      "https://www.timor-leste.gov.tl/culture/food"
    ],
    signals: ["main"]
  },
  {
    id: "tl-tukir",
    title: "Tukir",
    cuisine: "Timorese",
    countryIso: "TL",
    summary:
      "Grilled corn paste wrapped in corn husks, traditional Timorese snack from highland regions.",
    history:
      "Indigenous mountain snack, corn central to Timorese agriculture and cuisine.",
    recipeUrl: "https://www.tasteatlas.com/timorese-cuisine",
    sources: [
      "https://www.tasteatlas.com/timorese-cuisine",
      "https://www.timor-leste.gov.tl/culture/food"
    ],
    signals: ["snack", "vegetarian"]
  }
] as const;
