// NABIZ POLİKLİNİK — tüm sayfaların ortak JavaScript dosyası

// ===== 1) VERİ: bütün sayfalar doktor bilgilerini buradan alır =====
// program: Pzt'den Paz'a 7 gün → P = Poliklinik, N = Nöbet, İ = İzin
const doktorlar = [
  { id: 1, ad: "Uzm. Dr. Elif Arslan", bolum: "Kardiyoloji", unvan: "Kardiyoloji Uzmanı", deneyim: 12, oda: "B Blok, 204",
    hakkinda: "Kalp ritim bozuklukları, hipertansiyon ve koruyucu kardiyoloji alanlarında çalışır.", program: ["P", "P", "N", "P", "P", "İ", "İ"] },
  { id: 2, ad: "Doç. Dr. Murat Kaya", bolum: "Kardiyoloji", unvan: "Girişimsel Kardiyoloji", deneyim: 18, oda: "B Blok, 206",
    hakkinda: "Koroner anjiyografi ve stent uygulamaları konusunda deneyimlidir.", program: ["N", "P", "P", "P", "İ", "İ", "N"] },
  { id: 3, ad: "Uzm. Dr. Zeynep Demir", bolum: "Dahiliye", unvan: "İç Hastalıkları Uzmanı", deneyim: 9, oda: "A Blok, 102",
    hakkinda: "Diyabet, tiroid hastalıkları ve genel check-up muayenelerini yürütür.", program: ["P", "N", "P", "P", "P", "N", "İ"] },
  { id: 4, ad: "Op. Dr. Can Yıldız", bolum: "Göz Hastalıkları", unvan: "Göz Cerrahı", deneyim: 11, oda: "C Blok, 301",
    hakkinda: "Katarakt ameliyatları ve göz tansiyonu tedavisi üzerine çalışır.", program: ["P", "P", "İ", "P", "N", "İ", "İ"] },
  { id: 5, ad: "Uzm. Dr. Burak Çelik", bolum: "Çocuk Sağlığı", unvan: "Çocuk Hastalıkları Uzmanı", deneyim: 8, oda: "A Blok, 110",
    hakkinda: "Bebek ve çocuk takibi, aşılama ve çocukluk çağı enfeksiyonlarıyla ilgilenir.", program: ["İ", "P", "P", "N", "P", "İ", "N"] }
];
const gunler = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const durumlar = { P: "Poliklinik", N: "Nöbet", İ: "İzin" };
const renkler = { P: "p", N: "n", İ: "i" };   // tablo hücresinin CSS sınıfı

// Yardımcı: "Uzm. Dr. Elif Arslan" → "EA"
function basHarf(ad) {
  const isim = ad.split("Dr. ")[1];
  return isim.split(" ").map(k => k[0]).join("");
}

// Yardımcı: adres çubuğundaki ?id=3 değerini okur
function adrestenId() {
  return Number(new URLSearchParams(location.search).get("id"));
}

// ===== 2) LİSTE SAYFASI (index.html) =====
const liste = document.getElementById("liste");
if (liste) {
  function listele(aranan) {
    const sonuc = doktorlar.filter(d => (d.ad + d.bolum).toLocaleLowerCase("tr").includes(aranan.toLocaleLowerCase("tr")));
    const bolumler = [...new Set(sonuc.map(d => d.bolum))];   // tekrarsız bölüm adları
    liste.innerHTML = bolumler.map(b => `
      <h2 class="bolum-baslik">${b}</h2>
      <div class="doktorlar">
        ${sonuc.filter(d => d.bolum === b).map(d => `
          <article class="kutu doktor-kart">
            <div class="avatar">${basHarf(d.ad)}</div>
            <h3>${d.ad}</h3><small>${d.unvan}</small>
            <div><span class="rozet">${d.deneyim} yıl deneyim</span></div>
            <a href="doktor.html?id=${d.id}">Profili Gör →</a>
          </article>`).join("")}
      </div>`).join("") || "<p>Aramanıza uygun doktor bulunamadı.</p>";
  }
  listele("");
  document.getElementById("arama").addEventListener("input", e => listele(e.target.value));
}

