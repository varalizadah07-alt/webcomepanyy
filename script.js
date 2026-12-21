const WA = "6287888180055"; // nomor WhatsApp kafe (format internasional)

const menu = {
  "Kopi": [
    {e:"☕",n:"Espresso",d:"Shot pekat dengan crema tebal.",p:15000},
    {e:"🥛",n:"Kopi Susu Senja",d:"Kopi, susu segar, gula aren.",p:22000},
    {e:"🍫",n:"Mocha",d:"Espresso, cokelat, susu steam.",p:26000},
    {e:"🧊",n:"V60 Single Origin",d:"Seduh manual, rasa bersih.",p:28000}
  ],
  "Non-Kopi": [
    {e:"🍵",n:"Matcha Latte",d:"Matcha premium dengan susu.",p:25000},
    {e:"🍋",n:"Lemon Tea",d:"Teh segar dengan lemon.",p:16000},
    {e:"🍓",n:"Strawberry Smoothie",d:"Stroberi, yogurt, es.",p:24000},
    {e:"🍈",n:"Lychee Tea",d:"Teh hitam dingin dengan sirup dan buah leci utuh.",p:18000},
    {e:"🍑",n:"Peach Tea",d:"Teh manis aromatik dengan rasa buah persik segar.",p:18000},
    {e:"🍹",n:"Virgin Mojito / Squash",d:"Soda dingin dengan perasan jeruk nipis, daun mint, dan sirup buah.",p:19000},
    {e:"💧",n:"Air Mineral (Botol)",d:"Air mineral kemasan 600 ml.",p:6000}
  ],
  "Makanan": [
    {e:"🥐",n:"Croissant",d:"Renyah, butter harum.",p:20000},
    {e:"🍟",n:"Kentang Goreng",d:"Dengan saus sambal & mayo.",p:18000},
    {e:"🍝",n:"Spaghetti Aglio Olio",d:"Pedas gurih, bawang putih.",p:35000},
    {e:"🍰",n:"Cheesecake",d:"Lembut, manis pas.",p:27000},
    {e:"🥟",n:"Mix Platter",d:"Sosis, nugget, kentang goreng, saus.",p:25000},
    {e:"🧇",n:"Choco Cheese Toast",d:"Roti panggang renyah topping cokelat keju.",p:20000},
    {e:"🍛",n:"Chicken Katsu Bowl",d:"Nasi hangat, ayam katsu, saus teriyaki.",p:28000},
    {e:"🍚",n:"Nasi Goreng Spesial",d:"Gurih dengan telur mata sapi & ayam.",p:25000}
  ]
};

const rp = n => "Rp " + n.toLocaleString("id-ID");
const bukaWA = teks => window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(teks), "_blank");

/* ===== Halaman Layanan: menu + keranjang ===== */
const grid = document.getElementById("grid");
if (grid) {
  const tabs = document.getElementById("tabs");
  const cart = {};

  function tampil(kat){
    grid.innerHTML = menu[kat].map((m,i) =>
      `<div class="item"><div class="emoji">${m.e}</div><h3>${m.n}</h3><p>${m.d}</p><div class="price">${rp(m.p)}</div>
       <button class="btn pesan-btn" data-kat="${kat}" data-i="${i}">+ Pesan</button></div>`
    ).join("");
    [...tabs.children].forEach(t => t.classList.toggle("active", t.textContent === kat));
  }

  Object.keys(menu).forEach(k => {
    const b = document.createElement("button");
    b.className = "tab"; b.textContent = k;
    b.onclick = () => tampil(k);
    tabs.appendChild(b);
  });
  tampil("Kopi");

  // Tombol "+ Pesan"
  grid.addEventListener("click", e => {
    const b = e.target.closest(".pesan-btn");
    if(!b) return;
    const m = menu[b.dataset.kat][b.dataset.i];
    if(!cart[m.n]) cart[m.n] = {n:m.n, p:m.p, qty:0};
    cart[m.n].qty++;
    renderCart();
  });

  // Tombol − dan + di dalam keranjang
  document.getElementById("daftar").addEventListener("click", e => {
    const b = e.target.closest("button");
    if(!b) return;
    const n = b.dataset.n;
    cart[n].qty += Number(b.dataset.d);
    if(cart[n].qty <= 0) delete cart[n];
    renderCart();
  });

  function renderCart(){
    const items = Object.values(cart);
    document.getElementById("keranjang").style.display = items.length ? "block" : "none";
    document.getElementById("daftar").innerHTML = items.map(c =>
      `<div class="baris"><span>${c.n}</span>
        <span class="qty"><button data-n="${c.n}" data-d="-1">−</button><span>${c.qty}</span><button data-n="${c.n}" data-d="1">+</button></span></div>`
    ).join("");
    const total = items.reduce((s,c) => s + c.p*c.qty, 0);
    document.getElementById("total").textContent = "Total: " + rp(total);
  }

  // Kirim pesanan ke WhatsApp
  document.getElementById("kirimPesanan").onclick = () => {
    const items = Object.values(cart);
    const nama = document.getElementById("namaPemesan").value.trim();
    if(!items.length) return;
    if(!nama){ alert("Isi nama atau nomor meja dulu ya."); return; }
    const total = items.reduce((s,c) => s + c.p*c.qty, 0);
    const baris = items.map(c => `- ${c.n} x${c.qty} = ${rp(c.p*c.qty)}`).join("\n");
    bukaWA(`Halo The Vara Room, saya ingin memesan:\n${baris}\n\nTotal: ${rp(total)}\nAtas nama: ${nama}`);
  };
}

/* ===== Halaman Kontak: form ke WhatsApp ===== */
const tombolKirim = document.getElementById("kirim");
if (tombolKirim) {
  tombolKirim.onclick = () => {
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const isi = document.getElementById("isi").value.trim();
    const out = document.getElementById("pesan");
    if(!nama || !isi){ out.textContent = "Mohon isi nama dan pesan."; return; }
    bukaWA(`Halo The Vara Room, saya ${nama}${email ? " (" + email + ")" : ""}.\n${isi}`);
    out.textContent = "Membuka WhatsApp... tekan kirim di WhatsApp untuk menyelesaikan.";
  };
}

/* ===== Semua halaman: tahun di footer ===== */
document.getElementById("tahun").textContent = new Date().getFullYear();
