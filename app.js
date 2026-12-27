import "./.agents/skills/scroll-craft/engine/scrollcraft.js";
const $ = (s) => document.querySelector(s);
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
];
const money = (n) => "Rp" + (n * 1000).toLocaleString("id-ID");
const price = (id, size) =>
  size == 50 ? items[id][5] : Math.round(items[id][5] * 0.3);
const tile = (id) =>
  '<span class="tile" role="img" aria-label="Botol ' +
  items[id][0] +
  '" style="background-position:' +
  (id % 3) * 50 +
  "% " +
  (id > 2 ? 100 : 0) +
  '%"></span>';
let filter = "Semua",
  cart = {},
  gift = false;
const modal = $("dialog"),
  body = $("#content");
try {
  for (const [key, n] of Object.entries(
    JSON.parse(localStorage.getItem("selar")),
  ))
    if (/^[0-5]-(10|50)$/.test(key) && Number.isInteger(n) && n > 0 && n <= 99)
      cart[key] = n;
} catch {}
function save() {
  $("#count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  $("#bag").setAttribute(
    "aria-label",
    "Tas belanja " + $("#count").textContent,
  );
  try {
    localStorage.setItem("selar", JSON.stringify(cart));
  } catch {}
}
save();
function open(html) {
  body.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}

$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
function show() {
  const q = $("input").value.toLowerCase().trim();
  $("#filters").innerHTML = ["Semua", "Segar", "Floral", "Hangat", "Kayu"]
    .map(
      (f) =>
        '<button class="' +
        (filter === f ? "active" : "") +
        '" aria-pressed="' +
        (filter === f) +
        '">' +
        f +
        "</button>",
    )
    .join("");
  $("#products").innerHTML =
    items
      .map(([name, f, a, b, c, n], i) =>
        (filter === "Semua" || filter === f) &&
        [name, f, a, b, c].join(" ").toLowerCase().includes(q)
          ? '<button class="card" data-id="' +
            i +
            '">' +
            tile(i) +
            '<b aria-hidden="true">+</b><h3>' +
            name +
            "</h3><p>" +
            a +
            " · " +
            b +
            " · " +
            c +
            "</p>" +
            money(n) +
            " / 50 ml</button>"
          : "",
      )
      .join("") ||
    "<p>Belum ada aroma yang cocok. Coba kata lain atau pilih Semua.</p>";
}
$("#filters").onclick = (e) => {
  if (e.target.tagName === "BUTTON") {
    filter = e.target.textContent;
    show();
    $("#filters .active").focus({ preventScroll: true });
  }
};
$("#products").onclick = (e) => {
  let card = e.target.closest(".card");
  if (card) product(+card.dataset.id);
};
$("#search").onclick = () => {
  $("#finder").hidden = false;
  filter = "Semua";
  show();
  $("#koleksi").scrollIntoView();
  $("input").focus({ preventScroll: true });
};
$("input").oninput = show;
$("#finder button").onclick = () => {
  $("input").value = "";
  $("#finder").hidden = true;
  show();
};
$("#moods").innerHTML = items
  .map((p, i) => '<button data-id="' + i + '">' + p[6] + " →</button>")
  .join("");