// ===== 3) DETAY SAYFASI (doktor.html) =====
const profil = document.getElementById("profil");
if (profil) {
  const d = doktorlar.find(x => x.id === adrestenId()) || doktorlar[0];
  document.title = d.ad + " | Nabız Poliklinik";
  document.getElementById("yol").textContent = "Doktorlar › " + d.bolum + " › " + d.ad;
  document.getElementById("avatar").textContent = basHarf(d.ad);
  document.getElementById("ad").textContent = d.ad;
  document.getElementById("unvan").textContent = d.unvan;
  document.getElementById("bilgi").innerHTML = `
    <li><span>Bölüm</span> ${d.bolum}</li>
    <li><span>Oda</span> ${d.oda}</li>
    <li><span>Deneyim</span> ${d.deneyim} yıl</li>`;
  document.getElementById("hakkinda").textContent = d.hakkinda;
  document.getElementById("saatler").innerHTML = d.program.map((p, i) =>
    `<div class="${renkler[p]}">${gunler[i]}<b>${durumlar[p]}</b></div>`).join("");
  document.getElementById("randevu-link").href = "randevu.html?id=" + d.id;   // veriyi forma taşır
}

// ===== 4) FORM SAYFASI (randevu.html) =====
const form = document.getElementById("randevu-formu");
if (form) {
  // Doktor seçeneklerini doldur, detaydan gelindiyse o doktoru seçili getir
  const secim = document.getElementById("doktor");
  secim.innerHTML += doktorlar.map(d => `<option value="${d.id}">${d.ad} (${d.bolum})</option>`).join("");
  if (adrestenId()) secim.value = adrestenId();

  form.addEventListener("submit", function (e) {
    e.preventDefault();                                   // sayfanın yenilenmesini engelle
    const hatalar = [];
    const ad = form.ad.value.trim();
    const tc = form.tc.value.trim();
    const tel = form.tel.value.trim();
    const eposta = form.eposta.value.trim();
    const tarih = form.tarih.value;
    const doktor = doktorlar.find(d => d.id === Number(secim.value));
    const bugun = new Date().toISOString().slice(0, 10);        // "2026-12-08"
    const gunSira = (new Date(tarih).getDay() + 6) % 7;          // Pzt = 0 ... Paz = 6

    if (ad.length < 3) hatalar.push("Ad Soyad en az 3 karakter olmalı.");
    if (!/^[0-9]{11}$/.test(tc)) hatalar.push("T.C. Kimlik No 11 rakam olmalı.");
    if (!/^0[0-9]{10}$/.test(tel)) hatalar.push("Telefon 0 ile başlayan 11 rakam olmalı.");
    if (eposta && !/^\S+@\S+\.\S+$/.test(eposta)) hatalar.push("E-posta adresi geçersiz.");
    if (!doktor) hatalar.push("Bir doktor seçin.");
    if (!tarih) hatalar.push("Tarih seçin.");
    else if (tarih < bugun) hatalar.push("Geçmiş bir tarih seçilemez.");
    else if (doktor && doktor.program[gunSira] === "İ") hatalar.push(doktor.ad + " o gün izinli, başka bir gün seçin.");
    if (!form.saat.value) hatalar.push("Saat seçin.");
    if (!form.kvkk.checked) hatalar.push("KVKK onayını işaretleyin.");

    const mesaj = document.getElementById("mesaj");
    if (hatalar.length > 0) {
      mesaj.className = "mesaj hata";
      mesaj.innerHTML = hatalar.join("<br>");
      return;
    }

    // Randevuyu tarayıcı hafızasına (localStorage) kaydet → tablo sayfası okuyacak
    const randevular = JSON.parse(localStorage.getItem("randevular")) || [];
    randevular.push({ ad: ad, doktor: doktor.ad, bolum: doktor.bolum, tarih: tarih, saat: form.saat.value });
    localStorage.setItem("randevular", JSON.stringify(randevular));

    mesaj.className = "mesaj basarili";
    mesaj.innerHTML = `✓ Sayın ${ad}, ${doktor.ad} için ${tarih} ${form.saat.value} randevunuz alındı. <a href="cizelge.html">Randevuları gör →</a>`;
    form.reset();
  });
}

// ===== 5) TABLO SAYFASI (cizelge.html) =====
const nobet = document.getElementById("nobet-tablosu");
if (nobet) {
  nobet.innerHTML = doktorlar.map(d => `
    <tr><th>${d.ad}</th>${d.program.map(p => `<td class="${renkler[p]}">${durumlar[p]}</td>`).join("")}</tr>`).join("");

  const randevular = JSON.parse(localStorage.getItem("randevular")) || [];
  document.getElementById("randevu-tablosu").innerHTML = randevular.length
    ? randevular.map((r, i) => `<tr><td>${i + 1}</td><td>${r.ad}</td><td>${r.doktor}</td><td>${r.bolum}</td><td>${r.tarih}</td><td>${r.saat}</td></tr>`).join("")
    : `<tr><td colspan="6">Henüz randevu yok. <a href="randevu.html">Randevu al →</a></td></tr>`;
}
