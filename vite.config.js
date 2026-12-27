import { readFileSync, writeFileSync } from "node:fs";
import { items, money, tile, url } from "./catalog.js";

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
  heading(sections.koleksi).replace("data-sc-in","").replace("Pilihan kami","Koleksi <i>parfum.</i>").replace(/<!-- more -->.*?<!-- \/more -->/,link("panduan","Bantu pilih aroma")));
page("panduan","Temukan aroma","Pilih parfum berdasarkan suasana dan kenali perbedaan empat keluarga aroma.",
  heading(sections.panduan)+`<section class="pad"><h2>Empat keluarga <i>aroma.</i></h2><div class="families">${["Segar","Floral","Hangat","Kayu"].map((family,j)=>{
  const list=items.flatMap(([name,f],i)=>f===family?[`<a href="${url(i)}">${name}</a>`]:[]);
  return `<article data-sc-act="flow"><h3>${family}</h3><p>${["Jeruk, teh dan sentuhan laut untuk awal hari yang ringan.","Bunga putih dan kelopak mawar untuk kesan lembut.","Amber, kopi dan rempah untuk menemani sore yang sejuk.","Cendana dan serat kayu untuk kesan tenang yang bertahan."][j]}</p>${list.join(" · ")}</article>`
}).join("")}</div></section>`);
page("cerita","Cerita kami","Asal mula Senja, perjalanan SÉLAR dan kisah pelanggan fiktif.",heading(sections.cerita)+sections.pelanggan);
page("cabang","Cabang Jabodetabek","Kenali lima lokasi butik simulasi dan layanan tiap cabang.",heading(sections.cabang)+`<section class="pad"><h2>Sebelum <i>berkunjung.</i></h2><p>Pilih dua atau tiga aroma yang ingin kamu coba. Mulai dari kertas uji, lalu bandingkan pilihan favorit di kulit.</p>${link("panduan","Temukan aroma")}</section>`);
page("layanan","Layanan dan pengiriman","Simulasi pengiriman, pilihan hadiah dan pertanyaan umum SÉLAR.",heading(sections.layanan));
items.forEach(([name,f,a,b,c,n,m,d],i)=>{
  const others=items.flatMap(([label,family],j)=>family===f&&i!==j?[`<a href="${url(j)}">${tile(j)}<h3>${label} →</h3></a>`]:[]);
  page(url(i).slice(0,-5),name+" · Eau de parfum",d,`
    <section class="product-page pad" data-perfume="${i}">
      <a href="koleksi.html">← Semua parfum</a>
      <div class="product-view"><div class="flacon">${tile(i)}</div>
        <div><div class="eyebrow">Eau de parfum · ${f}</div>
        <h1>${name}</h1><p>${d}</p>
        <dl class="layers" data-sc-act="flow">${[a,b,c].map((note,j)=>`<div><dt>${["Awal","Tengah","Dasar"][j]}</dt><dd>${note}</dd></div>`).join("")}</dl>
        <button class="opt" aria-pressed="false">10 ml</button><button class="opt active" aria-pressed="true">50 ml</button>
        <button class="cta">Masukkan tas · ${money(n)}</button>
        <small>Foto menampilkan botol 50 ml. Harga simulasi.</small></div>
      </div>
    </section>
    <section class="pad related"><h2>Aroma ${f.toLowerCase()} <i>lainnya.</i></h2><div>${others.join("")}</div></section>`);
});
export default {build:{rolldownOptions:{input}}};