$("#moods").onclick = (e) => {
  if (e.target.dataset.id) product(+e.target.dataset.id);
};
show();
function product(i) {
  let [name, f, a, b, c, n, m, d] = items[i],
    size = 50;
  open(
    '<div class="detail">' +
      tile(i) +
      '<div class="inner"><div class="eyebrow">Eau de parfum · ' +
      f +
      "</div><h2>" +
      name +
      "</h2><p>" +
      d +
      "</p><p>Awal · " +
      a +
      "<br>Tengah · " +
      b +
      "<br>Dasar · " +
      c +
      '</p><button class="opt">10 ml</button> <button class="opt active">50 ml</button><button class="cta"></button></div></div>',
  );
  const update = () => {
    $(".inner .cta").textContent = "Masukkan tas · " + money(price(i, size));
  };
  update();
  body.querySelectorAll(".opt").forEach(
    (el) =>
      (el.onclick = () => {
        $(".opt.active").classList.remove("active");
        el.classList.add("active");
        size = parseInt(el.textContent);
        update();
      }),
  );
  $(".inner .cta").onclick = () => {
    const k = i + "-" + size;
    cart[k] = Math.min(99, (cart[k] || 0) + 1);
    save();
    basket();
  };
}
function basket() {
  let lines = [],
    total = 0;
  const rows = Object.entries(cart)
    .map(([k, n]) => {
      let [id, size] = k.split("-"),
        name = items[id][0] + " " + size + " ml",
        amount = price(id, size) * n;
      total += amount;
      lines.push(n + " × " + name + " — " + money(amount));
      return (
        '<div class="bagrow">' +
        tile(id) +
        "<div>" +
        name +
        "<br>" +
        money(amount) +
        '</div><div class="qty"><button data-k="' +
        k +
        '" data-d="-1" aria-label="Kurangi ' +
        name +
        '">−</button>' +
        n +
        '<button data-k="' +
        k +
        '" data-d="1" aria-label="Tambah ' +
        name +
        '" ' +
        (n >= 99 ? "disabled" : "") +
        ">+</button></div></div>"
      );
    })
    .join("");
  if (!rows) {
    gift = false;
    open(
      '<div class="inner"><h2>Tas belanja</h2><p>Tasmu masih kosong.</p><a class="cta" href="#koleksi">Jelajahi koleksi</a></div>',
    );
    $(".inner a").onclick = () => modal.close();
    return;
  }
  if (gift) {
    total += 25;
    lines.push("Kotak hadiah + kartu · Rp25.000");
  }
  open(
    '<div class="inner"><h2>Tas belanja</h2>' +
      rows +
      '<p><label><input type="checkbox" ' +
      (gift ? "checked" : "") +
      "> Kotak hadiah dan kartu (+Rp25.000)</label></p><h3>Subtotal " +
      money(total) +
      '</h3><p>Belum termasuk ongkir. Demo ini hanya membuat draf, tanpa transaksi.</p><button class="cta">Salin draf pesanan</button><p role="status"></p></div>',
  );
  body.querySelectorAll("[data-k]").forEach(
    (el) =>
      (el.onclick = () => {
        let key = el.dataset.k;
        cart[key] += Number(el.dataset.d);
        if (!cart[key]) delete cart[key];
        save();
        basket();
      }),
  );
  $(".inner input").onchange = (e) => {
    gift = e.target.checked;
    basket();
  };
  $(".inner .cta").onclick = async () => {
    const txt = [
      "Draf demo SÉLAR",
      ...lines,
      "Subtotal " + money(total) + " (di luar ongkir)",
    ].join("\n");
    const status = $("[role=status]");
    try {
      await navigator.clipboard.writeText(txt);
      status.textContent = "Draf tersalin.";
    } catch {
      status.innerHTML =
        '<textarea readonly rows="6" aria-label="Salin draf secara manual"></textarea>';
      status.firstChild.value = txt;
      status.firstChild.select();
    }
  };
}
$("#bag").onclick = $("#giftLink").onclick = basket;
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("header").onclick = (e) => {
  if (e.target.closest("a,button") !== $("#menu")) {
    $("nav").classList.remove("open");
    $("#menu").setAttribute("aria-expanded", "false");
  }
};
const region = $("#region");
region.onchange = () => {
  let days = ["1–2", "2–4", "3–5", "4–7"][region.selectedIndex];
  $("#estimate").textContent = days
    ? "Estimasi " + days + " hari kerja setelah pemrosesan (simulasi)."
    : "Di luar area demo. Ketersediaan pengiriman belum dikonfirmasi.";
};
region.onchange();

// Keep the campaign photo visible until both the set and the first frame are ready.
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const sequence = $(".sequence");
let unmount,
  revision = 0;
