const countryFoods = {
Nigeria: [
"Nigerian Jollof Rice", "Egusi Soup", "Pounded Yam", "Amala and Ewedu",
"Suya", "Akara", "Moi Moi", "Pepper Soup", "Ofada Rice", "Efo Riro",
"Banga Soup", "Ogbono Soup", "Afang Soup", "Edikang Ikong", "Oha Soup",
"Nsala Soup", "Bitterleaf Soup", "Abacha", "Nkwobi", "Isi Ewu",
"Ekpang Nkukwo", "Yam Porridge", "Fried Plantain", "Ewa Agoyin",
"Masa", "Tuwo Shinkafa", "Kilishi", "Coconut Rice", "Fisherman Soup",
"Ukwa"
],

Ghana: [
"Ghanaian Jollof Rice", "Waakye", "Banku and Tilapia", "Kenkey",
"Red Red", "Fufu and Light Soup", "Groundnut Soup", "Kelewele",
"Tuo Zaafi", "Ghanaian Yam Porridge", "Omo Tuo", "Kontomire Stew",
"Akyeke", "Gari Foto", "Ampesi", "Aprapransa", "Ghanaian Palm Nut Soup",
"Chinchinga", "Ghanaian Fried Rice", "Koose", "Tatale", "Nkate Cake",
"Fante Fante", "Abom", "Etsew", "Koko and Koose", "Kakro",
"Ghanaian Beans Stew", "Tubani", "Ghanaian Meat Pie"
],

Senegal: [
"Thieboudienne", "Yassa Chicken", "Yassa Fish", "Mafe",
"Thiebou Yapp", "Ceebu Jen", "Domoda", "Soupou Kandia",
"Thiéré", "Caldou", "Dakhine", "Lakh", "Ngalakh",
"Accara", "Fataya", "Pastels", "Mbakhal", "Firire",
"Poulet Braisé", "Dibi", "Riz au Poisson", "Couscous Sénégalais",
"Mafé Poisson", "Fondé", "Ndambe", "Chakery", "Bassi Salté",
"Lakhou Bissap", "Thiakry", "Sombi"
],

Morocco: [
"Chicken Tagine", "Lamb Tagine", "Moroccan Couscous", "Harira",
"Pastilla", "Rfissa", "Zaalouk", "Taktouka", "Bissara",
"Moroccan Mechoui", "Seffa", "Maakouda", "Msemen",
"Baghrir", "Khobz", "Moroccan Briouat", "Kefta Tagine",
"Moroccan Fish Chermoula", "Loubia", "Moroccan Lentil Soup",
"Moroccan Sardines", "Harcha", "Sellou", "Chebakia",
"Moroccan Chicken Bastilla", "Tangia Marrakchia",
"Moroccan Vegetable Tagine", "Moroccan Snail Soup",
"Moroccan Pastilla Seafood", "Moroccan Almond Briouat"
],

Egypt: [
"Koshari", "Ful Medames", "Molokhia", "Egyptian Fattah",
"Hawawshi", "Taameya", "Mahshi", "Egyptian Kebab",
"Egyptian Kofta", "Roz Bel Laban", "Hamam Mahshi",
"Alexandrian Liver", "Feseekh", "Sayadeya", "Egyptian Moussaka",
"Macarona Bechamel", "Egyptian Lentil Soup", "Shakshuka",
"Egyptian Rice Pudding", "Basbousa", "Konafa", "Umm Ali",
"Egyptian Falafel", "Torly", "Bamia", "Egyptian Stuffed Cabbage",
"Egyptian Stuffed Grape Leaves", "Feteer Meshaltet",
"Egyptian Potato Casserole", "Egyptian Orzo Soup"
],

Ethiopia: [
"Doro Wat", "Injera", "Shiro", "Tibs", "Kitfo",
"Beyaynetu", "Misir Wat", "Gomen", "Atkilt Wat",
"Firfir", "Chechebsa", "Dulet", "Azifa", "Genfo",
"Kik Alicha", "Siga Wat", "Alicha", "Ethiopian Sambusa",
"Ethiopian Lentil Stew", "Ethiopian Beef Tibs",
"Ethiopian Chicken Tibs", "Ethiopian Tomato Salad",
"Ethiopian Chickpea Stew", "Ethiopian Cabbage Stew",
"Ethiopian Pumpkin Stew", "Ethiopian Potato Stew",
"Ethiopian Collard Greens", "Ethiopian Kocho",
"Ethiopian Bread", "Ethiopian Coffee Bread"
],

Kenya: [
"Nyama Choma", "Ugali", "Sukuma Wiki", "Githeri",
"Pilau", "Mukimo", "Chapati", "Mandazi", "Matoke",
"Kenyan Beef Stew", "Irio", "Maharagwe", "Kachumbari",
"Samaki wa Kupaka", "Omena", "Kenyan Samosa",
"Kenyan Coconut Rice", "Wali wa Nazi", "Mutura",
"Kenyan Fried Fish", "Mokimo", "Kenyan Chicken Stew",
"Mbaazi za Nazi", "Mursik", "Kenyan Bhajia",
"Kenyan Potato Stew", "Githeri with Avocado",
"Kenyan Beef Fry", "Kenyan Coconut Beans", "Kenyan Porridge"
],

"South Africa": [
"Bobotie", "Bunny Chow", "Chakalaka", "Pap and Wors",
"Boerewors", "Braai", "Biltong", "Potjiekos",
"Vetkoek", "Sosaties", "Malva Pudding", "Koeksisters",
"Bredie", "Umngqusho", "Mogodu", "Smiley",
"Cape Malay Curry", "Denningvleis", "Tomato Bredie",
"Amasi and Pap", "Peri Peri Chicken", "Frikkadels",
"Melktert", "Gatsby Sandwich", "Bunny Chow Bean Curry",
"Chakalaka and Pap", "Boerewors Roll",
"South African Fish and Chips", "Samp and Beans", "Dombolo"
],

Tanzania: [
"Tanzanian Pilau", "Ugali", "Chipsi Mayai", "Mishkaki",
"Nyama Choma", "Zanzibar Biryani", "Zanzibar Pilau",
"Wali wa Nazi", "Maharage ya Nazi", "Mchuzi wa Samaki",
"Ndizi Nyama", "Mtori", "Urojo", "Zanzibar Pizza",
"Vitumbua", "Mandazi", "Supu ya Ndizi", "Kachumbari",
"Tanzanian Coconut Beans", "Tanzanian Chapati",
"Makande", "Wali Maharage", "Mchemsho", "Tanzanian Samosa",
"Zanzibar Octopus Curry", "Tanzanian Beef Stew",
"Tanzanian Fried Fish", "Tanzanian Cassava",
"Tanzanian Banana Stew", "Tanzanian Coconut Rice"
],

Cameroon: [
"Ndole", "Eru and Water Fufu", "Achu Soup", "Koki",
"Poulet DG", "Jollof Rice Cameroon", "Kondre",
"Mbongo Tchobi", "Sanga", "Okok", "Cornchaff",
"Kwacoco Bible", "Taro and Yellow Soup", "Fufu Corn",
"Pepper Soup Cameroon", "Njangsa Soup", "Ekwang",
"Kati Kati", "Cameroon Fish Stew", "Cameroon Groundnut Soup",
"Achu and Yellow Soup", "Garri and Eru", "Cameroon Puff Puff",
"Cameroon Beans Porridge", "Cameroon Plantain Porridge",
"Cameroon Grilled Fish", "Cameroon Meat Pie",
"Cameroon Coconut Rice", "Cameroon Okra Soup", "Cameroon Jollof Spaghetti"
]
};

// Images for the first 10 selected dishes
const foodImages = {
"Nigerian Jollof Rice":
"https://commons.wikimedia.org/wiki/Special:FilePath/Nigerian_jollof_rice.jpg",

"Waakye":
"https://commons.wikimedia.org/wiki/Special:FilePath/Waakye,_a_delicious_delicacy_in_Ghana.jpg",

"Thieboudienne": "",

"Chicken Tagine": "",

"Koshari":
  "https://commons.wikimedia.org/wiki/Special:FilePath/Koshari.jpg",
"Doro Wat": "",

"Nyama Choma": "",

"Bobotie": "",

"Tanzanian Pilau": "",

"Ndole": ""
};

const africanFoods = Object.entries(countryFoods).flatMap(
  ([country, dishes]) =>
    dishes.map((name, index) => ({
      id: `${country}-${index}`,
      name,
      country,
      image: foodImages[name] || ""
    }))
);

export default africanFoods;