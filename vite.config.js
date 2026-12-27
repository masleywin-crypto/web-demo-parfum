import { profiles } from "./profiles.js";
import { readFileSync, writeFileSync } from "node:fs";
import { items, money, price, tile, url } from "./catalog.js";

// Generate flat HTML entries so direct links work on static hosting, including subpaths.
const source = readFileSync("index.html","utf8");
const sections = Object.fromEntries([...source.matchAll(/<!-- section:(\w+) -->([\s\S]*?)(?=<!-- section:|<\/main>)/g)].map(m=>[m[1],m[2]]));
const input = ["index.html"];
function page(key,title,desc,content){
  const file = key+".html";
  // Reuse the existing home acts without nesting a second timeline around them.
  content = content.replace(/<section(?![^>]*data-sc-act)/g, '<section data-sc-act="flow"');
  const html=source.replace(/<title>.*?<\/title>/,`<title>${title} · SÉLAR</title>`)
    .replace(/name="description"\s+content="[^"]*"/,`name="description" content="${desc}"`)
    .replace("<body>",`<body data-page="${key}">`)
    .replace(/<main id="awal">[\s\S]*?<\/main>/,`<main id="awal">${content}</main>`)
    .replace(`<a href="${file}">`,`<a aria-current="page" href="${file}">`);
  writeFileSync(file,html);
  input.push(file);
}
const heading = s=>s.replace("<h2","<h1").replace("</h2>","</h1>");
const link = (file,label)=>`<a class="cta more" href="${file}.html">${label} →</a>`;
page("koleksi","Koleksi parfum","Bandingkan 12 eau de parfum SÉLAR dalam ukuran 10 dan 50 ml.",
  heading(sections.koleksi).replace("data-sc-in","")
    .replace('<div id="finder"', '<p class="catalog-intro">Dari segarnya limau Embun sampai kopi sangrai Bara, jelajahi dua belas eau de parfum dalam empat keluarga aroma. Cari bahan yang kamu suka atau pilih satu keluarga untuk membandingkan tiga racikannya.</p><div id="finder"')
    .replace('<div id="products"', '<p id="results" aria-live="polite"></p><div id="products"').replace("Pilihan kami","Koleksi <i>parfum.</i>").replace(/<!-- more -->.*?<!-- \/more -->/,link("panduan","Bantu pilih aroma")));
page("panduan","Temukan aroma","Pilih parfum berdasarkan suasana dan kenali perbedaan empat keluarga aroma.",
  heading(sections.panduan)+`<section class="pad"><h2>Empat keluarga <i>aroma.</i></h2><div class="families">${["Segar","Floral","Hangat","Kayu"].map((family,j)=>{
  const list=items.flatMap(([name,f],i)=>f===family?[`<a href="${url(i)}">${name}</a>`]:[]);
  return `<article data-sc-act="flow"><h3>${family}</h3><p>${["Jeruk, teh dan sentuhan laut untuk awal hari yang ringan.","Bunga putih dan kelopak mawar untuk kesan lembut.","Amber, kopi dan rempah untuk menemani sore yang sejuk.","Cendana dan serat kayu untuk kesan tenang yang bertahan."][j]}</p>${list.join(" · ")}</article>`
}).join("")}</div></section>`);
page("cerita","Cerita kami","Asal mula Senja, perjalanan SÉLAR dan kisah pelanggan fiktif.",heading(sections.cerita)+sections.pelanggan);
page("cabang","Cabang Jabodetabek","Kenali lima lokasi butik simulasi dan layanan tiap cabang.",heading(sections.cabang)+`<section class="pad"><h2>Sebelum <i>berkunjung.</i></h2><p>Pilih dua atau tiga aroma yang ingin kamu coba. Mulai dari kertas uji, lalu bandingkan pilihan favorit di kulit.</p>${link("panduan","Temukan aroma")}</section>`);
page("layanan","Layanan dan pengiriman","Simulasi pengiriman, pilihan hadiah dan pertanyaan umum SÉLAR.",heading(sections.layanan));
items.forEach(([name,f,a,b,c,n,m,d],i)=>{
  const [shade,glow,title,story,journey,compare] = profiles[i];
  const others=items.flatMap(([label,family],j)=>family===f&&i!==j?[`<a href="${url(j)}">${tile(j)}<h3>${label} →</h3></a>`]:[]);
  page(url(i).slice(0,-5),name+" · Eau de parfum",d,`
    <section class="product-page pad" data-perfume="${i}">
      <a href="koleksi.html">← Semua parfum</a>
      <div class="product-view"><div class="studio">
        <div class="flacon">
          ${tile(i)}
          <div class="plate" style="background-position:${i%3*50}% ${i%6>2?100:0}%"></div>
          <div class="viewer" role="slider" tabindex="0" aria-label="Sudut botol ${name} dalam derajat" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0" aria-describedby="dragHelp" data-shade="${shade}" data-glow="${glow}"></div>
        </div>
        <div class="turns"><button data-turn="-1" aria-label="Putar ke kiri">←</button><button data-turn="0">Tampak depan</button><button data-turn="1" aria-label="Putar ke kanan">→</button></div>
        <small id="dragHelp">Geser botol ke samping atau gunakan tombol panah.</small>
      </div>
        <div><div class="eyebrow">Eau de parfum · ${f}</div>
        <h1>${name}</h1><p>${d}</p>
        <dl class="layers" data-sc-act="flow">${[a,b,c].map((note,j)=>`<div><dt>${["Awal","Tengah","Dasar"][j]}</dt><dd>${note}</dd></div>`).join("")}</dl>
        <button class="opt" aria-pressed="false">10 ml</button><button class="opt active" aria-pressed="true">50 ml</button>
        <button class="cta">Masukkan tas · ${money(n)}</button>
        <small><span id="volume" aria-live="polite">Botol klasik · 50 ml</span> · Harga simulasi</small>
        <div class="journal">
          <h2>${title}</h2><p>${story}</p>
          <h3>Perjalanan aroma</h3><p>${journey}</p>
          <h3>Kapan memakainya?</h3><p>${m} menjadi inspirasi kami untuk ${name}. ${compare}</p>
          <details open><summary>10 ml atau 50 ml?</summary><p>Mulai dengan 10 ml (${money(price(i,10))}) untuk mencoba ${name} dalam berbagai suasana. Pilih 50 ml (${money(n)}) jika sudah menjadi aroma harianmu. Keduanya memiliki komposisi yang sama.</p></details>
          <details><summary>Cara mencoba ${name}</summary><p>Semprotkan pada kertas uji. Kenali aroma ${a.toLowerCase()} di awal, lalu kembali setelah beberapa saat untuk mencari ${b.toLowerCase()}. Bandingkan kesan akhirnya dengan nuansa ${c.toLowerCase()}.</p></details>
          <details><summary>Hadiah dan pengiriman</summary><p>Tambahkan kotak dan kartu seharga Rp25.000 per pesanan dari tas. <a href="layanan.html">Lihat estimasi pengiriman →</a></p></details>
          <a href="cabang.html">Coba di butik SÉLAR →</a>
        </div></div>
      </div>
    </section>
    <section class="pad related"><h2>Aroma ${f.toLowerCase()} <i>lainnya.</i></h2><div>${others.join("")}</div></section>`);
});
export default {build:{rolldownOptions:{input}}};
