window.BOLGE_TOPRAK = (function () {
  var PROFIL = {
    DK: {ad:"Doğu Karadeniz (Asidik Kuşak)",bunye:"Asit Orman / Podzolik",ph:5.1,ec:0.35,kirec:0.8,om:2.8,n:0.14,p:4.2,k:32,fe:5.5,zn:0.8,mn:12,cu:0.9,b:0.55},
    BK: {ad:"Batı / Orta Karadeniz",bunye:"Killi-Tınlı",ph:6.6,ec:0.5,kirec:4.5,om:2.2,n:0.12,p:4.8,k:38,fe:4.0,zn:0.65,mn:9,cu:0.7,b:0.6},
    MR: {ad:"Marmara (Doğu ve Güney Marmara)",bunye:"Tınlı",ph:7.1,ec:0.55,kirec:6.5,om:1.9,n:0.11,p:5.5,k:42,fe:3.8,zn:0.6,mn:8,cu:0.7,b:0.65},
    TR: {ad:"Trakya / Ergene Havzası",bunye:"Vertisol / Kara Kepir",ph:7.2,ec:0.6,kirec:5.5,om:1.7,n:0.10,p:5.2,k:44,fe:3.5,zn:0.55,mn:8,cu:0.6,b:0.6},
    EG: {ad:"Ege Bölgesi (Alüvyal / Akdeniz Kuşağı)",bunye:"Alüvyal",ph:7.6,ec:0.75,kirec:11.5,om:1.6,n:0.10,p:5.8,k:46,fe:3.0,zn:0.55,mn:7,cu:0.6,b:0.55},
    AK: {ad:"Akdeniz Bölgesi (Terra Rossa / Kireçli)",bunye:"Kırmızı Akdeniz / Terra Rossa",ph:7.8,ec:0.85,kirec:18.5,om:1.5,n:0.09,p:5.5,k:48,fe:2.3,zn:0.5,mn:6,cu:0.5,b:0.65},
    IA: {ad:"İç Anadolu (Bozkır Kuşağı)",bunye:"Kahverengi Bozkır",ph:7.9,ec:0.9,kirec:19.0,om:1.3,n:0.08,p:4.2,k:58,fe:2.4,zn:0.42,mn:6,cu:0.5,b:0.7},
    VL: {ad:"Kapadokya Volkanik / Tüflü Kuşak",bunye:"Volkanik / Kumlu-Tüflü",ph:7.3,ec:0.5,kirec:4.0,om:1.1,n:0.08,p:4.5,k:42,fe:3.2,zn:0.48,mn:7,cu:0.5,b:0.55},
    GD: {ad:"Güneydoğu Anadolu (GAP Kuşağı)",bunye:"Kahverengi Bozkır",ph:8.0,ec:0.85,kirec:22.0,om:1.1,n:0.07,p:3.8,k:62,fe:2.1,zn:0.38,mn:5.5,cu:0.5,b:0.75},
    DA: {ad:"Doğu Anadolu (Yüksek Plato)",bunye:"Kahverengi Bozkır",ph:7.6,ec:0.65,kirec:12.5,om:1.8,n:0.10,p:3.9,k:54,fe:3.1,zn:0.48,mn:7,cu:0.5,b:0.65},
    CZ: {ad:"Kuzeydoğu Anadolu (Erzurum-Kars Platosu)",bunye:"Çernezyom",ph:6.9,ec:0.45,kirec:3.5,om:2.9,n:0.15,p:4.4,k:52,fe:4.2,zn:0.65,mn:9,cu:0.7,b:0.65},
    AL: {ad:"Verimli Delta / Akarsu Ovası",bunye:"Alüvyal",ph:7.5,ec:0.7,kirec:10.0,om:1.9,n:0.11,p:6.0,k:45,fe:3.1,zn:0.55,mn:7.5,cu:0.6,b:0.6},
    CR: {ad:"Kapalı Havza (Tuzlu-Alkali Riski)",bunye:"Çorak / Tuzlu-Alkali",ph:8.2,ec:1.9,kirec:24.0,om:1.1,n:0.08,p:4.0,k:60,fe:2.0,zn:0.4,mn:5,cu:0.4,b:0.9}
  };

  var IL_MAP = {
    "Adana":"AK","Adıyaman":"GD","Afyonkarahisar":"EG","Ağrı":"DA","Aksaray":"IA","Amasya":"BK",
    "Ankara":"IA","Antalya":"AK","Ardahan":"CZ","Artvin":"DK","Aydın":"EG","Balıkesir":"MR",
    "Bartın":"BK","Batman":"GD","Bayburt":"BK","Bilecik":"MR","Bingöl":"DA","Bitlis":"DA",
    "Bolu":"BK","Burdur":"AK","Bursa":"MR","Çanakkale":"MR","Çankırı":"IA","Çorum":"BK",
    "Denizli":"EG","Diyarbakır":"GD","Düzce":"BK","Edirne":"TR","Elazığ":"DA","Erzincan":"DA",
    "Erzurum":"CZ","Eskişehir":"IA","Gaziantep":"GD","Giresun":"DK","Gümüşhane":"BK","Hakkari":"DA",
    "Hatay":"AK","Iğdır":"DA","Isparta":"AK","İstanbul":"MR","İzmir":"EG","Kahramanmaraş":"AK",
    "Karabük":"BK","Karaman":"IA","Kars":"CZ","Kastamonu":"BK","Kayseri":"IA","Kırıkkale":"IA",
    "Kırklareli":"TR","Kırşehir":"IA","Kilis":"GD","Kocaeli":"MR","Konya":"IA","Kütahya":"EG",
    "Malatya":"DA","Manisa":"EG","Mardin":"GD","Mersin":"AK","Muğla":"EG","Muş":"DA",
    "Nevşehir":"VL","Niğde":"IA","Ordu":"DK","Osmaniye":"AK","Rize":"DK","Sakarya":"MR",
    "Samsun":"BK","Siirt":"GD","Sinop":"BK","Sivas":"IA","Şanlıurfa":"GD","Şırnak":"GD",
    "Tekirdağ":"TR","Tokat":"BK","Trabzon":"DK","Tunceli":"DA","Uşak":"EG","Van":"DA",
    "Yalova":"MR","Yozgat":"IA","Zonguldak":"BK"
  };

  var ILCE_OZEL = {
    "Samsun:Bafra":"AL","Samsun:Çarşamba":"AL","Samsun:Terme":"AL",
    "Adana:Seyhan":"AL","Adana:Yüreğir":"AL","Adana:Ceyhan":"AL","Adana:Karataş":"AL","Mersin:Tarsus":"AL",
    "Aydın:Söke":"AL","Aydın:Nazilli":"AL","Aydın:Efeler":"AL","İzmir:Menemen":"AL","İzmir:Ödemiş":"AL","İzmir:Torbalı":"AL",
    "Manisa:Salihli":"AL","Manisa:Turgutlu":"AL","Manisa:Akhisar":"AL","Manisa:Saruhanlı":"AL",
    "Bursa:Karacabey":"AL","Bursa:Mustafakemalpaşa":"AL","Bursa:Yenişehir":"AL",
    "Sakarya:Adapazarı":"AL","Sakarya:Pamukova":"AL","Sakarya:Geyve":"AL","Sakarya:Akyazı":"AL",
    "Konya:Karapınar":"CR","Konya:Cihanbeyli":"CR","Konya:Kulu":"CR","Konya:Ereğli":"CR",
    "Ankara:Şereflikoçhisar":"CR","Aksaray:Eskil":"CR","Iğdır:Merkez":"CR","Iğdır:Aralık":"CR",
    "Niğde:Bor":"VL","Niğde:Çiftlik":"VL","Kayseri:Develi":"VL","Kayseri:Ürgüp":"VL"
  };

  function norm(s) {
    return String(s || "").toLocaleLowerCase("tr-TR")
      .replace(/ı/g,"i").replace(/ğ/g,"g").replace(/ü/g,"u")
      .replace(/ş/g,"s").replace(/ö/g,"o").replace(/ç/g,"c");
  }

  function bul(il, ilce, bolge) {
    var key = ILCE_OZEL[il + ":" + ilce] || IL_MAP[il] || "IA";
    var base = PROFIL[key] || PROFIL.IA;
    var r = Object.assign({}, base, {kaynak: il + (ilce ? " / " + ilce : "") + " (" + base.ad + ")"});
    var b = norm(bolge);
    if (b) {
      if (b.indexOf("ova") >= 0 || b.indexOf("dere") >= 0 || b.indexOf("aluv") >= 0) {
        r.bunye = "Alüvyal"; r.om = Math.max(r.om, 1.9); r.kaynak += " · Ova/Alüvyal uyarlaması";
      } else if (b.indexOf("corak") >= 0 || b.indexOf("tuz") >= 0) {
        r.bunye = "Çorak / Tuzlu-Alkali"; r.ec = Math.max(r.ec, 1.9); r.ph = Math.max(r.ph, 8.1); r.kaynak += " · Çorak/Tuzlu uyarlaması";
      } else if (b.indexOf("kum") >= 0 || b.indexOf("tuf") >= 0) {
        r.bunye = "Kumlu"; r.om = Math.min(r.om, 1.2); r.kaynak += " · Kumlu/Hafif toprak uyarlaması";
      } else if (b.indexOf("kirec") >= 0 || b.indexOf("kirac") >= 0) {
        r.kirec = Math.max(r.kirec, 18); r.ph = Math.max(r.ph, 7.9); r.om = Math.min(r.om, 1.3); r.kaynak += " · Kıraç/Kireçli uyarlaması";
      } else if (b.indexOf("kepir") >= 0 || b.indexOf("kil") >= 0) {
        r.bunye = "Vertisol / Kara Kepir"; r.kaynak += " · Ağır Killi/Kepir uyarlaması";
      } else if (b.indexOf("kirmizi") >= 0) {
        r.bunye = "Kırmızı Akdeniz / Terra Rossa"; r.kirec = Math.max(r.kirec, 16); r.kaynak += " · Kırmızı Toprak uyarlaması";
      } else if (b.indexOf("yamac") >= 0 || b.indexOf("bayir") >= 0 || b.indexOf("tas") >= 0) {
        r.bunye = "Kolüvyal"; r.kaynak += " · Yamaç/Kolüvyal uyarlaması";
      }
    }
    return r;
  }

  return { bul: bul };
})();
