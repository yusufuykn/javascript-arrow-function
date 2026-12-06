const sayiAl = (id) => {
  const deger = document.getElementById(id).value;
  return deger === "" ? NaN : Number(deger);
};

const yuvarla = (x) => Number(x.toFixed(2));

const yazdir = (id, satirlar) => {
  document.getElementById(id).innerHTML = satirlar.join("<br>");
  satirlar.forEach((satir) => console.log(satir));
};

const hataYaz = (id, mesaj) => {
  document.getElementById(id).textContent = mesaj;
  console.log(mesaj);
};

const dolarHesapla = (tl, kur) => tl / kur;

document.getElementById("s1-btn").addEventListener("click", () => {
  const para = sayiAl("s1-para");
  const kur = sayiAl("s1-kur");

  if (isNaN(para) || isNaN(kur) || para < 0 || kur <= 0) {
    hataYaz("s1-sonuc", "Lütfen geçerli sayılar giriniz.");
    return;
  }

  yazdir("s1-sonuc", [
    `Para: ${para} TL`,
    `Dolar kuru: ${kur} TL`,
    `Sonuç: ${yuvarla(dolarHesapla(para, kur))} Dolar`,
  ]);
});

const kdvliFiyatHesapla = (fiyat, kdv) => fiyat + (fiyat * kdv) / 100;

document.getElementById("s2-btn").addEventListener("click", () => {
  const fiyat = sayiAl("s2-fiyat");
  const kdv = sayiAl("s2-kdv");

  if (isNaN(fiyat) || isNaN(kdv) || fiyat < 0 || kdv < 0) {
    hataYaz("s2-sonuc", "Lütfen geçerli sayılar giriniz.");
    return;
  }

  yazdir("s2-sonuc", [
    `Ürün fiyatı: ${fiyat} TL`,
    `KDV oranı: %${kdv}`,
    `KDV dahil fiyat: ${yuvarla(kdvliFiyatHesapla(fiyat, kdv))} TL`,
  ]);
});

const indirimHesapla = (fiyat, oran) => {
  const indirimMiktari = (fiyat * oran) / 100;
  return { indirimMiktari, odenecek: fiyat - indirimMiktari };
};

document.getElementById("s3-btn").addEventListener("click", () => {
  const fiyat = sayiAl("s3-fiyat");
  const oran = sayiAl("s3-indirim");

  if (isNaN(fiyat) || isNaN(oran) || fiyat < 0 || oran < 0 || oran > 100) {
    hataYaz("s3-sonuc", "Lütfen geçerli sayılar giriniz (indirim oranı 0-100 arasında olmalı).");
    return;
  }

  const sonuc = indirimHesapla(fiyat, oran);

  yazdir("s3-sonuc", [
    `Ürün fiyatı: ${fiyat} TL`,
    `İndirim oranı: %${oran}`,
    `İndirim miktarı: ${yuvarla(sonuc.indirimMiktari)} TL`,
    `Ödenecek tutar: ${yuvarla(sonuc.odenecek)} TL`,
  ]);
});

const yakitMaliyetiHesapla = (mesafe, tuketim, litreFiyati) =>
  ((mesafe * tuketim) / 100) * litreFiyati;

document.getElementById("s4-btn").addEventListener("click", () => {
  const mesafe = sayiAl("s4-mesafe");
  const tuketim = sayiAl("s4-tuketim");
  const fiyat = sayiAl("s4-fiyat");

  if (isNaN(mesafe) || isNaN(tuketim) || isNaN(fiyat) || mesafe < 0 || tuketim < 0 || fiyat < 0) {
    hataYaz("s4-sonuc", "Lütfen geçerli sayılar giriniz.");
    return;
  }

  const yakitIhtiyaci = (mesafe * tuketim) / 100;

  yazdir("s4-sonuc", [
    `Mesafe: ${mesafe} km`,
    `Tüketim: ${tuketim} litre / 100 km`,
    `Yakıt fiyatı: ${fiyat} TL`,
    `Yakıt ihtiyacı: ${yuvarla(yakitIhtiyaci)} litre`,
    `Toplam maliyet: ${yuvarla(yakitMaliyetiHesapla(mesafe, tuketim, fiyat))} TL`,
  ]);
});

const faturaHesapla = (kwh, birimFiyat) => kwh * birimFiyat;

document.getElementById("s5-btn").addEventListener("click", () => {
  const kwh = sayiAl("s5-kwh");
  const ucret = sayiAl("s5-ucret");

  if (isNaN(kwh) || isNaN(ucret) || kwh < 0 || ucret < 0) {
    hataYaz("s5-sonuc", "Lütfen geçerli sayılar giriniz.");
    return;
  }

  const mesaj = kwh > 250 ? "Yüksek elektrik tüketimi!" : "Elektrik tüketiminiz normal.";

  yazdir("s5-sonuc", [
    `Tüketim: ${kwh} kWh`,
    `1 kWh ücreti: ${ucret} TL`,
    `Toplam elektrik ücreti: ${yuvarla(faturaHesapla(kwh, ucret))} TL`,
    mesaj,
  ]);
});

