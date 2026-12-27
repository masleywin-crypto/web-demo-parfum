import "./.agents/skills/scroll-craft/engine/scrollcraft.js";
const $ = (s) => document.querySelector(s);
import {items,money,price,tile,url} from "./catalog.js";
let filter = "Semua",
  cart = {},
  gift = false;
const modal = $("dialog"),
  body = $("#content");
function restore(){
cart={};gift=false;
try {
  gift=sessionStorage.getItem("gift")==="yes";
  for (const [key, n] of Object.entries(
    JSON.parse(localStorage.getItem("selar")),
  ))
    if (/^([0-9]|1[01])-(10|50)$/.test(key) && Number.isInteger(n) && n > 0 && n <= 99)
      cart[key] = n;
} catch {}
syncCount();}
function syncCount() {
  $("#count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  $("#bag").setAttribute(
    "aria-label",
    "Tas belanja " + $("#count").textContent,
  );
}
function save(){syncCount();
  try {
    sessionStorage.setItem("gift",gift?"yes":"no");
    localStorage.setItem("selar", JSON.stringify(cart));
  } catch {}
}
restore();
window.addEventListener("pageshow",()=>{restore();if(modal.open)modal.close()});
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
$("#search").onclick = () => location.href="koleksi.html?cari";
if($("#products")){
const input=$("#finder input");
const full=document.body.dataset.page==="koleksi";
const saved = history.state?.selarCatalog;
if (saved) {
  filter = saved.filter;
  input.value = saved.query;
}
function show(initial = false) {
  if (!initial) {
    history.replaceState({
      ...history.state,
      selarCatalog: { filter, query: input.value }
    }, "");
  }
  const q = input.value.toLowerCase().trim();
  $("#filters").innerHTML = ["Semua", "Segar", "Floral", "Hangat", "Kayu"]
    .map(
      (f) =>
        '<button class="' +
        (filter === f ? "active" : "") +
        '" aria-pressed="' +
        (filter === f) +
        '">' +
        (f==="Semua" && !full ? "Pilihan" : f) +
        "</button>",
    )
    .join("");
  $("#products").innerHTML =
    items
      .map(([name, f, a, b, c, n], i) =>
        (full || [0,1,2,6,8,11].includes(i) || q || filter !== "Semua") && (filter === "Semua" || filter === f) &&
        [name, f, a, b, c].join(" ").toLowerCase().includes(q)
          ? '<a class="card" ' + (full ? 'data-sc-act="flow" ' : '') + 'href="' + url(i) + '" data-id="' +
            i +
            '">' +
            tile(i) +
            '<b aria-hidden="true">→</b><h3>' +
            name +
            "</h3><p>" +
            a +
            " · " +
            b +
            " · " +
            c +
            "</p>" +
            money(n) +
            " / 50 ml</a>"
          : "",
      )
      .join("") ||
    "<p>Belum ada aroma yang cocok. Coba kata lain atau pilih Semua.</p>";
  if (full) $("#results").textContent = "Menampilkan " + document.querySelectorAll(".card").length + " dari " + items.length + " parfum";
  if (full && !initial) mountStory();
}
$("#filters").onclick = (e) => {
  if (e.target.tagName === "BUTTON") {
    filter = e.target.textContent === "Pilihan" ? "Semua" : e.target.textContent;
    show();
    $("#filters .active").focus({ preventScroll: true });
  }
};
input.oninput=()=>show();
$("#finder button").onclick=()=>{ input.value=""; show();input.focus() };
if(full){$("#finder").hidden=false;if(!saved && location.search.includes("cari"))input.focus()}
show(true);
}
if($("#moods")) $("#moods").innerHTML = items.map((p,i)=>`<a href="${url(i)}">${p[6]} →</a>`).join("");
const detail=$("[data-perfume]");
if(detail){
  const i=Number(detail.dataset.perfume);
  let size=50;
  const update = () => {
    const view = detail.querySelector(".product-view");
    const name = items[i][0] + " " + size + " ml";
    view.dataset.size = size;
    $(".viewer").setAttribute("aria-label", "Sudut botol " + name + " dalam derajat");
    $(".flacon .tile").setAttribute("aria-label", "Botol " + name);
    $("#volume").textContent = (size === 10 ? "Botol perjalanan" : "Botol klasik") + " · " + size + " ml";
    view.dispatchEvent(new Event("sizechange"));
    detail.querySelector(".cta").textContent = "Masukkan tas · " + money(price(i, size));
  };
  update();
  detail.querySelectorAll(".opt").forEach(
    (el) =>
      (el.onclick = () => {
        $(".opt.active").classList.remove("active");
        el.classList.add("active");
        detail.querySelectorAll(".opt").forEach(b=>b.setAttribute("aria-pressed",b===el));
        size = parseInt(el.textContent);
        update();
      }),
  );
  detail.querySelector(".cta").onclick = () => {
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
        tile(id, size) +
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
    gift = false; save();
    open(
      '<div class="inner"><h2>Tas belanja</h2><p>Tasmu masih kosong.</p><a class="cta" href="koleksi.html">Jelajahi koleksi</a></div>',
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
    gift = e.target.checked; save();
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
$("#bag").onclick=basket;
if($("#giftLink")) $("#giftLink").onclick=basket;
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("header").onclick = (e) => {
  if (e.target.closest("a,button") !== $("#menu")) {
    $("nav").classList.remove("open");
    $("#menu").setAttribute("aria-expanded", "false");
  }
};
const region = $("#region");
if(region){region.onchange = () => {
  let days = ["1–2", "2–4", "3–5", "4–7"][region.selectedIndex];
  $("#estimate").textContent = days
    ? "Estimasi " + days + " hari kerja setelah pemrosesan (simulasi)."
    : "Di luar area demo. Ketersediaan pengiriman belum dikonfirmasi.";
};
region.onchange();}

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
if(sequence){motion.addEventListener("change", prepareHero);prepareHero();}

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

if($("#facts")){const families = new Set(items.map((item) => item[1]));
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

}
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
if($("#locations")) $("#locations").innerHTML = branches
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
  $("#chosen").href=url(id);
}
if($("#prev")){ $("#prev").onclick = () => showStory(-1);
$("#next").onclick = () => showStory(1);
showStory(0);
}

// Match just the visible bottle on either side of a same-origin navigation.
// Avoid naming all catalog images, which would animate unrelated products.
function connectBottle(event) {
  const transition = event.viewTransition;
  if (!transition) return;
  if (motion.matches) {
    transition.skipTransition();
    return;
  }
  const leaving = event.type === "pageswap";
  const other = leaving ? event.activation?.entry : window.navigation?.activation?.from;
  if (!other?.url) return;
  const destination = new URL(other.url);
  if (destination.origin !== location.origin) return;
  const links = document.querySelectorAll(".card, .related a");
  const match = [...links].find(a => a.pathname === destination.pathname);
  const image = match?.querySelector(".tile") || $(".flacon");
  if (!image) return;
  const box = image.getBoundingClientRect();
  if (box.bottom <= 76 || box.top >= innerHeight) return;
  const id = match ? items.findIndex((_, i) => match.getAttribute("href") === url(i))
                   : Number(detail.dataset.perfume);
  image.style.viewTransitionName = "bottle-" + id;
  const clear = () => image.style.removeProperty("view-transition-name");
  (leaving ? transition.finished : transition.ready).then(clear, clear);
}
window.addEventListener("pageswap", connectBottle);
window.addEventListener("pagereveal", connectBottle);

async function loadStudio() {
  const viewer = $(".viewer");
  const plate = $(".plate");
  const scene = new Image();
  const id = Number(detail.dataset.perfume);
  scene.src = id < 6 ? "./studio.webp" : "./studio-2.webp";
  try {
    const [model] = await Promise.all([import("./model.js"), scene.decode()]);
    plate.style.backgroundImage = 'url("' + scene.src + '")';
    model.mount(viewer, $(".product-view"), {
      name: items[id][0],
      shade: Number(viewer.dataset.shade),
      glow: Number(viewer.dataset.glow)
    });
  } catch {
    $(".product-view").classList.remove("live");
  }
}
if (detail) loadStudio();