async function prepareHero() {
  const token = ++revision;
  unmount?.();
  unmount = null;
  sequence.style.removeProperty("--change");
  sequence.classList.remove("live", "moving");
  if (motion.matches) return;
  sequence.classList.add("moving");
  try {
    const background = new Image();
    background.src = new URL("./set.webp", import.meta.url).href;
    const [model] = await Promise.all([
      import("./model.js"),
      background.decode(),
    ]);
    if (token !== revision) return;
    $(".photo").style.setProperty("--set", 'url("' + background.src + '")');
    unmount = model.mount($("#stage"), sequence);
  } catch {
    if (token === revision) sequence.classList.remove("moving", "live");
  }
}
motion.addEventListener("change", prepareHero);
prepareHero();

let runtime;
function mountStory() {
  runtime?.destroy();
  runtime = motion.matches
    ? null
    : window.ScrollCraft.mount(document.querySelector("main"));
}
motion.addEventListener("change", mountStory);
mountStory();
const layoutObserver = new ResizeObserver(() => runtime?.layout());
layoutObserver.observe($("main"));

const families = new Set(items.map((item) => item[1]));
const notes = new Set(items.flatMap((item) => item.slice(2, 5)));
const facts = [
  [items.length, "Eau de parfum"],
  [families.size, "Keluarga aroma"],
  [notes.size, "Nuansa aroma unik"],
  [items.length * 2, "Pilihan aroma dan ukuran"],
];
$("#facts").innerHTML = facts
  .map(([value, label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
  .join("");
$("#overlap").textContent =
  "Embun dan Kabut sama-sama berakhir dengan musk. Coba bandingkan kesan awalnya, limau yang cerah pada Embun dan garam laut pada Kabut.";

const branches = [
  ["Jakarta", "Kemang", "10.00–21.00", "Konsultasi aroma dan kemasan hadiah"],
  [
    "Bogor",
    "Pajajaran",
    "10.00–20.00",
    "Coba koleksi lengkap dan ukuran perjalanan",
  ],
  [
    "Depok",
    "Margonda",
    "10.00–21.00",
    "Konsultasi aroma dan coba parfum di kulit",
  ],
  ["Tangerang", "Serpong", "10.00–22.00", "Pilihan bingkisan dan kartu ucapan"],
  [
    "Bekasi",
    "Pekayon",
    "10.00–21.00",
    "Coba koleksi lengkap dan kemasan hadiah",
  ],
];
$("#locations").innerHTML = branches
  .map(
    ([city, area, hours, service], i) => `
<details name="boutique" ${i === 0 ? "open" : ""}><summary>${city}</summary>
<p><strong>SÉLAR ${area}</strong><br>Setiap hari, ${hours} WIB<br>${service}</p></details>`,
  )
  .join("");

const stories = [
  [
    "Nara",
    "Jakarta",
    0,
    "Aku pakai Senja waktu pulang ke rumah Ibu. Pas kami duduk di teras, Ibu tanya, ‘Kambojanya sudah berbunga lagi, ya?’ Padahal pohonnya baru dipangkas.",
  ],
  [
    "Dimas",
    "Bogor",
    1,
    "Di kereta pagi aku sering masih setengah tidur. Begitu kecium wangi limau dari lengan kemeja, rasanya seperti menyesap es teh jeruk pertama di hari yang panas.",
  ],
  [
    "Alya",
    "Bekasi",
    2,
    "Aku dan adikku sama-sama suka Laras. Dia paling suka mawarnya, aku justru menunggu aroma vanila yang muncul belakangan. Sekarang kami punya satu botol masing-masing.",
  ],
];
let storyIndex = 0;
function showStory(step) {
  storyIndex = (storyIndex + step + stories.length) % stories.length;
  const [name, city, id, quote] = stories[storyIndex];
  $("#portrait").innerHTML = tile(id);
  $("#words").textContent = "“" + quote + "”";
  $("#person").textContent = name + " · " + city;
  $("#chosen").textContent = "Lihat " + items[id][0] + " →";
  $("#chosen").onclick = () => product(id);
}
$("#prev").onclick = () => showStory(-1);
$("#next").onclick = () => showStory(1);
showStory(0);