const kargoHesapla = (sepet) => {
  if (sepet >= 1000) return 0;
  if (sepet >= 500) return 50;
  return 100;
};

document.getElementById("s6-btn").addEventListener("click", () => {
  const sepet = sayiAl("s6-sepet");

  if (isNaN(sepet) || sepet < 0) {
    hataYaz("s6-sonuc", "Lütfen geçerli bir sepet tutarı giriniz.");
    return;
  }

  const kargo = kargoHesapla(sepet);

  yazdir("s6-sonuc", [
    `Sepet tutarı: ${sepet} TL`,
    `Kargo ücreti: ${kargo === 0 ? "Ücretsiz" : kargo + " TL"}`,
    `Kargo dahil toplam tutar: ${yuvarla(sepet + kargo)} TL`,
  ]);
});

const otoparkUcretiHesapla = (saat) => {
  if (saat <= 2) return 50;
  if (saat <= 5) return 100;
  if (saat <= 10) return 150;
  return 200;
};

document.getElementById("s7-btn").addEventListener("click", () => {
  const saat = sayiAl("s7-saat");

  if (isNaN(saat) || saat < 0) {
    hataYaz("s7-sonuc", "Lütfen geçerli bir süre giriniz.");
    return;
  }

  yazdir("s7-sonuc", [
    `Otoparkta kalınan süre: ${saat} saat`,
    `Ödenecek tutar: ${otoparkUcretiHesapla(saat)} TL`,
  ]);
});

const kalanInternetHesapla = (paket, kullanilan) => Math.max(0, paket - kullanilan);

const kullanimDurumuBelirle = (paket, kullanilan) => {
  const yuzde = (kullanilan / paket) * 100;
  if (yuzde >= 100) return "İnternet paketiniz tükendi.";
  if (yuzde >= 80) return "Paketiniz bitmek üzere.";
  return "İnternet kullanımınız normal.";
};

document.getElementById("s8-btn").addEventListener("click", () => {
  const paket = sayiAl("s8-paket");
  const kullanilan = sayiAl("s8-kullanilan");

  if (isNaN(paket) || isNaN(kullanilan) || paket <= 0 || kullanilan < 0) {
    hataYaz("s8-sonuc", "Lütfen geçerli sayılar giriniz.");
    return;
  }

  yazdir("s8-sonuc", [
    `Aylık paket: ${paket} GB`,
    `Kullanılan: ${kullanilan} GB`,
    `Kalan internet: ${yuvarla(kalanInternetHesapla(paket, kullanilan))} GB`,
    kullanimDurumuBelirle(paket, kullanilan),
  ]);
});

const taksiUcretiHesapla = (km) => {
  const ucret = 40 + km * 25;
  return ucret < 120 ? 120 : ucret;
};

document.getElementById("s9-btn").addEventListener("click", () => {
  const km = sayiAl("s9-mesafe");

  if (isNaN(km) || km < 0) {
    hataYaz("s9-sonuc", "Lütfen geçerli bir mesafe giriniz.");
    return;
  }

  yazdir("s9-sonuc", [
    `Gidilen mesafe: ${km} km`,
    `Hesaplanan ücret: ${yuvarla(taksiUcretiHesapla(km))} TL`,
  ]);
});

const bahsisHesapla = (hesap, oran) => (hesap * oran) / 100;
const toplamHesapla = (hesap, bahsis) => hesap + bahsis;
const kisiBasiHesapla = (toplam, kisi) => toplam / kisi;

document.getElementById("s10-btn").addEventListener("click", () => {
  const hesap = sayiAl("s10-hesap");
  const oran = sayiAl("s10-bahsis");
  const kisi = sayiAl("s10-kisi");

  if (isNaN(hesap) || isNaN(oran) || isNaN(kisi) || hesap < 0 || oran < 0) {
    hataYaz("s10-sonuc", "Lütfen geçerli sayılar giriniz.");
    return;
  }

  if (kisi <= 0) {
    hataYaz("s10-sonuc", "Kişi sayısı 0 veya negatif olamaz. Lütfen geçerli bir kişi sayısı giriniz.");
    return;
  }

  const bahsis = bahsisHesapla(hesap, oran);
  const toplam = toplamHesapla(hesap, bahsis);
  const kisiBasi = kisiBasiHesapla(toplam, kisi);

  yazdir("s10-sonuc", [
    `Hesap: ${hesap} TL`,
    `Bahşiş: %${oran}`,
    `Kişi sayısı: ${kisi}`,
    `Bahşiş tutarı: ${yuvarla(bahsis)} TL`,
    `Toplam hesap: ${yuvarla(toplam)} TL`,
    `Kişi başına: ${yuvarla(kisiBasi)} TL`,
  ]);
});
