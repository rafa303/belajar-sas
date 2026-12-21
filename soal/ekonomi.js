window.SAS_QUESTIONS = window.SAS_QUESTIONS || {};
window.SAS_QUESTIONS['ekonomi'] = [
  {
    no: 1,
    level: 'C5',
    type: 'pg',
    stem: 'Diketahui data perekonomian Negara Kertanegara pada tahun 2025 (dalam triliun rupiah) sebagai berikut:\n- Konsumsi rumah tangga: Rp420 triliun\n- Pengeluaran investasi swasta: Rp185 triliun\n- Belanja pemerintah: Rp210 triliun\n- Ekspor barang dan jasa: Rp140 triliun\n- Impor barang dan jasa: Rp115 triliun\n- Pendapatan sewa tanah: Rp60 triliun\n- Bunga modal: Rp45 triliun\n- Laba usaha: Rp130 triliun\n\nBerdasarkan data tersebut, besarnya pendapatan nasional Negara Kertanegara jika dihitung menggunakan metode pengeluaran adalah ....',
    options: [
      'Rp790 triliun',
      'Rp815 triliun',
      'Rp840 triliun',
      'Rp900 triliun'
    ],
    answer: 2,
    explanation: 'Diketahui (Variabel Metode Pengeluaran):\n- C (Consumption / Konsumsi rumah tangga) = Rp420 triliun\n- I (Investment / Investasi swasta) = Rp185 triliun\n- G (Government / Belanja pemerintah) = Rp210 triliun\n- X (eXport / Ekspor) = Rp140 triliun\n- M (iMport / Impor) = Rp115 triliun\n(Variabel pengecoh metode pendapatan: r = Rp60 T, i = Rp45 T, p = Rp130 T tidak dipakai)\n\nDitanya: Y (Pendapatan Nasional metode pengeluaran)\nRumus: Y = C + I + G + (X - M)\nPerhitungan:\nY = 420 + 185 + 210 + (140 - 115)\nY = 815 + 25 = Rp840 triliun.\n\nOpsi A salah karena mengurangi (X - M) dari C + I + G (815 - 25 = 790). Opsi B salah karena mengabaikan (X - M). Opsi D salah karena ikut menjumlahkan r (sewa tanah Rp60 T).'
  },
  {
    no: 2,
    level: 'C4',
    type: 'pg',
    stem: 'Perhatikan kondisi aktivitas faktor produksi di Negara Z berikut ini:\n1. Banyak perusahaan multinasional asing mendirikan pabrik dan memperoleh laba besar di dalam wilayah Negara Z.\n2. Sebagian besar tenaga kerja ahli di sektor pertambangan dan teknologi Negara Z berasal dari luar negeri yang mengirim pendapatannya ke negara asal.\n3. Investasi serta tenaga kerja warga Negara Z yang beroperasi di luar negeri jumlahnya masih sangat terbatas.\n\nBerdasarkan kondisi tersebut, analisis hubungan antara Produk Domestik Bruto (PDB) dan Produk Nasional Bruto (PNB) Negara Z yang paling tepat adalah ....',
    options: [
      'PDB lebih besar daripada PNB karena pendapatan faktor produksi warga asing di dalam negeri melampaui pendapatan warga Negara Z di luar negeri',
      'PNB lebih besar daripada PDB karena seluruh produksi perusahaan asing di dalam negeri dihitung sebagai bagian dari pendapatan nasional bruto',
      'PDB dan PNB bernilai sama besar karena aliran pendapatan faktor produksi antarnegara saling meniadakan dalam neraca nasional',
      'PNB lebih besar daripada PDB karena faktor produksi tenaga kerja asing di dalam negeri selalu menambah nilai pendapatan neto luar negeri'
    ],
    answer: 0,
    explanation: 'Diketahui (Variabel Hubungan PDB & PNB):\n- PDB (Produk Domestik Bruto) = nilai produksi seluruh pihak di dalam wilayah Negara Z\n- F_LN (Pendapatan faktor WNI di luar negeri) = sangat terbatas (kecil)\n- F_DN (Pendapatan faktor WNA di dalam negeri) = sangat besar (banyak perusahaan & tenaga ahli asing)\n- PFLN (Pendapatan Faktor Neto Luar Negeri) = F_LN - F_DN < 0 (bernilai negatif)\n\nDitanya: Perbandingan PNB terhadap PDB\nRumus: PNB = PDB + PFLN = PDB + (F_LN - F_DN)\nAnalisis:\nKarena F_DN > F_LN, maka PFLN bernilai negatif, sehingga PNB < PDB (atau PDB > PNB). Opsi B, C, dan D salah karena menyimpulkan PNB lebih besar atau sama dengan PDB.'
  },
  {
    no: 3,
    level: 'C5',
    type: 'pg',
    stem: 'Diketahui data komponen pendapatan nasional suatu negara pada tahun tertentu (dalam triliun rupiah):\n- Produk Domestik Bruto (PDB): Rp4.200\n- Pendapatan warga negara asing di dalam negeri: Rp480\n- Pendapatan warga negara di luar negeri: Rp330\n- Penyusutan barang modal: Rp250\n- Pajak tidak langsung: Rp310\n- Subsidi pemerintah: Rp90\n\nBerdasarkan data tersebut, besarnya Net National Income (NNI) negara tersebut adalah ....',
    options: [
      'Rp3.400 triliun',
      'Rp3.490 triliun',
      'Rp3.880 triliun',
      'Rp3.580 triliun'
    ],
    answer: 3,
    explanation: 'Diketahui (dalam triliun rupiah):\n- PDB (Produk Domestik Bruto) = Rp4.200\n- F_DN (Pendapatan WNA di dalam negeri) = Rp480\n- F_LN (Pendapatan WNI di luar negeri) = Rp330\n- D (Depresiasi / Penyusutan) = Rp250\n- T_tl (Pajak tidak langsung) = Rp310\n- S (Subsidi pemerintah) = Rp90\n\nDitanya: NNI (Net National Income)\nRumus & Perhitungan:\n1. PNB = PDB + F_LN - F_DN = 4.200 + 330 - 480 = Rp4.050 triliun.\n2. NNP = PNB - D = 4.050 - 250 = Rp3.800 triliun.\n3. NNI = NNP - T_tl + S = 3.800 - 310 + 90 = Rp3.580 triliun.\n\nOpsi A salah karena mengurangkan S (- 90). Opsi B salah karena mengabaikan S. Opsi C salah karena menukar F_DN dan F_LN.'
  },
  {
    no: 4,
    level: 'C4',
    type: 'pg',
    stem: 'Dalam sebuah forum diskusi ekonomi, seorang pengamat menyatakan: "Pertumbuhan PDB Negara X tahun ini mencapai 7%, sehingga hal tersebut otomatis membuktikan bahwa seluruh rakyat Negara X hidup lebih makmur dan sejahtera dibandingkan tahun lalu."\n\nEvaluasi yang paling tepat terhadap kesimpulan pengamat tersebut adalah ....',
    options: [
      'kesimpulan sudah tepat karena kenaikan PDB berarti setiap warga negara menerima kenaikan pendapatan dalam persentase yang sama',
      'kesimpulan kurang tepat karena PDB hanya mengukur nilai output agregat tanpa mencerminkan pemerataan distribusi pendapatan maupun laju pertumbuhan penduduk',
      'kesimpulan sudah tepat karena peningkatan PDB secara langsung menghilangkan kesenjangan ekonomi antara sektor industri dan sektor pertanian',
      'kesimpulan kurang tepat karena PDB hanya menghitung nilai produksi barang konsumsi rumah tangga tanpa memasukkan belanja pemerintah'
    ],
    answer: 1,
    explanation: 'Kenaikan PDB agregat belum tentu menjamin pemerataan kesejahteraan seluruh rakyat. Apabila pertumbuhan PDB didominasi sektor tertentu yang hanya dinikmati kelompok berpendapatan tinggi, atau jika laju pertumbuhan penduduk dan inflasi lebih tinggi, kesejahteraan rata-rata masyarakat tidak otomatis meningkat merata. Opsi A dan C salah karena PDB tidak mengukur pemerataan. Opsi D salah karena PDB mencakup seluruh komponen pengeluaran termasuk belanja pemerintah.'
  },
  {
    no: 5,
    level: 'C5',
    type: 'pg',
    stem: 'Perhatikan data PDB dan jumlah penduduk dua negara pada tahun 2025 berikut ini:\n- Negara Aruna: PDB = USD 360 miliar | Jumlah penduduk = 60 juta jiwa\n- Negara Baruna: PDB = USD 540 miliar | Jumlah penduduk = 120 juta jiwa\n\nBerdasarkan data tersebut, analisis perbandingan pendapatan per kapita kedua negara yang paling tepat adalah ....',
    options: [
      'pendapatan per kapita Negara Aruna (USD 6.000) lebih tinggi USD 1.500 daripada Negara Baruna (USD 4.500), meskipun total PDB Negara Baruna lebih besar',
      'pendapatan per kapita Negara Baruna lebih tinggi daripada Negara Aruna karena total nilai PDB Negara Baruna unggul sebesar USD 180 miliar',
      'tingkat kemakmuran rata-rata penduduk kedua negara setara karena sama-sama menghasilkan rasio pendapatan per kapita sebesar USD 5.000 per jiwa',
      'pendapatan per kapita Negara Aruna hanya mencapai USD 4.500 per jiwa sehingga tertinggal USD 1.500 dari Negara Baruna'
    ],
    answer: 0,
    explanation: 'Diketahui:\n- Negara Aruna: PDB_A = USD 360 miliar (360.000 juta), Pop_A (Jumlah penduduk) = 60 juta jiwa\n- Negara Baruna: PDB_B = USD 540 miliar (540.000 juta), Pop_B (Jumlah penduduk) = 120 juta jiwa\n\nDitanya: Perbandingan Pendapatan Per Kapita (PPK)\nRumus: PPK = PDB / Pop (Jumlah Penduduk)\nPerhitungan:\n- PPK_Aruna = 360.000 juta / 60 juta = USD 6.000 per jiwa\n- PPK_Baruna = 540.000 juta / 120 juta = USD 4.500 per jiwa\n- Selisih = PPK_Aruna - PPK_Baruna = 6.000 - 4.500 = USD 1.500 per jiwa.\n\nMeskipun PDB_Baruna lebih besar, Pop_Baruna dua kali lipat lebih banyak sehingga PPK_Baruna lebih rendah. Opsi B, C, dan D tidak sesuai dengan hasil perhitungan.'
  },
  {
    no: 6,
    level: 'C3',
    type: 'pg',
    stem: 'Untuk menghindari terjadinya penghitungan ganda (double counting) atas bahan baku yang diolah secara bertahap dari sektor pertanian hingga menjadi produk jadi di industri tekstil, badan statistik menjumlahkan seluruh nilai tambah (value added) yang diciptakan oleh setiap unit produksi di berbagai sektor lapangan usaha dalam satu tahun.\n\nMetode penghitungan pendapatan nasional yang sesuai dengan karakteristik tersebut adalah ....',
    options: [
      'pendekatan pendapatan',
      'pendekatan pengeluaran',
      'pendekatan produksi',
      'pendekatan distribusi'
    ],
    answer: 2,
    explanation: 'Pendekatan produksi menghitung pendapatan nasional dengan cara menjumlahkan nilai tambah (value added) dari seluruh sektor ekonomi (pertanian, pertambangan, industri, jasa, dll.) untuk mencegah penghitungan ganda. Pendekatan pendapatan menjumlahkan balas jasa faktor produksi (sewa, upah, bunga, laba), pendekatan pengeluaran menjumlahkan C + I + G + (X - M), sedangkan pendekatan distribusi bukan istilah baku metode penghitungan pendapatan nasional.'
  },
  {
    no: 7,
    level: 'C4',
    type: 'pg',
    stem: 'Berikut adalah data Produk Domestik Bruto (PDB) Riil Negara Nusa dalam tiga tahun terakhir:\n- Tahun 2023: Rp1.250 triliun\n- Tahun 2024: Rp1.325 triliun\n- Tahun 2025: Rp1.431 triliun\n\nBerdasarkan data tersebut, laju pertumbuhan ekonomi Negara Nusa pada tahun 2025 adalah ....',
    options: [
      '6,0%',
      '8,0%',
      '7,4%',
      '14,5%'
    ],
    answer: 1,
    explanation: 'Diketahui:\n- PDB_2023 = Rp1.250 triliun (pengecoh tahun 2023)\n- PDB_(t-1) = PDB Riil 2024 = Rp1.325 triliun\n- PDB_t = PDB Riil 2025 = Rp1.431 triliun\n\nDitanya: g (Laju Pertumbuhan Ekonomi tahun 2025)\nRumus: g = ((PDB_t - PDB_(t-1)) / PDB_(t-1)) x 100%\nPerhitungan:\ng = ((1.431 - 1.325) / 1.325) x 100%\ng = (106 / 1.325) x 100% = 8,0%.\n\nOpsi A (6,0%) adalah pertumbuhan tahun 2024. Opsi C (7,4%) salah karena membagi dengan PDB_t (106 / 1.431). Opsi D (14,5%) adalah pertumbuhan kumulatif 2023 ke 2025.'
  },
  {
    no: 8,
    level: 'C4',
    type: 'pg',
    stem: 'Perhatikan pernyataan indikator kondisi ekonomi dan sosial suatu negara berikut ini:\n1. PDB riil meningkat rata-rata 5,4% per tahun selama lima tahun terakhir.\n2. Struktur ekonomi bergeser dari sektor agraris tradisional menuju sektor industri pengolahan dan jasa bernilai tambah tinggi.\n3. Indeks Pembangunan Manusia (IPM) membaik seiring meningkatnya angka harapan hidup dan rata-rata lama sekolah.\n4. Volume produksi barang tambang meningkat tajam akibat lonjakan permintaan ekspor.\n5. Angka kemiskinan menurun dan ketimpangan distribusi pendapatan antardaerah semakin mengecil.\n\nIndikator yang mencerminkan terjadinya pembangunan ekonomi ditunjukkan oleh nomor ....',
    options: [
      '1, 2, dan 4',
      '1, 3, dan 4',
      '2, 4, dan 5',
      '2, 3, dan 5'
    ],
    answer: 3,
    explanation: 'Pembangunan ekonomi tidak hanya mengukur kenaikan output (pertumbuhan ekonomi seperti nomor 1 dan 4), tetapi menekankan perubahan kualitatif dan struktural: transformasi struktur ekonomi (2), peningkatan kualitas hidup dan IPM (3), serta pemerataan pendapatan dan penurunan kemiskinan (5). Opsi A, B, dan C memasukkan indikator pertumbuhan ekonomi murni (1 atau 4).'
  },
  {
    no: 9,
    level: 'C4',
    type: 'pg',
    stem: 'Di wilayah X, kawasan pusat kota memiliki akses pendidikan tinggi, layanan kesehatan modern, perbankan yang lengkap, serta jaringan internet berkecepatan tinggi. Sebaliknya, kawasan pedalaman di wilayah yang sama masih kekurangan tenaga guru, jalan utama sering terputus, dan petani kesulitan memperoleh kredit usaha formal sehingga penghasilan mereka tertinggal jauh dari pekerja perkotaan.\n\nFaktor utama penyebab kesenjangan ekonomi berdasarkan kasus tersebut adalah ....',
    options: [
      'tingginya tingkat konsumsi rumah tangga di wilayah pedalaman akibat pola hidup konsumtif',
      'kesamaan tingkat upah minimum di seluruh sektor ekonomi antara kota dan pedalaman',
      'ketimpangan pembangunan infrastruktur, akses pendidikan, dan kesempatan memperoleh modal usaha',
      'kelebihan pasokan tenaga kerja terdidik di daerah pedalaman yang tidak terserap industri'
    ],
    answer: 2,
    explanation: 'Kasus tersebut memperlihatkan ketimpangan struktural berupa tidak meratanya infrastruktur dasar (jalan, internet), kualitas sumber daya manusia (pendidikan, kesehatan), dan akses pembiayaan formal. Opsi A, B, dan D bertentangan dengan fakta dalam kasus (wilayah pedalaman justru kekurangan fasilitas dan akses modal).'
  },
  {
    no: 10,
    level: 'C4',
    type: 'pg',
    stem: 'Data badan statistik menunjukkan bahwa Provinsi P memiliki Koefisien Gini sebesar 0,29, sedangkan Provinsi Q memiliki Koefisien Gini sebesar 0,52.\n\nPernyataan yang paling tepat mengenai makna nilai Koefisien Gini kedua provinsi tersebut adalah ....',
    options: [
      'Provinsi Q mengalami ketimpangan distribusi pendapatan kategori tinggi, sedangkan distribusi pendapatan di Provinsi P tergolong merata dengan ketimpangan rendah',
      'Provinsi P mengalami ketimpangan distribusi pendapatan lebih parah daripada Provinsi Q karena nilainya mendekati nol',
      'kedua provinsi mengalami pemerataan pendapatan sempurna karena nilai Koefisien Gini berada di antara 0 dan 1',
      'Provinsi Q memiliki pendapatan per kapita lebih tinggi dibandingkan Provinsi P karena nilai Koefisien Gini-nya lebih besar'
    ],
    answer: 0,
    explanation: 'Koefisien Gini bernilai 0 (pemerataan sempurna) hingga 1 (ketimpangan sempurna). Kategori umum: < 0,4 = ketimpangan rendah; 0,4–0,5 = ketimpangan sedang; > 0,5 = ketimpangan tinggi. Jadi 0,52 pada Provinsi Q menunjukkan ketimpangan tinggi, sedangkan 0,29 pada Provinsi P menunjukkan ketimpangan rendah. Opsi B terbalik, opsi C keliru mengartikan rentang 0-1, dan opsi D keliru karena Gini mengukur ketimpangan, bukan besarnya pendapatan per kapita.'
  },
  {
    no: 11,
    level: 'C3',
    type: 'pg',
    stem: 'Diketahui standar garis kemiskinan di Kabupaten Harapan adalah Rp620.000 per kapita per bulan. Keluarga Pak Damar terdiri atas 4 anggota keluarga dengan total penghasilan seluruh keluarga sebesar Rp2.100.000 per bulan.\n\nBerdasarkan perbandingan pendapatan keluarga tersebut dengan garis kemiskinan daerah, kondisi keluarga Pak Damar termasuk dalam kategori ....',
    options: [
      'kemiskinan relatif',
      'kemiskinan absolut',
      'kemiskinan kultural',
      'kemiskinan musiman'
    ],
    answer: 1,
    explanation: 'Diketahui:\n- GK (Garis Kemiskinan daerah) = Rp620.000 per kapita/bulan\n- Y_kel (Total penghasilan keluarga) = Rp2.100.000/bulan\n- n (Jumlah anggota keluarga) = 4 orang\n\nDitanya: Kategori kondisi keluarga Pak Damar\nRumus: PPK_kel (Pendapatan Per Kapita keluarga) = Y_kel / n\nPerhitungan:\nPPK_kel = Rp2.100.000 / 4 = Rp525.000 per orang/bulan.\nKarena PPK_kel (Rp525.000) < GK (Rp620.000), keluarga ini belum mampu memenuhi kebutuhan dasar minimum -> Kemiskinan Absolut.\n\nKemiskinan relatif membandingkan dengan rata-rata masyarakat sekitar, kultural terkait sikap/budaya, dan musiman terkait perubahan musim.'
  },
  {
    no: 12,
    level: 'C4',
    type: 'pg',
    stem: 'Mayoritas nelayan tradisional di Desa Pesisir Indah masih hidup di bawah garis kemiskinan. Pendapatan mereka rendah karena menggunakan perahu kecil berdaya jelajah terbatas, terjerat utang kepada tengkulak dengan harga jual ikan yang ditekan, serta menjual hasil tangkapan dalam bentuk ikan mentah yang mudah membusuk tanpa pengolahan.\n\nProgram pemberdayaan ekonomi yang paling tepat untuk mengatasi masalah kemiskinan pada kasus tersebut adalah ....',
    options: [
      'memberikan bantuan tunai konsumtif setiap bulan tanpa mengubah sistem penangkapan dan pemasaran hasil laut',
      'melarang nelayan tradisional melaut dan mengalihkan seluruh warga bekerja di sektor pertambangan',
      'menerapkan pajak tinggi bagi pembeli ikan segar di pasar daerah agar harga ikan otomatis naik',
      'membentuk koperasi nelayan untuk akses modal alat tangkap modern, pelatihan pengolahan ikan bernilai tambah, dan pemasaran langsung'
    ],
    answer: 3,
    explanation: 'Akar masalah pada kasus adalah keterbatasan alat tangkap, ketergantungan pada tengkulak, dan ketiadaan pengolahan pascatangkap. Koperasi nelayan memutus ketergantungan modal pada tengkulak dan memperbaiki akses pasar, sedangkan pelatihan pengolahan meningkatkan nilai tambah dan daya simpan produk. Opsi A bersifat jangka pendek dan tidak menyelesaikan akar masalah, opsi B tidak realistis dan menghilangkan mata pencaharian lokal, opsi C justru menekan permintaan.'
  },
  {
    no: 13,
    level: 'C4',
    type: 'pg',
    stem: 'Desa Lembah Sunyi merupakan daerah terpencil di pegunungan yang memiliki potensi hasil pertanian hortikultura berkualitas baik. Namun, sebagian besar warganya masih miskin karena akses jalan menuju pasar kabupaten rusak parah, pasokan listrik belum stabil, serta fasilitas sekolah dan puskesmas masih sangat minim.\n\nStrategi kebijakan yang paling tepat dan berkelanjutan untuk menanggulangi kemiskinan di desa tersebut adalah ....',
    options: [
      'membagikan paket sembako secara rutin sepanjang tahun tanpa memperbaiki kondisi jalan dan fasilitas desa',
      'memindahkan seluruh warga desa secara bertahap ke kota besar agar lebih dekat dengan pusat perbelanjaan',
      'membangun infrastruktur dasar seperti jalan akses dan listrik yang terintegrasi dengan peningkatan layanan pendidikan serta kesehatan',
      'menghentikan seluruh aktivitas pertanian warga dan menggantinya dengan pembangunan hotel mewah di pegunungan'
    ],
    answer: 2,
    explanation: 'Kemiskinan di daerah terpencil pada kasus ini disebabkan oleh keterisolasian fisik dan rendahnya dukungan layanan dasar SDM. Pembangunan infrastruktur konektivitas (jalan dan listrik) membuka akses pasar bagi produk hortikultura, sementara peningkatan pendidikan dan kesehatan memperkuat kualitas SDM agar pertumbuhan ekonomi desa berkelanjutan. Opsi A hanya bantuan sementara, opsi B memicu urbanisasi dan masalah sosial baru, opsi D tidak sesuai potensi lokal.'
  },
  {
    no: 14,
    level: 'C3',
    type: 'pg',
    stem: 'Perkembangan teknologi informasi mendorong hadirnya berbagai layanan keuangan digital (fintech) seperti dompet digital dan pinjaman daring berizin di samping layanan perbankan konvensional.\n\nKarakteristik utama yang membedakan layanan keuangan digital (fintech) murni dengan layanan perbankan konvensional tradisional adalah ....',
    options: [
      'transaksi dilakukan secara daring melalui aplikasi atau platform elektronik tanpa bergantung pada kantor cabang fisik dan tatap muka',
      'layanan keuangan digital tidak memiliki aturan perlindungan konsumen dan sepenuhnya beroperasi di luar pengawasan otoritas keuangan',
      'perbankan konvensional hanya melayani transaksi tunai di loket teller dan tidak pernah menggunakan jaringan internet',
      'layanan keuangan digital hanya dapat digunakan untuk menyimpan uang kertas secara fisik tanpa fitur pembayaran nontunai'
    ],
    answer: 0,
    explanation: 'Ciri khas layanan keuangan digital (fintech) adalah pemanfaatan teknologi digital berbasis aplikasi/internet yang memungkinkan transaksi, verifikasi, dan akses layanan keuangan jarak jauh tanpa kehadiran kantor cabang fisik. Opsi B salah karena fintech legal diawasi BI dan OJK. Opsi C salah karena bank konvensional kini juga memiliki layanan digital. Opsi D bertentangan dengan fungsi utama fintech yang berbasis nontunai/elektronik.'
  },
  {
    no: 15,
    level: 'C3',
    type: 'pg',
    stem: 'Dalam statistik ketenagakerjaan Indonesia, terdapat kelompok penduduk berusia kerja (15 tahun ke atas) yang aktif dalam kegiatan ekonomi, baik yang sudah bekerja, punya pekerjaan namun sementara tidak bekerja, maupun yang sedang aktif mencari pekerjaan dan siap menerima pekerjaan.\n\nIstilah ketenagakerjaan yang tepat untuk menggambarkan kelompok penduduk tersebut adalah ....',
    options: [
      'bukan angkatan kerja',
      'angkatan kerja',
      'kesempatan kerja',
      'tenaga kerja terserap'
    ],
    answer: 1,
    explanation: 'Angkatan kerja (labor force) adalah penduduk usia kerja (15 tahun ke atas) yang bekerja, memiliki pekerjaan tetapi sementara tidak bekerja, dan pengangguran (sedang mencari kerja/mempersiapkan usaha/merasa tidak mungkin dapat kerja/sudah punya kerja tapi belum mulai). Bukan angkatan kerja meliputi pelajar, ibu rumah tangga, dan pensiunan. Kesempatan kerja adalah jumlah lowongan/permintaan tenaga kerja, sedangkan tenaga kerja terserap hanya mencakup yang sudah bekerja.'
  },
  {
    no: 16,
    level: 'C3',
    type: 'pg',
    stem: 'Seorang lulusan harus menempuh pendidikan formal di perguruan tinggi serta program profesi khusus selama bertahun-tahun agar memperoleh keahlian teoretis dan sertifikasi resmi sebelum menjalankan tugasnya, seperti dokter spesialis, apoteker, akuntan publik, dan insinyur sipil.\n\nBerdasarkan kualifikasinya, profesi-profesi tersebut termasuk dalam klasifikasi ....',
    options: [
      'tenaga kerja tidak terdidik',
      'tenaga kerja terlatih',
      'tenaga kerja jasmani',
      'tenaga kerja terdidik'
    ],
    answer: 3,
    explanation: 'Tenaga kerja terdidik (skilled/educated labor) adalah tenaga kerja yang memperoleh keahlian melalui pendidikan formal di sekolah maupun perguruan tinggi, seperti dokter, akuntan, insinyur, dan guru. Tenaga kerja terlatih memperoleh keahlian melalui pelatihan/kursus atau pengalaman kerja (misalnya sopir, penjahit, montir), sedangkan tenaga kerja tidak terdidik dan tidak terlatih mengandalkan tenaga fisik tanpa keahlian khusus (misalnya kuli angkut).'
  },
  {
    no: 17,
    level: 'C5',
    type: 'pg',
    stem: 'Diketahui data ketenagakerjaan Kabupaten Sejahtera pada tahun 2025 adalah sebagai berikut:\n- Jumlah penduduk total: 800.000 jiwa\n- Penduduk usia kerja (15 tahun ke atas): 500.000 jiwa\n- Jumlah angkatan kerja: 360.000 jiwa\n- Jumlah penduduk yang bekerja: 333.000 jiwa\n\nBerdasarkan data tersebut, besarnya Tingkat Partisipasi Angkatan Kerja (TPAK) di Kabupaten Sejahtera adalah ....',
    options: [
      '45,0%',
      '66,6%',
      '72,0%',
      '92,5%'
    ],
    answer: 2,
    explanation: 'Diketahui:\n- P_total (Total penduduk) = 800.000 jiwa (pengecoh)\n- UK (Penduduk Usia Kerja) = 500.000 jiwa\n- AK (Angkatan Kerja) = 360.000 jiwa\n- B (Penduduk Bekerja) = 333.000 jiwa (pengecoh)\n\nDitanya: TPAK (Tingkat Partisipasi Angkatan Kerja)\nRumus: TPAK = (AK / UK) x 100%\nPerhitungan:\nTPAK = (360.000 / 500.000) x 100% = 72,0%.\n\nOpsi A (45,0%) keliru karena membagi AK dengan P_total (360.000 / 800.000). Opsi B (66,6%) keliru karena membagi B dengan UK (333.000 / 500.000). Opsi D (92,5%) adalah tingkat kesempatan kerja (B / AK).'
  },
  {
    no: 18,
    level: 'C3',
    type: 'pg',
    stem: 'Sebuah pabrik komponen elektronik mengganti lini perakitan manual dengan lengan robot otomatis berbasis komputer untuk meningkatkan efisiensi produksi. Akibatnya, puluhan operator perakitan manual diberhentikan karena keahlian mereka tidak sesuai dengan pengoperasian mesin otomatis baru tersebut.\n\nJenis pengangguran yang terjadi pada ilustrasi tersebut adalah ....',
    options: [
      'pengangguran musiman',
      'pengangguran teknologis',
      'pengangguran friksional',
      'pengangguran siklikal'
    ],
    answer: 1,
    explanation: 'Pengangguran teknologis terjadi ketika tenaga kerja manusia digantikan oleh kemajuan teknologi, mesin modern, atau otomatisasi sehingga keterampilan pekerja lama tidak lagi dibutuhkan. Pengangguran musiman disebabkan pergantian musim, friksional disebabkan masa transisi mencari kerja baru, dan siklikal disebabkan resesi atau penurunan siklus ekonomi.'
  },
  {
    no: 19,
    level: 'C3',
    type: 'pg',
    stem: 'Tingginya angka pengangguran dalam jangka panjang tidak hanya merugikan pekerja secara individu, tetapi juga menekan kondisi keuangan negara (APBN).\n\nDampak negatif langsung tingginya angka pengangguran terhadap keuangan negara adalah ....',
    options: [
      'penerimaan negara dari pajak penghasilan dan pajak konsumsi menurun, sementara belanja bantuan sosial cenderung meningkat',
      'cadangan devisa negara otomatis meningkat tajam karena berkurangnya konsumsi barang impor oleh masyarakat',
      'penerimaan pajak penghasilan meningkat karena perusahaan tidak lagi menanggung beban gaji karyawan',
      'anggaran pembangunan infrastruktur selalu mengalami surplus karena tidak perlu membayar gaji pegawai swasta'
    ],
    answer: 0,
    explanation: 'Ketika banyak penduduk menganggur, jumlah wajib pajak berpenghasilan berkurang sehingga penerimaan PPh turun, dan melemahnya daya beli menurunkan penerimaan PPN. Di sisi lain, pemerintah harus menambah anggaran jaring pengaman sosial/subsidi sehingga menekan APBN. Opsi B, C, dan D salah karena bertentangan dengan mekanisme fiskal negara.'
  },
  {
    no: 20,
    level: 'C3',
    type: 'pg',
    stem: 'Pemerintah mengoptimalkan portal bursa kerja digital nasional yang memuat informasi lowongan kerja dari berbagai perusahaan secara real-time, lengkap dengan kualifikasi yang dibutuhkan dan lokasi penempatan, sehingga pencari kerja baru dapat lebih cepat menemukan perusahaan yang sesuai.\n\nOptimalisasi sistem informasi pasar kerja tersebut paling efektif digunakan untuk menanggulangi jenis pengangguran ....',
    options: [
      'pengangguran musiman',
      'pengangguran terselubung',
      'pengangguran siklikal',
      'pengangguran friksional'
    ],
    answer: 3,
    explanation: 'Pengangguran friksional timbul karena kesenjangan informasi di pasar kerja atau masa tunggu pencari kerja untuk mendapatkan pekerjaan yang sesuai dengan minat dan kualifikasinya. Bursa kerja digital mempercepat pertemuan antara pencari kerja dan penyedia lowongan sehingga mengurangi pengangguran friksional. Jenis lain membutuhkan solusi berbeda seperti penciptaan lapangan kerja saat resesi (siklikal) atau diversifikasi pekerjaan luar musim (musiman).'
  },
  {
    no: 21,
    level: 'C5',
    type: 'pg',
    stem: 'Statistik ketenagakerjaan Kota Harmoni pada tahun 2025 mencatat data sebagai berikut:\n- Total jumlah penduduk: 1.200.000 jiwa\n- Penduduk usia kerja: 800.000 jiwa\n- Jumlah angkatan kerja: 600.000 jiwa\n- Jumlah penduduk yang bekerja: 558.000 jiwa\n\nBerdasarkan data tersebut, Tingkat Pengangguran Terbuka (TPT) Kota Harmoni adalah ....',
    options: [
      '3,50%',
      '5,25%',
      '7,00%',
      '7,53%'
    ],
    answer: 2,
    explanation: 'Diketahui:\n- P_total (Total penduduk) = 1.200.000 jiwa (pengecoh)\n- UK (Penduduk Usia Kerja) = 800.000 jiwa (pengecoh)\n- AK (Angkatan Kerja) = 600.000 jiwa\n- B (Penduduk Bekerja) = 558.000 jiwa\n\nDitanya: TPT (Tingkat Pengangguran Terbuka)\nRumus:\n1. P (Jumlah Penganggur) = AK - B\n2. TPT = (P / AK) x 100%\nPerhitungan:\n1. P = 600.000 - 558.000 = 42.000 jiwa\n2. TPT = (42.000 / 600.000) x 100% = 7,00%.\n\nOpsi A (3,50%) salah karena membagi dengan P_total (1.200.000). Opsi B (5,25%) salah karena membagi dengan UK (800.000). Opsi D (7,53%) salah karena membagi dengan B (558.000).'
  },
  {
    no: 22,
    level: 'C3',
    type: 'pg',
    stem: 'Di sebuah sentra kerajinan batik tulis, besarnya imbalan yang diterima setiap pengrajin tidak dihitung berdasarkan lama jam hadir di bengkel kerja, melainkan dihitung secara langsung dari banyaknya helai kain batik yang berhasil diselesaikan dan lolos pemeriksaan mutu.\n\nNama sistem pengupahan yang diterapkan pada sentra kerajinan tersebut adalah ....',
    options: [
      'sistem upah satuan (hasil)',
      'sistem upah menurut waktu',
      'sistem upah borongan',
      'sistem upah indeks biaya hidup'
    ],
    answer: 0,
    explanation: 'Sistem upah satuan (upah menurut hasil) menetapkan besarnya upah pekerja berdasarkan jumlah unit produk yang berhasil dikerjakan. Sistem upah menurut waktu menghitung upah berdasarkan jam/hari/bulan kerja, sistem upah borongan membayar berdasarkan kesepakatan penyelesaian satu paket pekerjaan keseluruhan, sedangkan sistem upah indeks menyesuaikan upah dengan perubahan biaya hidup.'
  },
  {
    no: 23,
    level: 'C4',
    type: 'pg',
    stem: 'Konveksi Karya Mandiri menerapkan sistem upah satuan dengan ketentuan sebagai berikut:\n- Upah dasar sebesar Rp18.000 untuk setiap potong kemeja yang lolos pemeriksaan kualitas (QC).\n- Apabila pekerja mampu menghasilkan lebih dari 150 potong yang lolos QC dalam sebulan, setiap potong kelebihan di atas 150 potong diberikan bonus tambahan Rp4.000 per potong (menjadi Rp22.000 per potong).\n- Produk cacat yang tidak lolos QC tidak dihitung dalam pembayaran upah.\n\nPada bulan Oktober, Rani menjahit sebanyak 185 potong kemeja, namun 5 potong di antaranya dinyatakan tidak lolos QC. Besar upah yang diterima Rani pada bulan Oktober adalah ....',
    options: [
      'Rp3.240.000',
      'Rp3.360.000',
      'Rp3.470.000',
      'Rp3.960.000'
    ],
    answer: 1,
    explanation: 'Diketahui (Variabel Upah Satuan):\n- Q_total (Total jahitan) = 185 potong\n- Q_cacat (Gagal QC) = 5 potong\n- Q_target (Batas standar) = 150 potong\n- U_dasar (Tarif per potong) = Rp18.000\n- B_bonus (Tambahan per potong di atas target) = Rp4.000 -> Tarif bonus = Rp22.000\n\nDitanya: W_total (Total upah diterima)\nPerhitungan:\n1. Q_lolos (Lolos QC) = Q_total - Q_cacat = 185 - 5 = 180 potong\n2. Q_lebih (Kelebihan di atas target) = Q_lolos - Q_target = 180 - 150 = 30 potong\n3. W_dasar = Q_target x U_dasar = 150 x Rp18.000 = Rp2.700.000\n4. W_lebih = Q_lebih x (U_dasar + B_bonus) = 30 x Rp22.000 = Rp660.000\n5. W_total = W_dasar + W_lebih = Rp2.700.000 + Rp660.000 = Rp3.360.000.\n\nOpsi A mengabaikan bonus (180 x 18.000). Opsi C menghitung 5 potong cacat. Opsi D memberi tarif Rp22.000 untuk semua 180 potong.'
  },
  {
    no: 24,
    level: 'C3',
    type: 'pg',
    stem: 'Meskipun sudah menabung untuk rencana liburan akhir tahun, Pak Hendra selalu menyisihkan sejumlah uang tunai di rekening darurat yang mudah dicairkan sewaktu-waktu. Ia melakukannya khusus untuk mengantisipasi kejadian tak terduga seperti biaya perawatan rumah sakit mendadak atau perbaikan kendaraan yang rusak di perjalanan.\n\nBerdasarkan teori permintaan uang John Maynard Keynes, perilaku Pak Hendra tersebut mencerminkan ....',
    options: [
      'motif transaksi (transaction motive)',
      'motif spekulasi (speculative motive)',
      'motif investasi produktif (investment motive)',
      'motif berjaga-jaga (precautionary motive)'
    ],
    answer: 3,
    explanation: 'Menurut Keynes, ada tiga motif masyarakat memegang uang: (1) motif transaksi untuk pembayaran kebutuhan rutin sehari-hari, (2) motif berjaga-jaga untuk menghadapi kebutuhan mendesak dan ketidakpastian di masa depan (seperti sakit atau kerusakan tak terduga), dan (3) motif spekulasi untuk memperoleh keuntungan dari perubahan harga aset/surat berharga. Perilaku Pak Hendra jelas merupakan motif berjaga-jaga.'
  },
  {
    no: 25,
    level: 'C5',
    type: 'pg',
    stem: 'Diketahui kondisi perekonomian suatu negara menurut persamaan kuantitas uang Irving Fisher pada dua periode berbeda:\n- Tahun 1: Jumlah uang beredar (M) = Rp400 miliar, kecepatan peredaran uang (V) = 6 kali, dan volume transaksi barang/jasa (T) = 300 juta unit.\n- Tahun 2: Jumlah uang beredar (M) meningkat menjadi Rp450 miliar, kecepatan peredaran uang (V) meningkat menjadi 8 kali, dan volume transaksi barang/jasa (T) naik menjadi 360 juta unit.\n\nBerdasarkan data tersebut, perubahan tingkat harga umum (P) dari Tahun 1 ke Tahun 2 adalah ....',
    options: [
      'turun dari Rp10.000 menjadi Rp8.000 atau mengalami deflasi sebesar 20%',
      'naik dari Rp8.000 menjadi Rp10.000 atau mengalami inflasi sebesar 25%',
      'tetap bertahan di angka Rp8.000 karena kenaikan uang beredar diimbangi kenaikan transaksi',
      'naik dari Rp6.000 menjadi Rp9.000 atau mengalami inflasi sebesar 50%'
    ],
    answer: 1,
    explanation: 'Diketahui (Variabel Teori Kuantitas Uang Irving Fisher):\n- Tahun 1: M1 (Jumlah uang beredar) = Rp400 miliar, V1 (Kecepatan peredaran) = 6, T1 (Volume transaksi) = 300 juta unit\n- Tahun 2: M2 = Rp450 miliar, V2 = 8, T2 = 360 juta unit\n\nDitanya: Perubahan P (Tingkat harga umum) dari Tahun 1 ke Tahun 2\nRumus: M x V = P x T  ->  P = (M x V) / T\nPerhitungan:\n- P1 = (M1 x V1) / T1 = (400.000.000.000 x 6) / 300.000.000 = Rp8.000\n- P2 = (M2 x V2) / T2 = (450.000.000.000 x 8) / 360.000.000 = Rp10.000\n- Persentase kenaikan P = ((P2 - P1) / P1) x 100% = ((10.000 - 8.000) / 8.000) x 100% = 25% (inflasi 25%).'
  },
  {
    no: 26,
    level: 'C4',
    type: 'pgk',
    stem: 'Perhatikan lima pernyataan mengenai konsep PDB, PNB, NNP, PI, dan distribusi pendapatan berikut ini:\n1. PDB menjumlahkan seluruh nilai barang dan jasa akhir yang dihasilkan di dalam batas wilayah suatu negara, termasuk oleh perusahaan milik warga negara asing di negara tersebut.\n2. Apabila pendapatan faktor produksi warga negara asing di dalam negeri lebih besar daripada pendapatan warga negara sendiri di luar negeri, maka nilai PNB akan lebih kecil daripada PDB.\n3. Net National Product (NNP) diperoleh dengan menambahkan pembayaran transfer pemerintah ke dalam nilai PNB.\n4. Nilai Personal Income (PI) selalu lebih kecil daripada Disposable Income (DI) karena DI masih harus dikurangi iuran jaminan sosial.\n5. PDB yang tinggi tidak otomatis menunjukkan pemerataan kesejahteraan karena bersifat agregat dan tidak menggambarkan sebaran pendapatan antarkelompok masyarakat.\n\nPilih TIGA pernyataan yang benar mengenai konsep pendapatan nasional tersebut!',
    options: [
      'PDB menjumlahkan seluruh nilai barang dan jasa akhir yang dihasilkan di dalam batas wilayah suatu negara, termasuk oleh perusahaan milik warga negara asing di negara tersebut',
      'Apabila pendapatan faktor produksi warga negara asing di dalam negeri lebih besar daripada pendapatan warga negara sendiri di luar negeri, maka nilai PNB akan lebih kecil daripada PDB',
      'Net National Product (NNP) diperoleh dengan menambahkan pembayaran transfer pemerintah ke dalam nilai PNB',
      'Nilai Personal Income (PI) selalu lebih kecil daripada Disposable Income (DI) karena DI masih harus dikurangi iuran jaminan sosial',
      'PDB yang tinggi tidak otomatis menunjukkan pemerataan kesejahteraan karena bersifat agregat dan tidak menggambarkan sebaran pendapatan antarkelompok masyarakat'
    ],
    answers: [0, 1, 4],
    explanation: 'Pernyataan 1, 2, dan 5 benar: PDB berbasis batas teritorial negara; PNB = PDB + (WNI di LN - WNA di DN), sehingga jika WNA di DN > WNI di LN maka PNB < PDB; dan PDB agregat tidak menggambarkan ketimpangan distribusi. Pernyataan 3 salah karena NNP = PNB - penyusutan. Pernyataan 4 salah karena DI = PI - pajak langsung sehingga DI umumnya lebih kecil atau sama dengan PI.'
  },
  {
    no: 27,
    level: 'C5',
    type: 'pgk',
    stem: 'Bacalah wacana ekonomi berikut dengan saksama!\n"Laporan perekonomian Indonesia pada tahun 2025 menunjukkan bahwa laju pertumbuhan PDB nasional masih terjaga di kisaran 5% per tahun, ditopang oleh ekspansi sektor pertambangan hilir, jasa keuangan, dan infrastruktur digital. Namun, sejumlah ekonom mengingatkan adanya kerentanan daya beli pada rumah tangga kelas menengah dan kelompok hampir miskin. Perlambatan industri manufaktur padat karya serta kenaikan biaya hidup perkotaan membuat banyak pekerja informal tidak memiliki jaring pengaman ketika menghadapi guncangan pendapatan, sehingga sebagian rumah tangga rentan berisiko kembali jatuh di bawah garis kemiskinan."\n\nPilih DUA pernyataan analisis yang paling tepat berdasarkan wacana tersebut!',
    options: [
      'Pertumbuhan PDB di kisaran 5% belum sepenuhnya menjamin ketahanan ekonomi seluruh lapisan rumah tangga apabila sektor padat karya mengalami tekanan',
      'Ekspansi sektor bernilai tambah tinggi perlu diimbangi penguatan penciptaan lapangan kerja layak dan perlindungan sosial bagi pekerja informal agar pertumbuhan lebih inklusif',
      'Kenaikan pertumbuhan PDB pada tahun 2025 membuktikan bahwa seluruh rumah tangga kelas menengah telah bebas dari risiko kemiskinan',
      'Perlambatan industri manufaktur padat karya tidak memiliki hubungan sama sekali dengan kerentanan pendapatan masyarakat berpenghasilan menengah ke bawah',
      'Satu-satunya cara mengatasi kerentanan daya beli rumah tangga adalah menghentikan perkembangan infrastruktur digital dan jasa keuangan'
    ],
    answers: [0, 1],
    explanation: 'Berdasarkan wacana, pertumbuhan ekonomi 5% yang ditopang sektor padat modal belum otomatis melindungi daya beli pekerja padat karya/informal. Oleh karena itu, pernyataan 1 dan 2 merupakan analisis yang tepat. Pernyataan 3 bertentangan dengan isi wacana tentang risiko jatuh miskin. Pernyataan 4 menyangkal fakta kausal dalam teks. Pernyataan 5 menarik kesimpulan ekstrem yang tidak logis.'
  },
  {
    no: 28,
    level: 'C5',
    type: 'pgk',
    stem: 'Perhatikan tabel perkembangan Koefisien Gini (Gini Ratio) wilayah nasional, perkotaan, dan perdesaan berikut ini:\nPeriode | Nasional | Perkotaan | Perdesaan\nMaret 2024 | 0,379 | 0,399 | 0,306\nSeptember 2024 | 0,381 | 0,402 | 0,308\nMaret 2025 | 0,375 | 0,395 | 0,302\n\nPilih DUA pernyataan interpretasi data yang paling tepat berdasarkan tabel tersebut!',
    options: [
      'Ketimpangan pengeluaran penduduk di wilayah perkotaan secara konsisten lebih tinggi daripada di wilayah perdesaan pada ketiga periode pengamatan',
      'Pada Maret 2025 terjadi penurunan ketimpangan pengeluaran dibandingkan September 2024 baik di tingkat nasional, perkotaan, maupun perdesaan',
      'Nilai Gini Ratio perdesaan yang berada di kisaran 0,30 menunjukkan bahwa wilayah perdesaan mengalami ketimpangan kategori tinggi',
      'Selisih Gini Ratio antara wilayah perkotaan dan perdesaan pada Maret 2025 adalah sebesar 0,103 poin',
      'Ketimpangan nasional pada September 2024 mengalami perbaikan karena nilainya turun dibandingkan Maret 2024'
    ],
    answers: [0, 1],
    explanation: 'Pernyataan 1 benar karena angka perkotaan (0,399; 0,402; 0,395) selalu di atas perdesaan (0,306; 0,308; 0,302). Pernyataan 2 benar karena dari September 2024 ke Maret 2025 semua wilayah menurun (Nasional 0,381 -> 0,375; Perkotaan 0,402 -> 0,395; Perdesaan 0,308 -> 0,302). Pernyataan 3 salah karena < 0,4 adalah ketimpangan rendah. Pernyataan 4 salah karena selisih Maret 2025 adalah 0,395 - 0,302 = 0,093. Pernyataan 5 salah karena pada September 2024 Gini nasional justru naik dari 0,379 ke 0,381.'
  },
  {
    no: 29,
    level: 'C4',
    type: 'pgk',
    stem: 'Perhatikan lima pernyataan mengenai penyebab dan upaya penyelesaian kemiskinan struktural berikut ini:\n1. Ketimpangan akses terhadap pendidikan berkualitas, layanan kesehatan, dan pembiayaan formal menyebabkan masyarakat miskin sulit keluar dari kemiskinan antargenerasi.\n2. Kebijakan pembangunan yang terpusat di kawasan perkotaan tanpa pemerataan infrastruktur dasar di desa memperparah kemiskinan struktural.\n3. Penyelesaian jangka panjang kemiskinan struktural dapat ditempuh melalui perluasan akses pendidikan vokasi, reformasi akses aset produktif, serta pembiayaan usaha mikro yang inklusif.\n4. Kemiskinan struktural terutama berakar pada sifat malas individu sehingga cukup ditangani dengan pemberian bantuan konsumtif jangka pendek.\n5. Membatasi keterlibatan masyarakat miskin dalam perencanaan pembangunan daerah dapat mempercepat pengentasan kemiskinan struktural.\n\nPilih TIGA pernyataan yang tepat mengenai penyebab dan solusi jangka panjang kemiskinan struktural!',
    options: [
      'Ketimpangan akses terhadap pendidikan berkualitas, layanan kesehatan, dan pembiayaan formal menyebabkan masyarakat miskin sulit keluar dari kemiskinan antargenerasi',
      'Kebijakan pembangunan yang terpusat di kawasan perkotaan tanpa pemerataan infrastruktur dasar di desa memperparah kemiskinan struktural',
      'Penyelesaian jangka panjang kemiskinan struktural dapat ditempuh melalui perluasan akses pendidikan vokasi, reformasi akses aset produktif, serta pembiayaan usaha mikro yang inklusif',
      'Kemiskinan struktural terutama berakar pada sifat malas individu sehingga cukup ditangani dengan pemberian bantuan konsumtif jangka pendek',
      'Membatasi keterlibatan masyarakat miskin dalam perencanaan pembangunan daerah dapat mempercepat pengentasan kemiskinan struktural'
    ],
    answers: [0, 1, 2],
    explanation: 'Kemiskinan struktural muncul akibat ketimpangan sistem, kebijakan, dan akses terhadap sumber daya ekonomi serta layanan dasar (pernyataan 1 dan 2), sehingga solusi jangka panjangnya menuntut pembenahan akses pendidikan, aset produktif, dan pembiayaan inklusif (pernyataan 3). Pernyataan 4 mencampuradukkan dengan kemiskinan kultural dan solusi jangka pendek, sedangkan pernyataan 5 bertentangan dengan prinsip pembangunan partisipatif.'
  },
  {
    no: 30,
    level: 'C4',
    type: 'pgk',
    stem: 'Perhatikan lima pernyataan mengenai konsep dan pengukuran kemiskinan absolut, relatif, dan subjektif berikut ini:\n1. Kemiskinan absolut diukur dengan membandingkan pengeluaran atau pendapatan per kapita terhadap batas garis kemiskinan minimum untuk memenuhi kebutuhan dasar.\n2. Kemiskinan relatif ditentukan dengan membandingkan posisi ekonomi suatu rumah tangga terhadap tingkat pendapatan rata-rata masyarakat di sekitarnya.\n3. Kemiskinan subjektif diukur menggunakan standar global Bank Dunia sebesar USD 2,15 per orang per hari berdasarkan paritas daya beli.\n4. Rumah tangga yang pendapatannya sudah berada di atas garis kemiskinan absolut tidak mungkin lagi mengalami kemiskinan relatif.\n5. Kemiskinan subjektif menilai kondisi kemiskinan berdasarkan persepsi dan penilaian individu itu sendiri terhadap kecukupan kebutuhan hidupnya.\n\nPilih TIGA pernyataan yang benar mengenai indikator pengukuran kemiskinan!',
    options: [
      'Kemiskinan absolut diukur dengan membandingkan pengeluaran atau pendapatan per kapita terhadap batas garis kemiskinan minimum untuk memenuhi kebutuhan dasar',
      'Kemiskinan relatif ditentukan dengan membandingkan posisi ekonomi suatu rumah tangga terhadap tingkat pendapatan rata-rata masyarakat di sekitarnya',
      'Kemiskinan subjektif diukur menggunakan standar global Bank Dunia sebesar USD 2,15 per orang per hari berdasarkan paritas daya beli',
      'Rumah tangga yang pendapatannya sudah berada di atas garis kemiskinan absolut tidak mungkin lagi mengalami kemiskinan relatif',
      'Kemiskinan subjektif menilai kondisi kemiskinan berdasarkan persepsi dan penilaian individu itu sendiri terhadap kecukupan kebutuhan hidupnya'
    ],
    answers: [0, 1, 4],
    explanation: 'Pernyataan 1 (kemiskinan absolut berbasis garis kebutuhan dasar), 2 (kemiskinan relatif berbasis perbandingan ketimpangan dengan rata-rata masyarakat), dan 5 (kemiskinan subjektif berbasis persepsi individu) benar. Pernyataan 3 salah karena standar USD 2,15/hari adalah ukuran kemiskinan ekstrem absolut, bukan subjektif. Pernyataan 4 salah karena meski melampaui batas kebutuhan dasar, seseorang tetap bisa tergolong miskin secara relatif di lingkungan berpendapatan jauh lebih tinggi.'
  },
  {
    no: 31,
    level: 'C3',
    type: 'pgk',
    stem: 'Perhatikan lima contoh aktivitas transaksi jual beli di masyarakat berikut ini:\n1. Sari membeli sepatu olahraga melalui aplikasi lokapasar (marketplace) dan membayar dengan dompet digital sebelum barang dikirim kurir.\n2. Toko bangunan membeli stok bahan baku langsung dari distributor resmi melalui portal pemesanan daring B2B dengan pembayaran transfer elektronik.\n3. Pak Budi membeli sayuran di pasar tradisional dengan tawar-menawar langsung dan membayar tunai kepada penjual.\n4. Rina memesan tiket pertunjukan musik secara daring melalui situs resmi penyelenggara dan menerima e-ticket setelah melunasi tagihan virtual account.\n5. Ibu Ani menitipkan uang tunai kepada tetangganya untuk dibelikan beras di warung kelontong sekitar rumah tanpa perantara aplikasi.\n\nPilih TIGA aktivitas yang termasuk model transaksi e-commerce!',
    options: [
      'Sari membeli sepatu olahraga melalui aplikasi lokapasar (marketplace) dan membayar dengan dompet digital sebelum barang dikirim kurir',
      'Toko bangunan membeli stok bahan baku langsung dari distributor resmi melalui portal pemesanan daring B2B dengan pembayaran transfer elektronik',
      'Pak Budi membeli sayuran di pasar tradisional dengan tawar-menawar langsung dan membayar tunai kepada penjual',
      'Rina memesan tiket pertunjukan musik secara daring melalui situs resmi penyelenggara dan menerima e-ticket setelah melunasi tagihan virtual account',
      'Ibu Ani menitipkan uang tunai kepada tetangganya untuk dibelikan beras di warung kelontong sekitar rumah tanpa perantara aplikasi'
    ],
    answers: [0, 1, 3],
    explanation: 'E-commerce mencakup transaksi jual beli barang atau jasa yang dilakukan melalui jaringan elektronik/internet, baik model C2C/B2C di marketplace (1), B2B melalui portal daring distributor (2), maupun B2C melalui situs web resmi penyedia jasa/tiket (4). Aktivitas 3 dan 5 merupakan transaksi perdagangan konvensional secara tatap muka tanpa sistem elektronik.'
  },
  {
    no: 32,
    level: 'C4',
    type: 'pgk',
    stem: 'Perhatikan lima ilustrasi profil aktivitas penduduk usia kerja (15 tahun ke atas) berikut ini:\n1. Nadia (20 tahun) berstatus mahasiswi penuh waktu yang saat ini fokus kuliah dan tidak sedang bekerja maupun mencari kerja.\n2. Dimas (23 tahun) baru lulus sarjana dan selama dua bulan terakhir aktif melamar serta mengikuti wawancara kerja di berbagai perusahaan.\n3. Ibu Ratna (34 tahun) setiap hari mengurus rumah tangga dan merawat anak-anaknya tanpa bekerja atau mencari pekerjaan.\n4. Pak Joko (42 tahun) bekerja sebagai pengemudi ojek daring rata-rata 30 jam setiap minggu.\n5. Pak Hendra (58 tahun) telah mengambil pensiun dini dari perusahaan dan kini menikmati masa pensiun tanpa berniat bekerja atau mencari pekerjaan lagi.\n\nPilih TIGA profil penduduk yang termasuk kelompok BUKAN angkatan kerja!',
    options: [
      'Nadia (20 tahun) berstatus mahasiswi penuh waktu yang saat ini fokus kuliah dan tidak sedang bekerja maupun mencari kerja',
      'Dimas (23 tahun) baru lulus sarjana dan selama dua bulan terakhir aktif melamar serta mengikuti wawancara kerja di berbagai perusahaan',
      'Ibu Ratna (34 tahun) setiap hari mengurus rumah tangga dan merawat anak-anaknya tanpa bekerja atau mencari pekerjaan',
      'Pak Joko (42 tahun) bekerja sebagai pengemudi ojek daring rata-rata 30 jam setiap minggu',
      'Pak Hendra (58 tahun) telah mengambil pensiun dini dari perusahaan dan kini menikmati masa pensiun tanpa berniat bekerja atau mencari pekerjaan lagi'
    ],
    answers: [0, 2, 4],
    explanation: 'Kelompok bukan angkatan kerja adalah penduduk usia kerja yang kegiatan utamanya bersekolah (Nadia), mengurus rumah tangga (Ibu Ratna), atau penerima pendapatan/pensiunan yang tidak mencari kerja (Pak Hendra). Dimas (sedang mencari kerja/pengangguran terbuka) dan Pak Joko (penduduk bekerja) termasuk kelompok angkatan kerja.'
  },
  {
    no: 33,
    level: 'C3',
    type: 'pgk',
    stem: 'Dalam ilmu ekonomi ketenagakerjaan, jenis pengangguran dapat dikelompokkan berdasarkan faktor penyebabnya dan berdasarkan ciri/lama waktu kerjanya.\nPerhatikan lima jenis pengangguran berikut:\n1. Pengangguran struktural\n2. Pengangguran terselubung\n3. Pengangguran siklikal\n4. Setengah menganggur\n5. Pengangguran friksional\n\nPilih TIGA jenis pengangguran yang diklasifikasikan berdasarkan faktor penyebab utamanya!',
    options: [
      'Pengangguran struktural',
      'Pengangguran terselubung',
      'Pengangguran siklikal',
      'Setengah menganggur',
      'Pengangguran friksional'
    ],
    answers: [0, 2, 4],
    explanation: 'Pengangguran berdasarkan penyebab utamanya meliputi pengangguran struktural (perubahan struktur ekonomi), pengangguran siklikal (fluktuasi/resesi ekonomi), dan pengangguran friksional (masa transisi/kesenjangan informasi kerja), selain pengangguran musiman dan teknologis. Sementara pengangguran terselubung dan setengah menganggur termasuk klasifikasi berdasarkan ciri atau sifat jam kerja/produktivitasnya.'
  },
  {
    no: 34,
    level: 'C4',
    type: 'pgk',
    stem: 'Perhatikan lima pernyataan mengenai mekanisme pengupahan dalam hubungan industrial berikut ini:\n1. Besaran upah yang diterima pekerja ditentukan secara proporsional oleh jumlah unit produk yang berhasil diselesaikan.\n2. Penerapannya mampu memacu produktivitas kuantitas pekerja, tetapi menuntut pengawasan mutu (quality control) yang ketat agar kualitas produk tidak menurun.\n3. Pekerja menerima nominal upah tetap setiap bulan yang sama persis tanpa dipengaruhi berapa pun jumlah output yang dihasilkan.\n4. Imbalan pekerja hanya dibayarkan satu kali pada akhir tahun buku sebesar persentase tertentu dari laba bersih perusahaan.\n5. Mekanisme ini sangat sesuai diterapkan pada bidang pekerjaan yang hasil produksinya mudah diukur per satuan unit, seperti penjahitan garmen atau pengemasan barang.\n\nPilih TIGA pernyataan yang merupakan karakteristik sistem upah satuan!',
    options: [
      'Besaran upah yang diterima pekerja ditentukan secara proporsional oleh jumlah unit produk yang berhasil diselesaikan',
      'Penerapannya mampu memacu produktivitas kuantitas pekerja, tetapi menuntut pengawasan mutu (quality control) yang ketat agar kualitas produk tidak menurun',
      'Pekerja menerima nominal upah tetap setiap bulan yang sama persis tanpa dipengaruhi berapa pun jumlah output yang dihasilkan',
      'Imbalan pekerja hanya dibayarkan satu kali pada akhir tahun buku sebesar persentase tertentu dari laba bersih perusahaan',
      'Mekanisme ini sangat sesuai diterapkan pada bidang pekerjaan yang hasil produksinya mudah diukur per satuan unit, seperti penjahitan garmen atau pengemasan barang'
    ],
    answers: [0, 1, 4],
    explanation: 'Karakteristik sistem upah satuan (hasil) ditunjukkan oleh pernyataan 1 (imbalan mengikuti jumlah unit output), 2 (mendorong kecepatan kerja sehingga perlu kontrol kualitas), dan 5 (cocok untuk pekerjaan dengan output terukur per unit). Pernyataan 3 merupakan ciri upah menurut waktu, sedangkan pernyataan 4 merupakan ciri upah partisipasi atau bonus laba.'
  },
  {
    no: 35,
    level: 'C3',
    type: 'pgk',
    stem: 'Perhatikan lima pernyataan ekonomi berikut ini:\n1. Kenaikan pendapatan masyarakat mendorong peningkatan kebutuhan memegang uang untuk keperluan transaksi dan berjaga-jaga.\n2. Kenaikan tingkat harga barang dan jasa secara umum (inflasi) membuat masyarakat membutuhkan jumlah uang nominal lebih besar untuk membeli barang yang sama.\n3. Perubahan desain gambar dan warna fisik uang kertas baru secara langsung menentukan besarnya permintaan uang riil rumah tangga.\n4. Perubahan tingkat suku bunga tabungan memengaruhi biaya peluang memegang uang tunai sehingga memengaruhi permintaan uang masyarakat.\n5. Jumlah hari libur keagamaan di negara lain secara langsung menentukan tinggi rendahnya permintaan uang di dalam negeri.\n\nPilih TIGA pernyataan yang benar mengenai faktor-faktor yang memengaruhi tinggi rendahnya permintaan uang di masyarakat!',
    options: [
      'Kenaikan pendapatan masyarakat mendorong peningkatan kebutuhan memegang uang untuk keperluan transaksi dan berjaga-jaga',
      'Kenaikan tingkat harga barang dan jasa secara umum (inflasi) membuat masyarakat membutuhkan jumlah uang nominal lebih besar untuk membeli barang yang sama',
      'Perubahan desain gambar dan warna fisik uang kertas baru secara langsung menentukan besarnya permintaan uang riil rumah tangga',
      'Perubahan tingkat suku bunga tabungan memengaruhi biaya peluang memegang uang tunai sehingga memengaruhi permintaan uang masyarakat',
      'Jumlah hari libur keagamaan di negara lain secara langsung menentukan tinggi rendahnya permintaan uang di dalam negeri'
    ],
    answers: [0, 1, 3],
    explanation: 'Faktor utama yang memengaruhi tinggi rendahnya permintaan uang di masyarakat antara lain tingkat pendapatan masyarakat (1), tingkat harga umum/inflasi (2), dan tingkat suku bunga (4). Desain fisik uang kertas (3) dan hari libur negara lain (5) bukan faktor penentu permintaan uang.'
  },
  {
    no: 36,
    level: 'C5',
    type: 'essay',
    stem: 'Diketahui data komponen pendapatan nasional Negara Nusantara pada tahun 2025 (dalam triliun rupiah) sebagai berikut:\n- Produk Nasional Bruto (PNB): Rp5.000\n- Penyusutan barang modal: Rp400\n- Pajak tidak langsung: Rp350\n- Subsidi pemerintah: Rp150\n- Laba ditahan perusahaan: Rp180\n- Pajak perseroan: Rp220\n- Iuran jaminan sosial: Rp100\n- Pembayaran transfer (transfer payment): Rp250\n- Pajak langsung (pajak penghasilan): Rp320\n\nBerdasarkan data tersebut, hitunglah secara runtut:\na) Net National Product (NNP)\nb) Net National Income (NNI)\nc) Personal Income (PI)\nd) Disposable Income (DI)',
    rubric: 'Diketahui (dalam triliun rupiah):\n- PNB = Rp5.000 | D (Penyusutan) = Rp400\n- T_tl (Pajak tidak langsung) = Rp350 | S (Subsidi) = Rp150\n- LD (Laba ditahan) = Rp180 | PP (Pajak perseroan) = Rp220 | IJS (Iuran jaminan sosial) = Rp100\n- TP (Transfer payment) = Rp250 | T_l (Pajak langsung) = Rp320\n\nPedoman Penskoran (Total 100 poin):\na) NNP = PNB - D\n   NNP = 5.000 - 400 = Rp4.600 triliun. (Skor 20)\nb) NNI = NNP - T_tl + S\n   NNI = 4.600 - 350 + 150 = Rp4.400 triliun. (Skor 25)\nc) PI = NNI + TP - (LD + PP + IJS)\n   PI = 4.400 + 250 - (180 + 220 + 100) = 4.650 - 500 = Rp4.150 triliun. (Skor 30)\nd) DI = PI - T_l\n   DI = 4.150 - 320 = Rp3.830 triliun. (Skor 25)'
  },
  {
    no: 37,
    level: 'C4',
    type: 'essay',
    stem: 'Dalam menganalisis ketimpangan distribusi pendapatan suatu negara, ekonom kerap menggunakan dua indikator utama, yaitu Koefisien Gini dan Kriteria Bank Dunia.\n\nAnalisislah perbedaan utama antara Koefisien Gini dan Kriteria Bank Dunia dari segi dasar pengukuran dan rentang kriterianya, serta berikan masing-masing satu contoh kondisi nyata yang diukur oleh kedua indikator tersebut!',
    rubric: 'Kunci jawaban dan pedoman penskoran (Total 100 poin):\n1. Dasar pengukuran Koefisien Gini (Skor 25): Mengukur ketimpangan distribusi pendapatan atau pengeluaran di seluruh populasi secara menyeluruh berdasarkan kurva Lorenz (perbandingan luas area antara garis pemerataan sempurna dan kurva Lorenz terhadap luas total di bawah garis pemerataan).\n2. Rentang nilai & contoh kondisi Koefisien Gini (Skor 25): Nilai 0 (pemerataan sempurna) sampai 1 (ketimpangan sempurna); < 0,4 ketimpangan rendah, 0,4-0,5 ketimpangan sedang, > 0,5 ketimpangan tinggi. Contoh: Negara dengan Gini Ratio 0,54 berarti ketimpangan distribusinya tergolong tinggi karena pendapatan terkonsentrasi pada kelompok kaya.\n3. Dasar pengukuran Kriteria Bank Dunia (Skor 25): Mengukur ketimpangan secara spesifik dengan melihat pangsa (persentase) pendapatan nasional yang diterima oleh kelompok 40% penduduk berpendapatan terendah.\n4. Kategori & contoh kondisi Kriteria Bank Dunia (Skor 25): Pangsa < 12% = ketimpangan tinggi; 12%-17% = ketimpangan sedang; > 17% = ketimpangan rendah. Contoh: Jika kelompok 40% penduduk termiskin hanya menerima 10% dari total pendapatan nasional, ketimpangan dikategorikan tinggi.'
  },
  {
    no: 38,
    level: 'C4',
    type: 'essay',
    stem: 'Sebuah kawasan industri di Provinsi Maju mengalami gelombang pemutusan hubungan kerja (PHK) terhadap ratusan buruh pabrik tekstil karena pabrik beralih menggunakan mesin tenun otomatis serta menurunnya permintaan ekspor. Di sisi lain, ratusan lulusan SMK di wilayah tersebut kesulitan diterima di perusahaan teknologi dan manufaktur modern yang justru kekurangan teknisi terampil karena keterampilan lulusan tidak sesuai dengan kebutuhan industri saat ini.\n\nIdentifikasikan dua jenis pengangguran yang dominan pada kasus tersebut, lalu analisislah minimal tiga alternatif kebijakan komprehensif yang tepat bagi pemerintah untuk mengatasinya!',
    rubric: 'Kunci jawaban dan pedoman penskoran (Total 100 poin):\n1. Identifikasi jenis pengangguran (Skor 25): Pengangguran teknologis (penggantian tenaga kerja dengan mesin otomatis) dan pengangguran struktural (ketidaksesuaian keterampilan lulusan SMK dengan kebutuhan sektor industri modern), serta unsur siklikal akibat penurunan permintaan ekspor.\n2. Alternatif kebijakan komprehensif pemerintah (Skor 75, masing-masing kebijakan 25 poin untuk 3 kebijakan logis dan relevan):\n   - Pelatihan ulang (reskilling/upskilling) melalui Balai Latihan Kerja (BLK) atau program prakerja bagi buruh terdampak PHK agar menguasai pengoperasian mesin otomatis dan keahlian digital.\n   - Revitalisasi pendidikan vokasi (link and match) antara kurikulum SMK dan kebutuhan nyata industri teknologi/manufaktur modern.\n   - Pemberian insentif investasi, dukungan permodalan UMKM, dan penguatan bursa kerja digital (sistem informasi pasar kerja) untuk mempercepat penyerapan tenaga kerja serta menciptakan lapangan kerja baru.'
  },
  {
    no: 39,
    level: 'C5',
    type: 'essay',
    stem: 'Berikut adalah data kependudukan dan ketenagakerjaan dari dua provinsi pada tahun 2025:\n- Provinsi Mahakam: Jumlah penduduk usia kerja = 4.000.000 jiwa | Jumlah angkatan kerja = 2.680.000 jiwa\n- Provinsi Barito: Jumlah penduduk usia kerja = 2.500.000 jiwa | Jumlah angkatan kerja = 1.800.000 jiwa\n\nBerdasarkan data tersebut:\na) Hitunglah Tingkat Partisipasi Angkatan Kerja (TPAK) masing-masing provinsi!\nb) Bandingkan kedua hasil tersebut, tentukan provinsi mana yang memiliki TPAK lebih tinggi, dan jelaskan mengapa kondisi tersebut dapat terjadi meskipun jumlah absolut angkatan kerjanya berbeda!',
    rubric: 'Diketahui:\n- Provinsi Mahakam: UK_M (Usia Kerja) = 4.000.000 jiwa | AK_M (Angkatan Kerja) = 2.680.000 jiwa\n- Provinsi Barito: UK_B (Usia Kerja) = 2.500.000 jiwa | AK_B (Angkatan Kerja) = 1.800.000 jiwa\n\nPedoman Penskoran (Total 100 poin):\na) Rumus TPAK = (AK / UK) x 100%:\n   - TPAK_Mahakam = (2.680.000 / 4.000.000) x 100% = 67,0%. (Skor 30)\n   - TPAK_Barito = (1.800.000 / 2.500.000) x 100% = 72,0%. (Skor 30)\nb) Perbandingan dan analisis (Skor 40):\n   - TPAK_Barito (72,0%) > TPAK_Mahakam (67,0%), selisih 5,0 poin persentase.\n   - Meskipun AK_Mahakam secara absolut lebih besar (2,68 juta vs 1,80 juta), proporsi bukan angkatan kerja di Mahakam (sekolah, rumah tangga, pensiun) lebih besar (33% vs 28%) sehingga rasio TPAK-nya lebih rendah.'
  },
  {
    no: 40,
    level: 'C5',
    type: 'essay',
    stem: 'Dalam perekonomian suatu wilayah pada tahun tertentu tercatat data sebagai berikut:\n- Jumlah uang yang beredar (M) = Rp250 miliar\n- Tingkat harga rata-rata barang dan jasa (P) = Rp50.000 per unit\n- Volume barang dan jasa yang diperdagangkan (T) = 30.000.000 unit\n\nMenggunakan teori kuantitas uang Irving Fisher:\na) Hitunglah kecepatan peredaran uang (Velocity of Money / V) di wilayah tersebut!\nb) Jika bank sentral menambah jumlah uang beredar (M) sebesar 20% menjadi Rp300 miliar sementara V dan T diasumsikan tetap dalam jangka pendek, hitunglah tingkat harga rata-rata (P) yang baru dan jelaskan dampaknya terhadap daya beli masyarakat!',
    rubric: 'Diketahui:\n- M (Jumlah uang beredar awal) = Rp250 miliar\n- P (Tingkat harga rata-rata awal) = Rp50.000/unit\n- T (Volume transaksi) = 30.000.000 unit\n- M_baru (Uang beredar setelah naik 20%) = Rp300 miliar\n\nPedoman Penskoran (Total 100 poin):\na) Rumus Irving Fisher: M x V = P x T  ->  V = (P x T) / M\n   - P x T = Rp50.000 x 30.000.000 = Rp1.500.000.000.000 (Rp1.500 miliar)\n   - V = Rp1.500 miliar / Rp250 miliar = 6 kali. (Skor 40)\nb) Rumus P_baru = (M_baru x V) / T:\n   - P_baru = (Rp300 miliar x 6) / 30.000.000 = Rp1.800 miliar / 30.000.000 = Rp60.000/unit. (Skor 35)\n   - Dampak: P naik 20% (Rp50.000 -> Rp60.000), artinya terjadi inflasi yang menurunkan daya beli riil uang jika pendapatan nominal masyarakat tetap. (Skor 25)'
  }
];
