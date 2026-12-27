const items = [
  [
    "Senja",
    "Hangat",
    "Bergamot",
    "Kamboja",
    "Amber",
    329,
    "Sore yang tenang",
    "Kamboja yang lembut bertemu hangatnya amber saat matahari turun.",
  ],
  [
    "Embun",
    "Segar",
    "Limau",
    "Teh hijau",
    "Musk",
    299,
    "Pagi selepas hujan",
    "Segarnya limau membuka jalan bagi teh hijau yang ringan dan bersih.",
  ],
  [
    "Laras",
    "Floral",
    "Pir",
    "Mawar",
    "Vanila",
    319,
    "Makan malam romantis",
    "Kelopak mawar dan buah pir berpadu dengan sentuhan akhir vanila.",
  ],
  [
    "Rimba",
    "Kayu",
    "Lada hitam",
    "Cedar",
    "Nilam",
    349,
    "Jalan di hutan",
    "Rempah tajam dan kayu cedar menyisakan jejak tanah basah.",
  ],
  [
    "Aruna",
    "Floral",
    "Jeruk",
    "Neroli",
    "Cendana",
    319,
    "Siang penuh energi",
    "Kulit jeruk yang cerah bertemu bunga neroli dan cendana lembut.",
  ],
  [
    "Kabut",
    "Segar",
    "Garam laut",
    "Sage",
    "Musk",
    299,
    "Liburan di pantai",
    "Aroma asin angin laut melunak menjadi sage dan musk yang bersih.",
  ],
  ["Sagara","Segar","Yuzu","Rumput laut","Kayu apung",339,"Berlayar saat fajar","Yuzu yang masam berpadu dengan aroma laut dan jejak kayu kering di geladak."],
  ["Kirana","Floral","Mandarin","Kenanga","Benzoin",329,"Piknik di taman","Harum kenanga mengembang di antara jeruk mandarin dan manis getah benzoin."],
  ["Bara","Hangat","Kayu manis","Kopi","Tonka",359,"Ngopi saat hujan","Rempah kayu manis menyambut lebih dulu, disusul kopi sangrai dan lembutnya tonka."],
  ["Jati","Kayu","Kapulaga","Jati","Vetiver",369,"Membaca di beranda","Kapulaga yang sejuk menyibak wangi meja jati dan akar wangi yang bersahaja."],
  ["Rona","Hangat","Rasberi","Kakao","Amber",339,"Bertemu kawan lama","Asam segar rasberi beralih menjadi kakao pekat dengan sisa amber yang hangat."],
  ["Purnama","Kayu","Melati","Cendana","Vanila",349,"Malam di tepi danau","Melati malam mengiringi cendana yang lembut, diakhiri sentuhan tipis vanila."],
];
const money = (n) => "Rp" + (n * 1000).toLocaleString("id-ID");
const price = (id, size) =>
  size == 50 ? items[id][5] : Math.round(items[id][5] * 0.3);
const tile = (id, size = 50) =>
  '<span class="tile' + (id>=6?' second':'') + (size == 10?' travel':'') + '" role="img" aria-label="Botol ' +
  items[id][0] +
  '" style="background-position:' +
  (id % 3) * 50 +
  "% " +
  (id % 6 > 2 ? 100 : 0) +
  '%"></span>';
const url = i => items[i][0].toLowerCase()+".html";
export {items,money,price,tile,url};
