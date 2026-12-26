/* Oyun kataloğu. Yeni oyun eklemek için:
   1) Oyunu oyun/<id>/ klasörüne koy (yayinla.sh kaynak klasörden kopyalar).
   2) Kart çizimini resim/sahne-<id>.webp olarak ekle (16:9).
   3) Aşağıya bir kayıt ekle.
      "populer": 1 en popüler. En küçük sayılı 4 oyun üstte ada olarak görünür.
      "ada": oyunun ada çizimi (arkası saydam, resim/ada-<id>.webp). Yoksa oyun yalnız aşağıdaki kartlarda çıkar.
      "renk": kartın rengi. */
window.OYUNLAR = [
  {
    id: 'bicak-sirti',
    populer: 4,
    ada: 'resim/ada-bicak-sirti.webp',
    renk: '#8fb4ff',
    ad: 'Bıçak Sırtı',
    kisa: 'Kayan bloğu tam zamanında durdur, kuleyi hedefe kadar yükselt.',
    uzun: 'Blok kulenin üstüne gelince dokun; taşan kısım kesilip düşer. Kusursuz yerleştir, kuleni genişlet, seviyeleri geç, rütbeni yükselt.',
    tur: 'Beceri',
    etiketler: ['3B', 'Beceri', 'Tek dokunuş'],
    kapak: 'resim/sahne-bicak-sirti.webp',
    yol: 'oyun/bicak-sirti/',
    tarih: '2026-12-12'
  },
  {
    id: '3d-simulator',
    populer: 3,
    ada: 'resim/ada-3d-simulator.webp',
    renk: '#ffcb3d',
    ad: '3D Simülatör',
    kisa: 'Gece otoyolunda trafiğe çarpmadan hedef kilometreye ulaş.',
    uzun: 'Şerit değiştir, gazı ve freni kendin ayarla, 250 km/sa’e kadar hızlan. Seviyeler, rakip modu, görevler ve 999 karakterlik dükkân seni bekliyor.',
    tur: 'Yarış',
    etiketler: ['3B', 'Yarış', 'Telefonda da'],
    kapak: 'resim/sahne-3d-simulator.webp',
    yol: 'oyun/3d-simulator/',
    tarih: '2026-12-12'
  },
  {
    id: 'hamsi-adasi',
    populer: 2,
    ada: 'resim/ada-hamsi-adasi.webp',
    renk: '#5ccbea',
    ad: 'Hamsi Adası',
    kisa: 'Fırtınada düştüğün adada balık tut, feneri yak ve kurtul.',
    uzun: 'Arabanla iskeleye sür, tekneyle açıl. Fırtına seni fenerin söndüğü bir adaya atıyor. Olta ile balık tut, lira biriktir, alet takas et, sandalla açıl ve deniz fenerini yeniden yak.',
    tur: 'Macera',
    etiketler: ['3B', 'Macera', 'Balık tutma'],
    kapak: 'resim/sahne-hamsi-adasi.webp',
    yol: 'oyun/hamsi-adasi/',
    tarih: '2026-12-19'
  },
  {
    id: 'savasci-arenasi',
    populer: 1,
    ada: 'resim/ada-savasci-arenasi.webp',
    renk: '#ff9a6b',
    ad: 'Savaşçı Arenası 3D',
    kisa: 'Kılıcın, kalkanın ve süper gücünle robot savaşçıları yen, şampiyon ol.',
    uzun: 'Enerji kılıcını savur, plazma tüfeğiyle nişan al, kalkanınla korun. Beş arenayı geç, her bölümde yeni bir güç seç, sonsuz modda rekorunu kır.',
    tur: 'Aksiyon',
    etiketler: ['3B', 'Aksiyon', 'Telefonda da'],
    kapak: 'resim/sahne-savasci-arenasi.webp',
    yol: 'oyun/savasci-arenasi/',
    tarih: '2026-12-26'
  }
];
