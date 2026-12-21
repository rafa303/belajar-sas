window.SAS_SUBJECTS = [
  {
    id: 'ekonomi',
    title: 'Ekonomi',
    date: '2026-12-21',
    dayLabel: 'Senin, 21 Desember',
    session: 'Sesi 1 · 07.30–09.00',
    timeStart: '07.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 35 soal + 5 uraian',
    topics: [
      {
        title: 'Pendapatan Nasional & Kesenjangan Ekonomi',
        subtopics: [
          {
            name: 'Konsep PDB, PNB & Metode Penghitungan',
            summary: 'Pendapatan nasional adalah nilai total barang dan jasa akhir yang dihasilkan suatu perekonomian dalam periode satu tahun. Konsep ini dipakai untuk menilai kapasitas ekonomi, membandingkan kemakmuran antarnegara, dan menyusun kebijakan fiskal.',
            points: [
              '<strong>Arti Huruf Pendapatan (Y = r + w + i + p):</strong> <em>Y</em> = Pendapatan Nasional (Yield/Income), <em>r</em> = Rent (sewa), <em>w</em> = Wage (upah/gaji), <em>i</em> = Interest (bunga modal), <em>p</em> = Profit (laba usaha).',
              '<strong>Arti Huruf Pengeluaran (Y = C + I + G + (X − M)):</strong> <em>Y</em> = Pendapatan Nasional, <em>C</em> = Consumption (konsumsi rumah tangga), <em>I</em> = Investment (investasi swasta), <em>G</em> = Government (belanja pemerintah), <em>X</em> = eXport (ekspor), <em>M</em> = iMport (impor).',
              '<strong>PDB (GDP):</strong> Seluruh produksi di dalam batas wilayah negara (termasuk WNA di dalam negeri).',
              '<strong>PNB (GNP):</strong> Seluruh produksi warga negara (WNI di dalam maupun luar negeri, tidak termasuk WNA).',
              '<strong>NNP → NNI → PI → DI:</strong> Turunan pendapatan bersih: NNP (Net National Product), NNI (Net National Income), PI (Personal Income), DI (Disposable Income / pendapatan siap dibelanjakan).',
              '<strong>Pendekatan Produksi:</strong> Menjumlahkan nilai tambah (value added) seluruh sektor ekonomi agar tidak terjadi penghitungan ganda.'
            ],
            formulas: [
              'Urutan Tangga: PDB → PNB → NNP → NNI → PI → DI\n↳ Hafalan (P-P-N-N-P-D): "Pemasukan Pusat, Negara Ngitung, Pendapatan Dompet"',
              'PNB = PDB + Pendapatan Neto LN\nNNP = PNB − Penyusutan ("Neto = buang yang susut")\nNNI = NNP − Pajak Tak Langsung + Subsidi\nPI = NNI + Transfer Payment − (Laba Ditahan + Iuran + Pajak Usaha)\nDI = PI − Pajak Langsung ("Dompet Isi = Pribadi − Pajak Langsung")',
              'Pendekatan Pendapatan: Y = r + w + i + p\n↳ Hafalan (Y = R-W-I-P): "Yang Rumah Warga, Investasi Profit" (Sewa Rumah + Upah Warga + Bunga Investasi + Profit)\n\nPendekatan Pengeluaran: Y = C + I + G + (X − M)\n↳ Hafalan (Y = C-I-G-X-M): "Yang Cuan Investasi, Grosir (eXpor − Modal)"'
            ],
            example: 'Jika PDB = Rp2.400 T dan pendapatan WNI di luar negeri Rp100 T sedangkan WNA di dalam negeri Rp250 T, maka PFLN = 100 − 250 = −Rp150 T, sehingga PNB = 2.400 + (−150) = Rp2.250 T.',
            tip: 'Cek huruf awalnya: soal "sewa, upah, bunga, laba" → "Yang Rumah Warga, Investasi Profit" (Y=r+w+i+p); soal "konsumsi, investasi, belanja pemerintah, ekspor-impor" → "Yang Cuan Investasi, Grosir (eXpor − Modal)" (Y=C+I+G+X−M).'
          },
          {
            name: 'Kesenjangan Ekonomi (Gini Ratio) & Kemiskinan',
            summary: 'Kesenjangan ekonomi menggambarkan ketimpangan distribusi pendapatan antar kelompok masyarakat. Ketimpangan ini diukur secara kuantitatif dengan Kurva Lorenz dan Koefisien Gini, serta dikaji bersama jenis-jenis kemiskinan dan strategi penanggulangannya.',
            points: [
              '<strong>Kurva Lorenz:</strong> Kurva yang memetakan persentase kumulatif penduduk terhadap persentase kumulatif pendapatan; semakin melengkung jauh dari garis diagonal, semakin timpang.',
              '<strong>Kriteria Rasio Gini:</strong> &lt; 0,30 = ketimpangan rendah; 0,30–0,50 = ketimpangan sedang; &gt; 0,50 = ketimpangan tinggi.',
              '<strong>Kemiskinan Absolut:</strong> Pendapatan di bawah garis kemiskinan sehingga tidak mampu memenuhi kebutuhan dasar (sandang, pangan, papan).',
              '<strong>Kemiskinan Relatif:</strong> Kondisi miskin jika dibandingkan dengan rata-rata standar hidup masyarakat sekitar meski kebutuhan dasar terpenuhi.',
              '<strong>Kemiskinan Struktural:</strong> Terjadi akibat hambatan kebijakan, akses pendidikan, modal, atau infrastruktur yang tidak merata.',
              '<strong>Kemiskinan Kultural:</strong> Terjadi akibat sikap mental/budaya seperti pasrah atau enggan berinovasi.'
            ],
            formulas: [
              'Rentang Rasio Gini: 0 (merata sempurna) ≤ G ≤ 1 (timpang sempurna)\nPendapatan Per Kapita = PDB (atau PNB) / Jumlah Penduduk'
            ],
            example: 'Jika petani kecil sulit berkembang karena tidak ada akses irigasi dan kredit usaha murah, itu termasuk kemiskinan struktural—solusinya berupa perbaikan infrastruktur dan kredit mikro (KUR).',
            tip: 'Pahami cara menentukan program pengentasan kemiskinan yang paling tepat sesuai sektor ekonomi pada studi kasus.'
          }
        ]
      },
      {
        title: 'Pertumbuhan Ekonomi & Ketenagakerjaan',
        subtopics: [
          {
            name: 'Penghitungan Laju Pertumbuhan Ekonomi',
            summary: 'Pertumbuhan ekonomi mengukur kenaikan kapasitas produksi barang dan jasa riil suatu negara dari satu periode ke periode berikutnya. Berbeda dengan pembangunan ekonomi yang mencakup perubahan struktur dan kualitas hidup (IPM), pertumbuhan fokus pada kenaikan output kuantitatif.',
            points: [
              '<strong>PDB Nominal:</strong> Dihitung memakai harga berlaku pada tahun berjalan (masih terpengaruh inflasi).',
              '<strong>PDB Riil (Harga Konstan):</strong> Dihitung memakai harga tahun dasar tertentu sehingga mencerminkan kenaikan volume produksi murni.',
              '<strong>Faktor Pendorong:</strong> Akumulasi modal, kualitas SDM, kemajuan teknologi, dan stabilitas kelembagaan.'
            ],
            formulas: [
              'Laju Pertumbuhan Ekonomi (g) = ((PDB Riil tahun t − PDB Riil tahun t−1) / PDB Riil tahun t−1) × 100%\n↳ Hafalan: "Baru Kurang Lama, Bagi Lama, Kali Seratus!" (t = tahun baru, t−1 = tahun lama)'
            ],
            example: 'PDB riil 2024 = Rp1.200 T dan PDB riil 2025 = Rp1.260 T. Pertumbuhan = ((1.260 − 1.200) / 1.200) × 100% = 5,0%.',
            tip: 'Pastikan selalu memakai PDB riil (harga konstan) dan membagi dengan PDB tahun sebelumnya (t−1).'
          },
          {
            name: 'TPAK, Pengangguran & Kebijakan Pemerintah',
            summary: 'Ketenagakerjaan membagi penduduk menjadi usia kerja (≥ 15 tahun) dan bukan usia kerja. Penduduk usia kerja terbagi lagi menjadi Angkatan Kerja (bekerja + menganggur aktif mencari kerja) dan Bukan Angkatan Kerja (pelajar, ibu rumah tangga, pensiunan).',
            points: [
              '<strong>TPAK (Tingkat Partisipasi Angkatan Kerja):</strong> Mengukur persentase penduduk usia kerja yang aktif secara ekonomi.',
              '<strong>TPT (Tingkat Pengangguran Terbuka):</strong> Mengukur persentase angkatan kerja yang belum memperoleh pekerjaan.',
              '<strong>Jenis Pengangguran:</strong> Friksional (pindah kerja sementara), Struktural (perubahan teknologi/keahlian), Siklikal (resesi ekonomi), Musiman (perubahan musim), dan Setengah Menganggur.',
              '<strong>Strategi Kebijakan Mengatasi Pengangguran:</strong> Pelatihan vokasi/reskilling (struktural), perluasan informasi lowongan kerja (friksional), stimulus fiskal & investasi padat karya (siklikal), serta dukungan UMKM.'
            ],
            formulas: [
              'Angkatan Kerja (AK) = Penduduk Bekerja + Penganggur\nTPAK = (AK / UK) × 100%  → Hafalan (AK / UK): "Ayo Kerja / Usia Kerja" (Angkatan Kerja / Usia Kerja)\nTPT = (P / AK) × 100%    → Hafalan (P / AK): "Penganggur / Ayo Kerja" (Penganggur / Angkatan Kerja)'
            ],
            example: 'Usia kerja = 1.000.000, Angkatan Kerja = 700.000, Bekerja = 630.000 → Penganggur = 70.000. Maka TPAK = (700.000 / 1.000.000) × 100% = 70%, dan TPT = (70.000 / 700.000) × 100% = 10%.',
            tip: 'Jangan tertukar penyebutnya: TPAK dibagi Penduduk Usia Kerja, sedangkan TPT dibagi Angkatan Kerja!'
          }
        ]
      },
      {
        title: 'Sistem Pembayaran & Keuangan Digital',
        subtopics: [
          {
            name: 'Layanan Keuangan Digital (Fintech)',
            summary: 'Sistem pembayaran mencakup alat tunai dan nontunai (kartu, transfer, uang elektronik). Perkembangan Financial Technology (Fintech) mempercepat transaksi dan memperluas inklusi keuangan di bawah pengawasan Bank Indonesia (sistem pembayaran) dan OJK (jasa keuangan).',
            points: [
              '<strong>Pembayaran Digital:</strong> Dompet elektronik (e-wallet) dan standar QRIS yang mempermudah transaksi UMKM tanpa uang kembalian.',
              '<strong>Pembiayaan Digital (P2P Lending):</strong> Mempertemukan pemberi pinjaman dan peminjam secara daring.',
              '<strong>Manfaat Utama:</strong> Efisiensi waktu/biaya, pencatatan transaksi otomatis, dan inklusi bagi masyarakat unbanked.',
              '<strong>Risiko Utama:</strong> Kebocoran data pribadi, penipuan phishing, dan jeratan pinjaman online ilegal.'
            ],
            example: 'Pedagang kaki lima menggunakan satu kode QRIS untuk menerima pembayaran dari berbagai aplikasi bank dan dompet digital secara instan.',
            tip: 'Kenali peran BI (menjaga kelancaran sistem pembayaran & QRIS) vs OJK (mengawasi lembaga jasa keuangan & fintech lending).'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Pendapatan nasional yang dihitung dengan menjumlahkan konsumsi rumah tangga (C), investasi (I), pengeluaran pemerintah (G), dan ekspor neto (X − M) menggunakan pendekatan...',
        options: ['Produksi', 'Pendapatan', 'Pengeluaran', 'Nilai tambah'],
        answer: 2,
        explanation: 'Rumus Y = C + I + G + (X − M) merupakan ciri khas pendekatan pengeluaran.'
      },
      {
        type: 'pg',
        stem: 'Jika PDB suatu negara sebesar Rp2.400 triliun dan pendapatan neto terhadap luar negeri sebesar -Rp150 triliun, maka besarnya Produk Nasional Bruto (PNB) adalah...',
        options: ['Rp2.250 triliun', 'Rp2.550 triliun', 'Rp2.400 triliun', 'Rp2.150 triliun'],
        answer: 0,
        explanation: 'PNB = PDB + Pendapatan Neto LN = 2.400 + (-150) = Rp2.250 triliun.'
      },
      {
        type: 'pg',
        stem: 'PDB riil Negara A pada tahun 2024 adalah Rp1.200 triliun, lalu meningkat menjadi Rp1.260 triliun pada tahun 2025. Laju pertumbuhan ekonomi tahun 2025 adalah...',
        options: ['4,5%', '5,0%', '5,5%', '6,0%'],
        answer: 1,
        explanation: 'Pertumbuhan = ((1.260 − 1.200) / 1.200) × 100% = (60 / 1.200) × 100% = 5,0%.'
      },
      {
        type: 'pg',
        stem: 'Di suatu daerah terdapat 1.000.000 penduduk usia kerja, angkatan kerja sebanyak 700.000 orang, dan yang bekerja 630.000 orang. Tingkat Partisipasi Angkatan Kerja (TPAK) daerah tersebut adalah...',
        options: ['63%', '70%', '75%', '90%'],
        answer: 1,
        explanation: 'TPAK = (Angkatan Kerja / Penduduk Usia Kerja) × 100% = (700.000 / 1.000.000) × 100% = 70%.'
      },
      {
        type: 'pg',
        stem: 'Dari data soal sebelumnya (angkatan kerja 700.000 orang, penduduk bekerja 630.000 orang), besarnya Tingkat Pengangguran Terbuka (TPT) adalah...',
        options: ['7%', '10%', '12%', '15%'],
        answer: 1,
        explanation: 'Penganggur = 700.000 − 630.000 = 70.000. TPT = (70.000 / 700.000) × 100% = 10%.'
      },
      {
        type: 'pg',
        stem: 'Koefisien Gini suatu negara meningkat dari 0,34 menjadi 0,46 dalam lima tahun terakhir. Kondisi tersebut menunjukkan...',
        options: [
          'Distribusi pendapatan semakin merata',
          'Tingkat ketimpangan distribusi pendapatan semakin melebar',
          'Pendapatan per kapita otomatis menurun',
          'Jumlah angkatan kerja berkurang drastis'
        ],
        answer: 1,
        explanation: 'Semakin mendekati 1 nilai Rasio Gini, semakin tinggi ketimpangan distribusi pendapatan.'
      },
      {
        type: 'pg',
        stem: 'Kemiskinan yang terjadi akibat hambatan kebijakan, akses pendidikan yang terbatas, dan ketimpangan infrastruktur disebut...',
        options: ['Kemiskinan absolut', 'Kemiskinan relatif', 'Kemiskinan struktural', 'Kemiskinan kultural'],
        answer: 2,
        explanation: 'Kemiskinan struktural disebabkan oleh struktur sosial, kebijakan, atau akses fasilitas yang tidak merata.'
      },
      {
        type: 'essay',
        stem: 'Jelaskan peran layanan keuangan digital (Fintech) seperti QRIS dan dompet digital dalam mendorong inklusi keuangan di masyarakat, serta sebutkan satu risikonya yang harus diwaspadai!',
        rubric: 'Peran: mempercepat transaksi UMKM, menjangkau masyarakat yang belum terlayani bank (unbanked), dan efisiensi sistem pembayaran. Risiko: kebocoran data, penipuan digital, atau pinjaman daring ilegal.'
      }
    ]
  },
  {
    id: 'bahasa-indonesia',
    title: 'Bahasa Indonesia',
    date: '2026-12-21',
    dayLabel: 'Senin, 21 Desember',
    session: 'Sesi 2 · 09.30–11.00',
    timeStart: '09.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 35 soal + 5 uraian',
    topics: [
      {
        title: 'Teks Argumentasi & Penalaran Kritis',
        subtopics: [
          {
            name: 'Struktur, Data & Bukti Empiris',
            summary: 'Teks argumentasi bertujuan meyakinkan pembaca melalui penalaran logis yang ditopang fakta, data statistik, atau hasil penelitian empiris. Berbeda dengan persuasi emosional, argumentasi bertumpu pada kekuatan bukti.',
            points: [
              '<strong>Pendahuluan (Tesis):</strong> Berisi isu utama dan posisi/pendapat tegas penulis.',
              '<strong>Tubuh Argumen:</strong> Berisi alasan-alasan logis yang masing-masing didukung bukti empiris (angka survei, riset ilmiah, laporan resmi).',
              '<strong>Penegasan Ulang (Simpulan):</strong> Merangkum inti argumen dan memperkuat tesis awal.',
              '<strong>Kriteria Bukti Kuat:</strong> Relevan langsung dengan klaim, objektif, terukur, dan berasal dari sumber kredibel.'
            ],
            formulas: [
              'Struktur Baku: Tesis (Klaim) → Rangkaian Argumen + Bukti Empiris → Penegasan Ulang'
            ],
            example: 'Klaim: "Pengaturan ponsel meningkatkan fokus belajar." Bukti terkuat: "Survei internal menunjukkan nilai kuis rata-rata naik 14% setelah aturan loker ponsel diterapkan."',
            tip: 'Pilih bukti yang paling langsung membuktikan klaim utama, bukan sekadar kesan atau pendapat subjektif.'
          },
          {
            name: 'Asumsi Tersirat & Evaluasi Kelemahan Argumentasi',
            summary: 'Dalam berpikir kritis (level kognitif C4–C5), kita harus mampu menemukan asumsi tersembunyi di balik rantai sebab-akibat penulis serta menguji apakah kesimpulan melompat atau mengabaikan variabel penting.',
            points: [
              '<strong>Asumsi Tersirat:</strong> Syarat tak tertulis yang harus benar agar rantai logika penulis berlaku (misal: kenaikan cukai MBDK → konsumsi turun → diabetes turun, mengasumsikan konsumen tidak beralih ke gula lain).',
              '<strong>Kelemahan Kesimpulan:</strong> Terjadi bila penulis menyimpulkan keberhasilan secara sepihak tanpa mempertimbangkan dampak jangka panjang seperti keberlanjutan ekologis atau ketimpangan sosial.'
            ],
            example: 'Kesimpulan "ketahanan pangan tercapai karena produksi beras naik 5%" lemah jika mengabaikan alih fungsi lahan dan kerusakan tanah jangka panjang.',
            tip: 'Cari faktor kunci yang diabaikan oleh kesimpulan penulis saat menjawab soal evaluasi argumen.'
          },
          {
            name: 'Pengembangan Argumentasi & Rekomendasi Kebijakan',
            summary: 'Pengembangan argumentasi menuntut keselarasan antara masalah yang dibahas, bukti yang disajikan, dan rekomendasi kebijakan yang diusulkan—misalnya tentang pemanfaatan AI di sekolah.',
            points: [
              '<strong>Syarat Rekomendasi Baik:</strong> Konkret, terukur, sejalan dengan argumen penulis, dan menyeimbangkan manfaat serta mitigasi risiko.',
              '<strong>Contoh Kasus AI di Sekolah:</strong> Membolehkan AI sebagai asisten belajar/umpan balik dengan kewajiban sitasi dan uji pemahaman mandiri.'
            ],
            tip: 'Hindari rekomendasi yang ekstrem (melarang total tanpa alasan atau membebaskan tanpa aturan) jika teks bersikap berimbang.'
          }
        ]
      },
      {
        title: 'Teks Berita & Kaidah Kebahasaan',
        subtopics: [
          {
            name: 'Struktur Berita & Prinsip Piramida Terbalik',
            summary: 'Teks berita menyajikan informasi faktual dan aktual kepada publik. Penyusunannya mengikuti prinsip piramida terbalik agar pembaca langsung menangkap inti peristiwa meski hanya membaca bagian awal.',
            points: [
              '<strong>Judul (Headline):</strong> Ringkas, padat, dan mewakili inti peristiwa.',
              '<strong>Teras Berita (Lead):</strong> Paragraf pertama berisi informasi paling penting (menjawab unsur Apa, Siapa, Di mana, Kapan).',
              '<strong>Tubuh Berita (Body):</strong> Penjelasan rinci mengenai Mengapa dan Bagaimana peristiwa terjadi beserta kutipan narasumber.',
              '<strong>Ekor Berita (Tail):</strong> Informasi tambahan/latar belakang yang paling tidak mendesak.'
            ],
            formulas: [
              'Piramida Terbalik: Teras Berita (Paling Penting) → Tubuh Berita (Penjelas) → Ekor Berita (Tambahan)\nUnsur Berita: ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana)'
            ],
            example: 'Saat menyunting urutan paragraf berita yang diacak, tempatkan paragraf yang memuat kejadian inti + waktu + tempat di urutan pertama.',
            tip: 'Jika soal menanyakan fungsi paragraf pertama, jawabannya adalah teras berita (lead).'
          },
          {
            name: 'Kaidah Kebahasaan Teks Berita',
            summary: 'Bahasa berita harus objektif, baku sesuai EYD, dan komunikatif agar tidak menimbulkan salah tafsir.',
            points: [
              '<strong>Bahasa Baku & Kalimat Efektif:</strong> Menghindari kata tidak baku dan keambiguan.',
              '<strong>Verba Pewarta:</strong> Kata kerja yang mengantar kutipan seperti mengatakan, menjelaskan, menuturkan, mengungkapkan.',
              '<strong>Kalimat Langsung:</strong> Diapit tanda petik dua ("...") dan dipisahkan tanda koma dari verba pewarta.',
              '<strong>Konjungsi Temporal & Kausalitas:</strong> Menandai urutan waktu (kemudian, setelah itu) dan sebab-akibat (karena, akibatnya).'
            ],
            formulas: [
              'Pola Kalimat Langsung: "[Isi kutipan]," ujar [Narasumber], [Keterangan waktu].'
            ],
            example: '"Siswa dapat memanfaatkan AI untuk latihan soal secara jujur," ujar Kepala Sekolah, Senin (15/12).',
            tip: 'Periksa letak tanda koma sebelum tanda petik penutup pada soal penyuntingan kalimat langsung!'
          },
          {
            name: 'Kredibilitas Informasi & Perbandingan Sumber Berita',
            summary: 'Di era digital, pembaca harus mampu menilai keandalan informasi berita dengan membandingkan beberapa sumber resmi serta mengenali ciri informasi akurat dibanding hoaks/sensasionalisme.',
            points: [
              '<strong>Ciri Berita Kredibel:</strong> Mencantumkan narasumber jelas dan berimbang, data terverifikasi (lembaga resmi/riset), tanggal/lokasi spesifik, dan tidak memelintir judul (clickbait).',
              '<strong>Verifikasi Silang (Cross-Check):</strong> Membandingkan laporan dari dua atau lebih media arus utama/sumber primer sebelum menyimpulkan kebenaran informasi.'
            ],
            example: 'Jika satu unggahan media sosial mengklaim kebijakan baru tanpa menyebut nomor surat resmi, bandingkan dengan rilis resmi kementerian/sekolah.',
            tip: 'Waspadai ciri disinformasi: judul provokatif tanpa sumber primer, kutipan anonim, dan kesimpulan sepihak.'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Untuk mendukung kebijakan pengaturan penggunaan ponsel di sekolah, bukti empiris berikut yang paling kuat dan relevan adalah...',
        options: [
          'Sebagian guru merasa siswa sekarang lebih sering menunduk saat jam istirahat.',
          'Hasil survei internal selama satu semester menunjukkan rata-rata nilai kuis naik 14% setelah aturan penyimpanan ponsel di loker kelas diterapkan.',
          'Banyak orang tua khawatir anak-anaknya kecanduan media sosial di rumah.',
          'Sekolah tetangga baru saja merencanakan larangan membawa ponsel tahun depan.'
        ],
        answer: 1,
        explanation: 'Bukti empiris terkuat berupa data terukur (kenaikan nilai 14% selama satu semester) yang langsung berkaitan dengan kebijakan.'
      },
      {
        type: 'pg',
        stem: 'Penulis berargumen: "Kenaikan cukai minuman berpemanis dalam kemasan (MBDK) akan menurunkan konsumsi MBDK, sehingga jumlah penderita diabetes otomatis turun." Asumsi tersirat yang mendasari penalaran tersebut adalah...',
        options: [
          'Produsen minuman pasti menurunkan harga jual setelah cukai naik.',
          'Konsumen tidak beralih ke sumber gula lain yang tidak dikenai cukai setelah mengurangi MBDK.',
          'Semua penderita diabetes disebabkan oleh kurangnya aktivitas olahraga.',
          'Pendapatan negara dari cukai akan digunakan untuk membangun rumah sakit.'
        ],
        answer: 1,
        explanation: 'Agar penurunan MBDK benar-benar menurunkan diabetes, diasumsikan konsumen tidak menggantinya dengan asupan tinggi gula lain.'
      },
      {
        type: 'pg',
        stem: 'Sebuah artikel menyimpulkan bahwa ketahanan pangan nasional sudah tercapai hanya karena produksi beras tahun ini meningkat 5%, tanpa memperhatikan alih fungsi lahan dan kerusakan tanah. Kelemahan utama kesimpulan tersebut adalah...',
        options: [
          'Tidak mencantumkan harga jual beras di pasar tradisional.',
          'Mengabaikan aspek keberlanjutan ekologis dan keragaman sumber pangan jangka panjang.',
          'Menggunakan kalimat pasif pada bagian penutup.',
          'Terlalu banyak mengutip pendapat petani lokal.'
        ],
        answer: 1,
        explanation: 'Ketahanan pangan berkelanjutan tidak hanya diukur dari produksi sesaat, tetapi juga daya dukung dan keberlanjutan ekologis.'
      },
      {
        type: 'pg',
        stem: 'Dalam struktur teks berita yang menerapkan prinsip piramida terbalik, paragraf pertama berfungsi sebagai...',
        options: [
          'Ekor berita yang berisi latar belakang sejarah peristiwa',
          'Teras berita (lead) yang merangkum informasi paling penting dan inti peristiwa',
          'Penegasan ulang pendapat penulis berita',
          'Komentar bebas pembaca mengenai dampak peristiwa'
        ],
        answer: 1,
        explanation: 'Prinsip piramida terbalik menempatkan informasi paling penting pada teras berita (lead) di paragraf pertama.'
      },
      {
        type: 'pg',
        stem: 'Kalimat berita berikut yang menerapkan kaidah kebahasaan (kalimat langsung dan verba pewarta) secara tepat adalah...',
        options: [
          'Kepala sekolah mengatakan "siswa dapat memanfaatkan AI untuk latihan soal mandiri secara jujur."',
          '"Siswa dapat memanfaatkan AI untuk latihan soal mandiri secara jujur," ujar Kepala Sekolah saat sosialisasi literasi digital, Senin (15/12).',
          '"Siswa dapat memanfaatkan AI untuk latihan soal mandiri secara jujur" kata Kepala Sekolah.',
          'Kepala Sekolah berkata bahwa, "siswa dapat memanfaatkan AI secara jujur."'
        ],
        answer: 1,
        explanation: 'Tanda koma sebelum tanda petik penutup, verba pewarta "ujar", serta keterangan waktu ditulis dengan tepat sesuai EYD.'
      },
      {
        type: 'essay',
        stem: 'Susunlah satu rekomendasi kebijakan yang logis dan berimbang mengenai pemanfaatan kecerdasan buatan (AI) di lingkungan sekolah berdasarkan argumen bahwa AI membantu belajar namun berisiko menurunkan kemandirian berpikir!',
        rubric: 'Rekomendasi mencakup pemanfaatan AI sebagai alat bantu belajar/umpan balik, disertai aturan transparansi penggunaan, verifikasi sumber, dan tugas refleksi mandiri.'
      }
    ]
  },
  {
    id: 'sejarah-peminatan',
    title: 'Sejarah Peminatan (World History)',
    date: '2026-12-22',
    dayLabel: 'Selasa, 22 Desember',
    session: 'Sesi 1 · 07.30–09.00',
    timeStart: '07.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 10 uraian',
    topics: [
      {
        title: 'Renaissance & Reformasi Gereja',
        subtopics: [
          {
            name: 'Renaissance: Arti Harfiah, Humanisme & Kebudayaan Klasik',
            summary: 'Renaissance (abad ke-14 sampai ke-17) merupakan masa peralihan dari Abad Pertengahan menuju Zaman Modern di Eropa, bermula di kota-kota dagang Italia seperti Florence dan Venesia.',
            points: [
              '<strong>Arti Harfiah:</strong> Berasal dari bahasa Prancis yang berarti "kelahiran kembali" (rebirth) kebudayaan klasik Yunani dan Romawi kuno.',
              '<strong>Humanisme:</strong> Faham yang menempatkan manusia, akal budi, dan potensi kreatifnya sebagai pusat kajian (antroposentris), menggantikan dominasi teosentris Abad Pertengahan.',
              '<strong>Karakteristik Utama:</strong> Kebangkitan seni rupa (Leonardo da Vinci, Michelangelo), rasionalisme, sekularisme dalam ilmu pengetahuan, dan penemuan mesin cetak Gutenberg.'
            ],
            example: 'Seni lukis dan patung tidak lagi hanya bertema kaku keagamaan, melainkan menampilkan proporsi anatomi manusia yang realistis.',
            tip: 'Karena ujian Sejarah Peminatan berbentuk 10 uraian, selalu tuliskan arti harfiah ("kelahiran kembali"), tokoh/kota asal, dan pergeseran cara pandang teosentris → antroposentris.'
          },
          {
            name: 'Reformasi Gereja (Martin Luther, Calvinis, Anglikan)',
            summary: 'Reformasi Gereja (abad ke-16) adalah gerakan pembaruan terhadap penyimpangan praktik gereja Katolik Roma saat itu, terutama penjualan surat pengampunan dosa (indulgensi).',
            points: [
              '<strong>Lutheran (Martin Luther, Jerman 1517):</strong> Dimulai dengan pemasangan 95 Dalil di Wittenberg; menekankan keselamatan hanya melalui iman (Sola Fide) dan Alkitab (Sola Scriptura).',
              '<strong>Calvinis (John Calvin, Swiss):</strong> Menekankan konsep takdir/predestinasi serta etos kerja keras dan hemat (yang kelak dikaitkan Max Weber dengan lahirnya kapitalisme).',
              '<strong>Anglikan (Raja Henry VIII, Inggris 1534):</strong> Dipicu penolakan Paus terhadap perceraian Henry VIII; melalui Act of Supremacy, raja menjadi kepala Gereja Inggris.'
            ],
            example: 'Dampak besarnya adalah terpecahnya kekristenan Barat menjadi Katolik dan Protestan serta meningkatnya melek huruf karena Alkitab diterjemahkan ke bahasa lokal.',
            tip: 'Pahami perbedaan motif masing-masing aliran: Lutheran (teologis/indulgensi), Calvinis (predestinasi & etos kerja), Anglikan (politik raja vs Paus).'
          }
        ]
      },
      {
        title: 'Merkantilisme, Aufklarung & Revolusi Industri',
        subtopics: [
          {
            name: 'Merkantilisme, Kongsi Dagang (VOC) & Kolonialisme',
            summary: 'Merkantilisme adalah teori dan praktik ekonomi negara-negara Eropa (abad ke-16–18) yang memandang kekayaan dan kekuasaan negara diukur dari seberapa banyak cadangan logam mulia (emas dan perak) yang dimiliki.',
            points: [
              '<strong>Asal Kata:</strong> Dari bahasa Italia "mercante" (pedagang).',
              '<strong>Prinsip Utama:</strong> Mendorong ekspor sebesar-besarnya, membatasi impor dengan tarif tinggi, campur tangan negara dalam ekonomi, dan mencari daerah jajahan.',
              '<strong>Kongsi Dagang:</strong> Negara memberikan hak monopoli kepada perusahaan seperti VOC (Belanda) dan EIC (Inggris) untuk menguasai perdagangan rempah.',
              '<strong>Kaitan Kolonialisme & Imperialisme:</strong> Kebutuhan bahan mentah dan monopoli pasar mendorong penaklukan wilayah di Asia, Afrika, dan Amerika.'
            ],
            formulas: [
              'Prinsip Neraca Perdagangan Aktif: Ekspor (X) > Impor (M) → Surplus Logam Mulia'
            ],
            example: 'Belanda mendirikan VOC (1602) dengan hak oktroi agar mampu memonopoli rempah Nusantara dan menyingkirkan pesaing Eropa lainnya.',
            tip: 'Hubungkan secara runtut: Merkantilisme → Monopoli Kongsi Dagang (VOC) → Kolonialisme & Imperialisme.'
          },
          {
            name: 'Aufklarung (Francis Bacon, John Locke, Liberalisme)',
            summary: 'Aufklarung (Abad Pencerahan, abad ke-18) adalah era ketika masyarakat Eropa mengandalkan akal sehat (rasio) dan ilmu pengetahuan untuk membebaskan diri dari dogma dan kekuasaan absolut.',
            points: [
              '<strong>Francis Bacon:</strong> Mempelopori metode ilmiah induktif berbasis observasi dan eksperimen empiris ("Knowledge is power").',
              '<strong>John Locke:</strong> Merumuskan teori kontrak sosial dan hak kodrati manusia (Natural Rights): hak hidup (life), kebebasan (liberty), dan hak milik (property).',
              '<strong>Lahirnya Liberalisme:</strong> Gagasan Locke bahwa pemerintah harus dibatasi konstitusi dan melindungi kebebasan individu menjadi fondasi liberalisme modern dan demokrasi.'
            ],
            example: 'Pemikiran John Locke dan Montesquieu kelak menginspirasi Revolusi Amerika (1776) dan Revolusi Prancis (1789).',
            tip: 'Selalu sebutkan tiga hak kodrati John Locke (life, liberty, property) saat menjelaskan akar liberalisme.'
          },
          {
            name: 'Revolusi Industri & Heliosentrisme',
            summary: 'Revolusi Industri (bermula di Inggris abad ke-18) mengubah tenaga manusia/hewan menjadi tenaga mesin uap, yang berdampak luas pada tatanan sosial-politik hingga masa kini. Di bidang sains, Revolusi Ilmiah ditandai perdebatan heliosentrisme melawan otoritas Gereja.',
            points: [
              '<strong>Dampak Sosial-Politik Revolusi Industri:</strong> Urbanisasi besar-besaran, lahirnya kelas buruh (proletar) vs pemilik modal (borjuis), munculnya undang-undang perlindungan buruh, serikat pekerja, dan perluasan hak pilih.',
              '<strong>Heliosentrisme (Copernicus & Galileo):</strong> Menyatakan Matahari sebagai pusat tata surya, membantah teori geosentris (Bumi sebagai pusat) yang dipegang Gereja saat itu.',
              '<strong>Sikap Gereja & Dampaknya:</strong> Gereja sempat menolak dan mengadili Galileo Galilei (1633), namun pembuktian empiris justru menguatkan otonomi sains modern dan memicu kemajuan teknologi.'
            ],
            example: 'Relevansi masa kini dari Revolusi Industri terlihat pada regulasi jam kerja 8 jam/hari, jaminan sosial pekerja, dan transformasi menuju Industri 4.0.',
            tip: 'Untuk soal uraian berbasis teks bacaan, pastikan jawabanmu memuat dua bagian: (1) dampak sosial-politik & relevansinya kini, dan (2) sikap Gereja terhadap heliosentrisme.'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'essay',
        stem: 'Jelaskan pengertian Renaissance secara harfiah, dan analisislah bagaimana semangat humanisme serta kebudayaan klasik Yunani-Romawi mengubah cara pandang masyarakat Eropa dari Abad Pertengahan!',
        rubric: 'Renaissance = kelahiran kembali (rebirth) kebudayaan klasik Yunani-Romawi. Humanisme menggeser fokus dari teosentris (dogma) ke antroposentris (penghargaan pada akal, seni, ilmu pengetahuan, dan kreativitas manusia).'
      },
      {
        type: 'essay',
        stem: 'Jelaskan prinsip dasar Merkantilisme dan analisislah bagaimana paham ini mendorong lahirnya kongsi dagang (seperti VOC) serta praktik kolonialisme-imperialisme di Asia!',
        rubric: 'Merkantilisme menekankan akumulasi logam mulia, neraca perdagangan surplus, dan proteksionisme negara. Negara memberi hak monopoli kepada kongsi dagang (VOC) untuk menguasai jalur rempah dan wilayah jajahan.'
      },
      {
        type: 'essay',
        stem: 'Bandingkan secara ringkas latar belakang lahirnya aliran Protestan Lutheran (Martin Luther), Calvinis, dan Anglikan dalam peristiwa Reformasi Gereja di Eropa!',
        rubric: 'Lutheran: protes terhadap penjualan indulgensi dan penekanan "sola fide / sola scriptura". Calvinis: ajaran predestinasi dan etos kerja di Swiss/Prancis. Anglikan: konflik politik-pernikahan Raja Henry VIII di Inggris dengan Paus.'
      },
      {
        type: 'essay',
        stem: 'Jelaskan kontribusi pemikiran Francis Bacon (empirisme) dan John Locke (hak asasi & kontrak sosial) pada masa Aufklarung terhadap lahirnya liberalisme modern!',
        rubric: 'Francis Bacon mendorong metode ilmiah berbasis observasi/eksperimen; John Locke merumuskan hak kodrati (hidup, kebebasan, hak milik) dan pembatasan kekuasaan penguasa melalui persetujuan rakyat.'
      },
      {
        type: 'essay',
        stem: 'Analisislah sikap Gereja terhadap gagasan heliosentrisme (Copernicus dan Galileo) serta dampaknya bagi perkembangan ilmu pengetahuan dan Revolusi Industri hingga masa kini!',
        rubric: 'Gereja awalnya menentang heliosentrisme karena dianggap bertentangan dengan penafsiran geosentris. Namun temuan observasi Galileo memperkuat otonomi sains dari dogma, membuka jalan bagi Revolusi Ilmiah dan Revolusi Industri yang melahirkan masyarakat modern.'
      }
    ]
  },
  {
    id: 'bahasa-inggris',
    title: 'Bahasa Inggris',
    date: '2026-12-22',
    dayLabel: 'Selasa, 22 Desember',
    session: 'Sesi 2 · 09.30–11.00',
    timeStart: '09.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 35 soal + 5 uraian',
    topics: [
      {
        title: 'Tenses & Sentence Structure',
        subtopics: [
          {
            name: 'Simple Present & Present Continuous (Dialog & WH-Question)',
            summary: 'Kedua tense ini digunakan untuk menyatakan waktu sekarang dengan fungsi berbeda: kebiasaan/fakta umum (Simple Present) vs aktivitas yang sedang berlangsung saat berbicara (Present Continuous).',
            points: [
              '<strong>Simple Present:</strong> Dipakai untuk rutinitas, jadwal tetap, dan kebenaran umum (always, usually, every day). Subjek tunggal (he/she/it) memakai V1+s/es atau auxiliary <em>does</em>.',
              '<strong>Present Continuous:</strong> Dipakai untuk kejadian yang sedang terjadi sekarang (now, at the moment, Look!). Memakai to be (am/is/are) + V-ing.'
            ],
            formulas: [
              'Simple Present (+): S + V1(s/es)\nSimple Present WH-Question: WH + do/does + S + V1 + ...?\nPresent Continuous (+): S + am/is/are + V-ing'
            ],
            example: 'WH-Question: "What does your sister usually do on weekends?" | Present Continuous: "Listen! Someone is knocking on the door."',
            tip: 'Saat menyusun kata acak WH-question, urutannya selalu: Kata Tanya (WH) → Auxiliary (do/does) → Subjek → Kata Kerja Dasar (V1).'
          },
          {
            name: 'Simple Past & Present Perfect (already, just, yet)',
            summary: 'Simple Past menyatakan kejadian yang sudah selesai di waktu lampau yang spesifik, sedangkan Present Perfect menyatakan kejadian yang terhubung dengan masa kini atau waktunya tidak disebutkan secara spesifik.',
            points: [
              '<strong>Simple Past:</strong> Memakai V2 pada kalimat positif dan <em>did + V1</em> pada kalimat negatif/tanya. Penanda waktu: yesterday, last week, two days ago.',
              '<strong>Present Perfect:</strong> Memakai <em>have/has + V3</em>.',
              '<strong>Already:</strong> Sudah terjadi lebih cepat dari dugaan (kalimat positif, di antara have/has dan V3).',
              '<strong>Just:</strong> Baru saja terjadi (kalimat positif, di antara have/has dan V3).',
              '<strong>Yet:</strong> Belum terjadi / menanyakan apakah sudah (kalimat negatif dan tanya, diletakkan di AKHIR kalimat).'
            ],
            formulas: [
              'Simple Past WH-Question: WH + did + S + V1?\nPresent Perfect: S + have/has + (already/just) + V3\nPresent Perfect (?/-): Have/Has + S + V3 + ... + yet?'
            ],
            example: '"Where did you go yesterday?" vs "Have you finished your science project yet?" / "She has just submitted the report."',
            tip: 'Jangan pernah menggabungkan "did" dengan V2 (salah: "did you went"), dan pastikan "yet" hanya di kalimat tanya/negatif!'
          },
          {
            name: 'Modal Verbs (Prediction) & Future Forms',
            summary: 'Bentuk future dan modal verbs dibedakan berdasarkan tingkat kepastian, bukti saat ini, serta apakah rencana sudah diputuskan sebelumnya.',
            points: [
              '<strong>Be going to (Intention & Evidence-based Prediction):</strong> Dipakai untuk niat yang sudah direncanakan sebelum berbicara, atau prediksi yang ada bukti nyatanya sekarang.',
              '<strong>Will / Won\'t (Spontaneous & Opinion Prediction):</strong> Dipakai untuk keputusan spontan saat berbicara atau prediksi berdasarkan pendapat (I think it will rain).',
              '<strong>May / Might (Possibility):</strong> Menunjukkan kemungkinan yang belum pasti (sekitar 30%–50%).'
            ],
            formulas: [
              'Intention/Evidence: S + am/is/are + going to + V1\nPossibility: S + may/might + V1'
            ],
            example: '"Look at those dark clouds! It is going to rain." (ada bukti nyata) vs "We might visit Malang next week." (kemungkinan).',
            tip: 'Cek konteks dialog: jika sudah ada rencana matang atau bukti visual, pilih "be going to".'
          }
        ]
      },
      {
        title: 'Reading Comprehension & Expressions',
        subtopics: [
          {
            name: 'Reading: Batik (Motif & Maknanya) & Dance Education',
            summary: 'Soal reading menguji kemampuan menemukan informasi tersurat, informasi yang sesuai (multiple/selective statement), dan tujuan komunikatif teks informatif maupun eksposisi.',
            points: [
              '<strong>Teks Batik:</strong> Menggali filosofi dan makna simbolis di balik motif batik tradisional (misal Parang, Kawung, Mega Mendung) serta kesesuaian pernyataan dengan isi bacaan.',
              '<strong>Teks Dance Education:</strong> Menentukan <em>communicative purpose</em> (tujuan penulis: menginformasikan/meyakinkan pembaca tentang manfaat pendidikan tari bagi remaja) dan gagasan utama paragraf.'
            ],
            example: 'Untuk soal "choose all statements that match the text", cocokkan setiap kata kunci (nama motif, makna, fungsi) secara teliti dengan teks.',
            tip: 'Waspadai jebakan kata ekstrem seperti "only", "never", atau "always" pada opsi yang tidak sesuai dengan bacaan.'
          },
          {
            name: 'Expressions of Emotions & Vocabulary in Context',
            summary: 'Mengidentifikasi ungkapan perasaan yang tepat dalam percakapan sehari-hari serta menafsirkan makna kata berdasarkan petunjuk konteks kalimat.',
            points: [
              '<strong>Expressions of Emotions:</strong> Excitement ("I can\'t wait!"), Relief ("Thank goodness!"), Sympathy ("I\'m so sorry to hear that"), Disappointment ("What a pity").',
              '<strong>Vocabulary in Context:</strong> Memanfaatkan petunjuk sinonim, antonim, atau penjelasan di kalimat sebelum/sesudahnya.'
            ],
            tip: 'Uji setiap pilihan kata dengan memasukkannya kembali ke dalam kalimat agar maknanya tetap logis.'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Arrange the jumbled words into a correct Simple Present WH-question:\n(do / usually / what / on weekends / does / your sister / ?)',
        options: [
          'What your sister does usually do on weekends?',
          'What does your sister usually do on weekends?',
          'What do your sister usually does on weekends?',
          'Usually what does your sister do on weekends?'
        ],
        answer: 1,
        explanation: 'Pola WH-question Simple Present: WH (What) + does + subject (your sister) + adverb (usually) + V1 (do) + time.'
      },
      {
        type: 'pg',
        stem: 'Choose the sentence that uses "already", "just", or "yet" correctly in the Present Perfect Tense:',
        options: [
          'Have you finished your science project yet?',
          'She has finished yet her presentation slides.',
          'They have already went to the library.',
          'I have just saw the announcement on the board.'
        ],
        answer: 0,
        explanation: '"Have you finished ... yet?" menggunakan have + V3 dan "yet" di akhir kalimat tanya dengan tepat.'
      },
      {
        type: 'pg',
        stem: 'Maya: "Where _____ you _____ yesterday afternoon?"\nRafi: "I visited the annual book fair downtown."',
        options: ['do / go', 'did / went', 'did / go', 'were / go'],
        answer: 2,
        explanation: 'Pertanyaan Simple Past menggunakan auxiliary "did" diikuti verb dasar (V1) "go".'
      },
      {
        type: 'pg',
        stem: 'Look at those dark clouds gathering over the stadium. It __________ rain before the match ends.',
        options: ['is going to', 'used to', 'had to', 'has been'],
        answer: 0,
        explanation: '"Be going to" digunakan untuk prediksi yang memiliki bukti nyata saat ini (dark clouds).'
      },
      {
        type: 'pg',
        stem: 'Read the excerpt:\n"Dance education in schools does more than teach choreography; it builds spatial awareness, teamwork, and emotional resilience among teenagers."\n\nWhat is the communicative purpose of this text?',
        options: [
          'To entertain readers with a story about a famous dancer',
          'To inform and persuade readers about the developmental benefits of dance education',
          'To describe the step-by-step rules of a dance competition',
          'To criticize schools that offer art programs'
        ],
        answer: 1,
        explanation: 'Paragraf tersebut memaparkan manfaat pendidikan tari bagi perkembangan remaja.'
      },
      {
        type: 'essay',
        stem: 'Write a short dialogue (4–5 lines) between two students discussing their plans for the semester break using at least one "be going to" (intention) and one "might/may" (possibility)!',
        rubric: 'Dialog jelas dan natural, memuat minimal 1 bentuk "be going to" untuk rencana pasti dan 1 "might/may" untuk kemungkinan.'
      }
    ]
  },
  {
    id: 'sosiologi',
    title: 'Sosiologi',
    date: '2026-12-23',
    dayLabel: 'Rabu, 23 Desember',
    session: 'Sesi 2 · 09.30–11.00',
    timeStart: '09.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 35 soal + 5 uraian',
    topics: [
      {
        title: 'Konflik Sosial, Kekerasan & Pemetaan Konflik',
        subtopics: [
          {
            name: 'Bentuk Konflik (Horizontal vs Vertikal) & Pemetaan Konflik',
            summary: 'Konflik sosial adalah proses sosial antara dua pihak atau lebih yang saling berusaha menyingkirkan atau mengalahkan karena perbedaan kepentingan, nilai, maupun status. Untuk memahaminya secara objektif digunakan Pemetaan Konflik (Conflict Mapping).',
            points: [
              '<strong>Konflik Horizontal:</strong> Terjadi antar individu atau kelompok yang kedudukannya sederajat (misal perselisihan antarwarga desa atau antarsuporter).',
              '<strong>Konflik Vertikal:</strong> Terjadi antara pihak yang berbeda tingkatan/strata kekuasaan (misal serikat buruh dengan direksi perusahaan, atau rakyat dengan pemerintah).',
              '<strong>Komponen Pemetaan Konflik:</strong> (1) Aktor/pihak utama dan sekunder, (2) Akar masalah/isu utama, (3) Relasi kekuasaan (aliansi vs permusuhan), dan (4) Kepentingan tersembunyi tiap pihak.',
              '<strong>Dampak Konflik & Kekerasan Terbuka:</strong> Dapat memicu kerusakan fisik, trauma, perpecahan, namun juga dapat memperjelas norma atau mendorong perubahan sosial bila dikelola baik.'
            ],
            example: 'Pada sengketa lahan antara warga dan pengembang, conflict mapping dimulai dengan mendata siapa aktor utama, siapa mediator potensial, dan apa tuntutan masing-masing.',
            tip: 'Perhatikan posisi hierarki pihak yang berkonflik untuk membedakan konflik vertikal vs horizontal.'
          },
          {
            name: 'Akomodasi Konflik (Adjudikasi, Mediasi, Arbitrase, Konsiliasi)',
            summary: 'Akomodasi adalah upaya meredakan pertentangan dan mencapai kestabilan tanpa menghancurkan pihak lawan. Setiap bentuk akomodasi memiliki mekanisme dan kekuatan hukum yang berbeda.',
            points: [
              '<strong>Adjudikasi:</strong> Penyelesaian konflik melalui jalur lembaga peradilan formal hingga ada putusan hakim yang berkekuatan hukum.',
              '<strong>Arbitrase:</strong> Penyelesaian melalui pihak ketiga (arbiter) di luar pengadilan yang keputusannya bersifat final dan mengikat kedua pihak.',
              '<strong>Mediasi:</strong> Pihak ketiga (mediator) hanya berperan sebagai penasihat netral; keputusan tetap di tangan pihak yang berkonflik (tidak mengikat).',
              '<strong>Konsiliasi:</strong> Usaha mempertemukan keinginan pihak yang berselisih melalui lembaga resmi atau dewan perwakilan untuk mencapai persetujuan.',
              '<strong>Kompromi & Koersi:</strong> Kompromi = kedua pihak saling mengurangi tuntutan; Koersi = penyelesaian melalui paksaan pihak yang lebih kuat.'
            ],
            example: 'Dua perusahaan yang tidak mencapai kata sepakat di mediasi akhirnya membawa sengketa kontrak ke Pengadilan Negeri → ini disebut Adjudikasi.',
            tip: 'Kata kunci kisi-kisi: Pengadilan resmi = Adjudikasi; Pihak ketiga memutus mengikat = Arbitrase; Penasihat netral = Mediasi.'
          }
        ]
      },
      {
        title: 'Permasalahan & Penyimpangan Sosial',
        subtopics: [
          {
            name: 'Bentuk Masalah Sosial, Disorganisasi & Patologi Sosial',
            summary: 'Masalah sosial adalah kondisi yang tidak diinginkan sebagian besar warga masyarakat karena bertentangan dengan nilai dan norma bersama sehingga perlu ditangani secara kolektif.',
            points: [
              '<strong>Bentuk Masalah Sosial:</strong> Kemiskinan, pengangguran, kriminalitas, kesenjangan sosial, kenakalan remaja, dan pencemaran lingkungan.',
              '<strong>Disorganisasi Sosial:</strong> Memudarnya fungsi lembaga sosial (keluarga, sekolah) dan melemahnya ketaatan pada norma akibat perubahan sosial yang terlalu cepat.',
              '<strong>Patologi Sosial:</strong> Penyakit-penyakit sosial yang mengganggu ketertiban masyarakat, seperti penyalahgunaan narkoba, judi daring, dan korupsi.',
              '<strong>Dampak Positif & Negatif:</strong> Dampak negatif berupa keresahan dan kerugian material; dampak positifnya memunculkan kesadaran kolektif dan pembaruan regulasi.'
            ],
            example: 'Urbanisasi cepat tanpa lapangan kerja memadai memicu disorganisasi sosial di kawasan padat penduduk.',
            tip: 'Bedakan disorganisasi (melemahnya norma/lembaga) dengan patologi sosial (perilaku menyimpang yang merusak tatanan).'
          },
          {
            name: 'Pemecahan Masalah Sosial menurut Tokoh',
            summary: 'Penanganan masalah dan penyimpangan sosial membutuhkan kombinasi pendekatan pencegahan sebelum terjadi maupun penindakan setelah terjadi.',
            points: [
              '<strong>Upaya Preventif:</strong> Pencegahan sebelum penyimpangan terjadi melalui sosialisasi nilai, pendidikan karakter, dan literasi digital.',
              '<strong>Upaya Represif:</strong> Penindakan setelah pelanggaran terjadi (sanksi sosial, denda, hingga pidana) untuk mengembalikan ketertiban.',
              '<strong>Upaya Kuratif / Rehabilitatif:</strong> Pemulihan pelaku atau korban (konseling, rehabilitasi medis/sosial) agar kembali berfungsi normal di masyarakat.'
            ],
            example: 'Penyuluhan anti-bullying di sekolah adalah upaya preventif, sedangkan skorsing atau proses hukum terhadap pelaku adalah upaya represif.',
            tip: 'Identifikasi waktu pelaksanaan tindakan pada soal: sebelum kejadian = preventif; sesudah kejadian = represif/kuratif.'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Perselisihan antara serikat pekerja pabrik dan pihak direksi perusahaan mengenai penetapan upah minimum termasuk bentuk konflik...',
        options: ['Konflik horizontal', 'Konflik vertikal', 'Konflik antargenerasi', 'Konflik kultural'],
        answer: 1,
        explanation: 'Konflik antara pihak yang memiliki perbedaan kedudukan/strata (pekerja dan manajemen) disebut konflik vertikal.'
      },
      {
        type: 'pg',
        stem: 'Dalam pemetaan konflik (conflict mapping), langkah paling awal yang dilakukan untuk memahami dinamika sengketa lahan adalah...',
        options: [
          'Langsung menjatuhkan sanksi pidana kepada warga',
          'Mengidentifikasi aktor-aktor utama, hubungan kekuasaan, serta kepentingan masing-masing pihak',
          'Menghapus seluruh dokumen sejarah kepemilikan lahan',
          'Membubarkan forum diskusi masyarakat'
        ],
        answer: 1,
        explanation: 'Conflict mapping bertujuan memetakan aktor utama, relasi, dan akar kepentingan sebelum merumuskan resolusi.'
      },
      {
        type: 'pg',
        stem: 'Penyelesaian sengketa antara dua perusahaan yang ditempuh melalui jalur pengadilan formal hingga keluar putusan hakim disebut...',
        options: ['Mediasi', 'Konsiliasi', 'Adjudikasi', 'Kompromi'],
        answer: 2,
        explanation: 'Adjudikasi adalah penyelesaian konflik melalui lembaga peradilan resmi.'
      },
      {
        type: 'pg',
        stem: 'Memudarnya fungsi lembaga keluarga dan melemahnya kepatuhan terhadap norma akibat perubahan sosial yang terlalu cepat disebut...',
        options: ['Integrasi sosial', 'Disorganisasi sosial', 'Mobilitas vertikal', 'Asimilasi budaya'],
        answer: 1,
        explanation: 'Disorganisasi sosial terjadi ketika nilai dan norma dalam masyarakat melemah akibat perubahan cepat.'
      },
      {
        type: 'pg',
        stem: 'Program penyuluhan bahaya perundungan (bullying) dan literasi digital bagi pelajar sebelum terjadinya kasus termasuk upaya pengendalian sosial yang bersifat...',
        options: ['Represif', 'Preventif', 'Kuratif', 'Koersif'],
        answer: 1,
        explanation: 'Upaya preventif dilakukan sebelum penyimpangan atau masalah sosial terjadi.'
      },
      {
        type: 'essay',
        stem: 'Jelaskan perbedaan antara penyelesaian konflik melalui Mediasi, Arbitrase, dan Adjudikasi, serta berikan masing-masing satu contoh kasusnya!',
        rubric: 'Mediasi: pihak ketiga hanya penasihat netral (tidak mengikat). Arbitrase: pihak ketiga di luar pengadilan memberi putusan mengikat. Adjudikasi: penyelesaian melalui pengadilan resmi.'
      }
    ]
  },
  {
    id: 'bahasa-jawa',
    title: 'Bahasa Jawa',
    date: '2026-12-23',
    dayLabel: 'Rabu, 23 Desember',
    session: 'Sesi 2 · 09.30–11.00',
    timeStart: '09.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 35 soal + 5 uraian (Kisi-kisi belum terbit)',
    topics: [
      {
        title: 'Unggah-Ungguh Basa Jawa',
        subtopics: [
          {
            name: 'Basa Ngoko Lugu & Ngoko Alus',
            summary: 'Unggah-ungguh basa Jawa mengatur kesantunan berbahasa sesuai usia, keakraban, dan kedudukan sosial lawan bicara. Ragam Ngoko dipakai untuk situasi akrab atau kepada orang yang lebih muda.',
            points: [
              '<strong>Ngoko Lugu:</strong> Seluruh kosakata berbentuk ngoko (tanpa campuran krama). Dipakai antar teman sebaya yang akrab atau orang tua kepada anak.',
              '<strong>Ngoko Alus:</strong> Kata dasar dan imbuhan tetap ngoko, tetapi kata kerja/benda untuk orang yang dihormati (orang kedua/ketiga) memakai <em>Krama Inggil</em>.'
            ],
            example: 'Ngoko Lugu: "Bapak lagi mangan." → Ngoko Alus: "Bapak lagi dhahar."',
            tip: 'Jangan pernah memakai kata krama inggil untuk diri sendiri (salah: "aku dhahar"; benar: "aku mangan").'
          },
          {
            name: 'Basa Krama Lugu & Krama Inggil',
            summary: 'Ragam Krama digunakan untuk menunjukkan rasa hormat kepada orang tua, guru, atau orang yang baru dikenal.',
            points: [
              '<strong>Krama Lugu (Madya):</strong> Memakai kata krama biasa (sampeyan, nedha, tilem, kesah) untuk percakapan sopan sehari-hari yang tidak terlalu formal.',
              '<strong>Krama Inggil (Alus):</strong> Memakai <em>kula</em> untuk diri sendiri, serta kosakata Krama Inggil untuk lawan bicara/orang yang dihormati (panjenengan, tindak, dhahar, nitih, nyuwun pirsa).'
            ],
            formulas: [
              'Pasangan Kosakata Penting:\nlunga → kesah (KL) / tindak (KI) | mangan → nedha (KL) / dhahar (KI)\nnumpak → numpak (KL) / nitih (KI) | takon → taken (KL) / nyuwun pirsa (KI)'
            ],
            example: 'Ngoko: "Bapak lunga menyang Surabaya numpak sepur." → Krama Alus: "Bapak tindak dhateng Surabaya nitih sepur."',
            tip: 'Selalu pakai "kula" (diri sendiri) + Krama Inggil untuk guru atau orang tua.'
          }
        ]
      },
      {
        title: 'Tembang Macapat & Aksara Jawa',
        subtopics: [
          {
            name: 'Paugeran Macapat (Guru Gatra, Wilangan, Lagu)',
            summary: 'Tembang Macapat adalah puisi tradisional Jawa yang terikat aturan baku (paugeran) pada jumlah baris, suku kata, dan bunyi vokal akhir.',
            points: [
              '<strong>Guru Gatra:</strong> Jumlah baris (larik) dalam satu bait (pada).',
              '<strong>Guru Wilangan:</strong> Jumlah suku kata (wanda) dalam setiap baris.',
              '<strong>Guru Lagu:</strong> Bunyi vokal (a, i, u, e, o) pada suku kata terakhir setiap baris.',
              '<strong>Contoh Watak Tembang:</strong> Maskumambang (sedih), Mijil (prihatin/nasihat), Sinom (ramah/lincah), Kinanthi (kasih sayang), Pangkur (tegas).'
            ],
            formulas: [
              'Contoh Paugeran Pocung: 12u, 6a, 8i, 12a (4 gatra)\nContoh Paugeran Gambuh: 7u, 10u, 12i, 8u, 8o (5 gatra)'
            ],
            tip: 'Hitung suku kata dengan teliti per baris saat diminta menentukan guru wilangan.'
          },
          {
            name: 'Aksara Legena, Sandhangan & Pasangan',
            summary: 'Sistem penulisan Aksara Jawa terdiri dari 20 aksara dasar (Carakan/Legena) yang secara default berbunyi vokal /a/, lalu dimodifikasi dengan sandhangan dan pasangan.',
            points: [
              '<strong>Sandhangan Swara:</strong> Wulu (/i/), Suku (/u/), Taling (/é/), Pepet (/ê/), Taling Tarung (/o/).',
              '<strong>Sandhangan Panyigeg Wanda:</strong> Wignyan (-h), Layar (-r), Cecak (-ng), dan Pangkon (mematikan bunyi vokal konsonan di akhir kalimat).',
              '<strong>Aksara Pasangan:</strong> Dipakai untuk mematikan vokal aksara sebelumnya di tengah kata/kalimat.'
            ],
            example: 'Menulis kata "bapak": Aksara Ba + Pa + Ka + Pangkon (karena huruf k di akhir kata mati).',
            tip: 'Pangkon hanya dipakai di akhir kata/kalimat; di tengah kalimat gunakan aksara pasangan.'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Tembung ing ngisor iki sing nggunakake basa Krama Inggil nalika matur marang guru yaiku...',
        options: [
          'Pak Guru, kula badhe tumbas buku rumiyin.',
          'Pak Guru, kula badhe nyuwun pirsa babagan tugas.',
          'Pak Guru, aku arep takon tugas dina iki.',
          'Pak Guru, sampeyan wis dhahar apa durung?'
        ],
        answer: 1,
        explanation: '"Kula badhe nyuwun pirsa" menggunakan ragam Krama Alus/Inggil yang santun untuk bertanya kepada guru.'
      },
      {
        type: 'pg',
        stem: 'Ing sajroning tembang Macapat, guru wilangan yaiku...',
        options: [
          'Cacahing gatra saben sapada',
          'Cacahing wanda (suku kata) saben sagatra',
          'Tibaning swara ing pungkasaning gatra',
          'Watak lan isi piwulang tembang'
        ],
        answer: 1,
        explanation: 'Guru wilangan = jumlah suku kata (wanda) tiap baris (gatra); guru gatra = jumlah baris; guru lagu = vokal akhir baris.'
      },
      {
        type: 'pg',
        stem: 'Aksara Jawa kanggo nulis tembung "bapak" mbutuhake sandhangan utawa pasangan, yaiku...',
        options: [
          'Aksara Ba, Pa, Ka diwenehi pangkon',
          'Aksara Ba, Pa, Ka diwenehi wulu',
          'Aksara Ba, Pa, Ka diwenehi suku',
          'Aksara Ba, Pa, Ka diwenehi taling'
        ],
        answer: 0,
        explanation: 'Untuk mematikan bunyi vokal pada aksara Ka di akhir kata "bapak", digunakan sandhangan panyigeg pangkon.'
      },
      {
        type: 'essay',
        stem: 'Owahi ukara ngoko ing ngisor iki dadi basa Krama Alus:\n"Bapak lagi lunga menyang Surabaya numpak sepur esuk mau."',
        rubric: 'Contoh tepat: "Bapak nembe tindak dhateng Surabaya nitih sepur wau enjang."'
      }
    ]
  },
  {
    id: 'sejarah',
    title: 'Sejarah',
    date: '2026-12-24',
    dayLabel: 'Kamis, 24 Desember',
    session: 'Sesi 1 · 07.30–09.00',
    timeStart: '07.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 35 soal + 5 uraian',
    topics: [
      {
        title: 'Penjelajahan Samudra & Kedatangan Bangsa Barat',
        subtopics: [
          {
            name: 'Jatuhnya Konstantinopel, Semangat 3G & Imperialisme Modern',
            summary: 'Penjelajahan samudra bangsa Eropa pada akhir abad ke-15 dipicu oleh tertutupnya jalur perdagangan darat ke Asia setelah Konstantinopel jatuh ke Kesultanan Turki Utsmani (1453), didukung kemajuan navigasi (kompas, karavel) dan teori heliosentris.',
            points: [
              '<strong>Semboyan 3G (Imperialisme Kuno):</strong> <em>Gold</em> (mencari kekayaan/rempah & logam mulia), <em>Glory</em> (kejayaan/wilayah kekuasaan), dan <em>Gospel</em> (penyebaran agama).',
              '<strong>Imperialisme Modern (Abad ke-19):</strong> Muncul pasca-Revolusi Industri dengan fokus mencari <strong>bahan mentah industri</strong>, <strong>pasar hasil industri</strong>, dan <strong>tempat penanaman modal</strong>.'
            ],
            example: 'Kedatangan Portugis ke Malaka (1511) dan Maluku (1512) didorong semangat 3G, sedangkan ekspansi modal perkebunan abad ke-19 mencerminkan imperialisme modern.',
            tip: 'Bedakan ciri imperialisme kuno (3G) dengan imperialisme modern (bahan mentah, pasar, modal).'
          },
          {
            name: 'Persaingan Portugis-Spanyol & Perjanjian Saragosa (1529)',
            summary: 'Pertemuan Portugis (datang dari barat via Afrika-India) dan Spanyol (datang dari timur via Amerika-Pasifik) di Maluku memicu konflik perebutan monopoli rempah.',
            points: [
              '<strong>Perjanjian Tordesillas (1494):</strong> Membagi dunia luar Eropa antara Portugis (timur) dan Spanyol (barat).',
              '<strong>Perjanjian Saragosa (1529):</strong> Meredam persaingan di Maluku dengan menetapkan garis batas baru: Maluku menjadi hak pengaruh <strong>Portugis</strong>, sedangkan Filipina menjadi hak pengaruh <strong>Spanyol</strong>.'
            ],
            tip: 'Hafalkan tahun & isi Perjanjian Saragosa (1529) karena muncul langsung di indikator kisi-kisi Sejarah!'
          }
        ]
      },
      {
        title: 'VOC, Pemerintahan Daendels & Inggris',
        subtopics: [
          {
            name: 'Hak Oktroi VOC (1602–1799)',
            summary: 'Vereenigde Oostindische Compagnie (VOC) dibentuk Belanda tahun 1602 untuk menghindari persaingan antarpedagang Belanda sendiri sekaligus menyaingi EIC dan Portugis.',
            points: [
              '<strong>Hak Oktroi (Hak Istimewa):</strong> Membuat VOC berfungsi layaknya sebuah negara, meliputi hak monopoli dagang, mencetak uang sendiri, memiliki tentara dan benteng, menyatakan perang/damai, serta membuat perjanjian dengan raja-raja lokal.',
              '<strong>Kebangkrutan VOC (1799):</strong> Disebabkan korupsi pegawai, besarnya biaya perang, persaingan dagang, dan beban utang.'
            ],
            tip: 'Jika soal menanyakan mengapa VOC bertindak seperti negara, jawabannya adalah karena memiliki Hak Oktroi.'
          },
          {
            name: 'Pemerintahan Daendels (1808) & Raffles (Landrent 1811–1816)',
            summary: 'Setelah Belanda dikuasai Prancis, Louis Napoleon mengutus Herman Willem Daendels sebagai Gubernur Jenderal (1808–1811) dengan tugas utama mempertahankan Pulau Jawa dari serangan Inggris.',
            points: [
              '<strong>Kebijakan Daendels:</strong> Membangun Jalan Raya Pos (Anyer–Panarukan ±1.000 km) lewat kerja rodi, membangun pangkalan armada, memperkuat militer, dan menjual tanah partikelir.',
              '<strong>Kapitulasi Tuntang (1811):</strong> Perjanjian penyerahan Pulau Jawa dan wilayah Hindia Belanda dari pihak Belanda-Prancis kepada Inggris.',
              '<strong>Pemerintahan Inggris (Raffles, 1811–1816):</strong> Menerapkan sistem sewa tanah (<em>landrent</em>) dan menghapus kerja rodi secara resmi.'
            ],
            tip: 'Ingat kronologi kunci: Daendels (1808) → Kapitulasi Tuntang (1811) → Raffles (1811–1816).'
          }
        ]
      },
      {
        title: 'Tanam Paksa, Politik Liberal & Politik Etis',
        subtopics: [
          {
            name: 'Sistem Tanam Paksa (1830) & Agrarische Wet (1870)',
            summary: 'Kebijakan ekonomi kolonial di abad ke-19 mengalami pergeseran besar dari monopoli negara menuju liberalisasi modal swasta.',
            points: [
              '<strong>Sistem Tanam Paksa / Cultuurstelsel (1830):</strong> Diterapkan Gubernur Jenderal Johannes van den Bosch untuk mengisi kas Belanda yang kosong akibat Perang Diponegoro dan Perang Belgia; rakyat wajib menanam komoditas ekspor (kopi, tebu, nila).',
              '<strong>Agrarische Wet (1870) / Politik Pintu Terbuka:</strong> Mengizinkan pengusaha swasta asing menyewa tanah hingga 75 tahun untuk perkebunan besar (menggeser monopoli negara ke modal swasta).'
            ],
            formulas: [
              'Sebelum 1870: Monopoli Negara (Tanam Paksa / Van den Bosch)\nSesudah 1870: Ekonomi Liberal / Modal Swasta Asing (Agrarische Wet)'
            ],
            tip: 'Kisi-kisi secara khusus menguji perbedaan kebijakan ekonomi kolonial sebelum dan sesudah 1870 (Agrarische Wet).'
          },
          {
            name: 'Politik Etis & Trilogi Van Deventer',
            summary: 'Kritik kaum humanis (seperti Multatuli lewat <em>Max Havelaar</em> dan Conrad Theodor van Deventer lewat tulisan "Utang Budi") mendorong Ratu Wilhelmina mencanangkan Politik Etis pada 1901.',
            points: [
              '<strong>Edukasi:</strong> Pembangunan sekolah bagi pribumi (walau awalnya untuk tenaga administrasi murah).',
              '<strong>Irigasi:</strong> Pembangunan saluran pengairan (banyak menguntungkan perkebunan tebu swasta).',
              '<strong>Emigrasi:</strong> Pemindahan penduduk dari Jawa ke luar Jawa (terutama buruh perkebunan di Sumatra).'
            ],
            example: 'Meski pelaksanaannya menyimpang, bidang Edukasi melahirkan kaum terpelajar (seperti dr. Sutomo, Ki Hajar Dewantara) yang mendirikan organisasi pergerakan nasional.',
            tip: 'Hafalkan 3 program Trilogi Van Deventer dan dampak terbesarnya (lahirnya golongan terpelajar).'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Perjanjian yang disepakati pada tahun 1529 untuk meredam persaingan antara Portugis dan Spanyol di wilayah Maluku adalah...',
        options: ['Perjanjian Tordesillas', 'Perjanjian Saragosa', 'Perjanjian Bongaya', 'Kapitulasi Tuntang'],
        answer: 1,
        explanation: 'Perjanjian Saragosa (1529) membagi wilayah pengaruh antara Portugis (Maluku) dan Spanyol (Filipina).'
      },
      {
        type: 'pg',
        stem: 'Hak istimewa VOC yang membuatnya berfungsi layaknya sebuah pemerintahan atau negara di Nusantara (seperti mencetak uang, memiliki tentara, dan menyatakan perang) disebut...',
        options: ['Hak Preangerstelsel', 'Hak Oktroi', 'Hak Tawan Karang', 'Hak Ekstirpasi'],
        answer: 1,
        explanation: 'Hak Oktroi adalah hak istimewa dari pemerintah Belanda yang memberi VOC kewenangan politik dan militer.'
      },
      {
        type: 'pg',
        stem: 'Gubernur Jenderal yang diutus oleh Louis Napoleon pada tahun 1808 untuk mempertahankan Pulau Jawa dari serangan Inggris adalah...',
        options: ['Thomas Stamford Raffles', 'Herman Willem Daendels', 'Johannes van den Bosch', 'Jan Pieterszoon Coen'],
        answer: 1,
        explanation: 'Herman Willem Daendels diutus tahun 1808 dan membangun infrastruktur pertahanan termasuk Jalan Raya Pos.'
      },
      {
        type: 'pg',
        stem: 'Perjanjian penyerahan kekuasaan atas Pulau Jawa dari pihak Belanda kepada Inggris pada tahun 1811 dikenal dengan nama...',
        options: ['Perjanjian Giyanti', 'Kapitulasi Kalijati', 'Kapitulasi Tuntang', 'Perjanjian Linggarjati'],
        answer: 2,
        explanation: 'Kapitulasi Tuntang (1811) menandai berakhirnya kekuasaan Belanda-Prancis dan dimulainya pemerintahan Inggris (Raffles).'
      },
      {
        type: 'pg',
        stem: 'Perbedaan mendasar kebijakan ekonomi kolonial sebelum dan sesudah dikeluarkannya Agrarische Wet tahun 1870 adalah...',
        options: [
          'Sebelum 1870 dikuasai swasta asing, sesudah 1870 dimonopoli penuh oleh VOC',
          'Sebelum 1870 didominasi monopoli negara (Tanam Paksa), sesudah 1870 terbuka bagi modal swasta asing (Politik Pintu Terbuka)',
          'Sebelum 1870 memakai sistem sewa tanah, sesudah 1870 kembali ke kerja rodi',
          'Sebelum 1870 berfokus pada industri berat, sesudah 1870 berfokus pada rempah-rempah'
        ],
        answer: 1,
        explanation: 'Agrarische Wet 1870 menandai peralihan dari sistem Tanam Paksa ke era Politik Liberal (modal swasta).'
      },
      {
        type: 'essay',
        stem: 'Sebutkan tiga program dalam Trilogi Van Deventer (Politik Etis) dan jelaskan dampak terpentingnya bagi lahirnya pergerakan nasional Indonesia!',
        rubric: 'Trilogi Van Deventer: Edukasi (pendidikan), Irigasi (pengairan), dan Emigrasi (pemindahan penduduk). Dampak terpenting: bidang edukasi melahirkan kaum terpelajar pribumi yang membangun kesadaran nasional dan organisasi pergerakan modern.'
      }
    ]
  },
  {
    id: 'bahasa-arab',
    title: 'Bahasa Arab',
    date: '2026-12-24',
    dayLabel: 'Kamis, 24 Desember',
    session: 'Sesi 2 · 09.30–11.00',
    timeStart: '09.30',
    durationMinutes: 90,
    officialFormat: '90 menit · 35 soal + 5 uraian',
    topics: [
      {
        title: 'Teks Qira\'ah & Al-Uslub Al-Lughawi',
        subtopics: [
          {
            name: 'Informasi Tersurat, Sinonim/Antonim & Tema Modul KIBAR 3',
            summary: 'Bagian Qira\'ah menguji pemahaman isi bacaan dari Modul KIBAR 3 Level 2, menentukan muradif (sinonim) atau mudhad (antonim), serta mengidentifikasi sebab-akibat fenomena dalam teks.',
            points: [
              '<strong>Tema Qira\'ah Modul KIBAR 3:</strong> <em>الناس والأماكن</em> (manusia & tempat), <em>الازدحام: الأسباب والحلول</em> (kemacetan), <em>وسائل المحافظة على البيئة</em> (menjaga lingkungan), <em>النظافة</em> (kebersihan), <em>الطاقة الشمسية</em> (energi surya), <em>الترويح عن النفس</em> (rekreasi), dan <em>وسائل النقل والاتصال</em>.',
              '<strong>Informasi Tersurat:</strong> Menjawab pertanyaan <em>مَنْ</em> (siapa), <em>أَيْنَ</em> (di mana), <em>مَتَى</em> (kapan), dan <em>مَاذَا</em> (apa) langsung dari teks.',
              '<strong>Sinonim (الْمُرَادِفُ) & Antonim (الْمُضَادُّ):</strong> Menentukan padanan atau lawan kata serta bentuk jamak berdasarkan konteks kalimat.',
              '<strong>Hubungan Sebab-Akibat:</strong> Mengidentifikasi dampak fenomena (ditandai kata <em>لِذٰلِكَ، فَيُؤَدِّي إِلَى، بِسَبَبِ</em>).'
            ],
            example: 'Kata صَبَاحًا (pagi) berantonim dengan مَسَاءً (sore); kata سَعِيدٌ (bahagia) bersinonim dengan مَسْرُورٌ; hadis di bab النظافة: إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ.',
            tip: 'Cari kata kunci pertanyaan di dalam paragraf bacaan untuk menemukan jawaban tersurat dan dampak fenomena dengan cepat.'
          }
        ]
      },
      {
        title: 'Qawa\'id & Istilah Nahwu',
        subtopics: [
          {
            name: 'I\'rab Fi\'il Mudhari\' & Jazm Fi\'il Syarat',
            summary: 'Fi\'il Mudhari\' bersifat mu\'rab (berubah harakat/tanda akhirnya) sesuai amil yang mendahuluinya: marfu\' jika kosong dari amil nashab/jazm, manshub jika didahului huruf nashab, dan majzum jika didahului huruf jazm atau berada dalam struktur kalimat syarat.',
            points: [
              '<strong>Marfu\':</strong> Tanda dhammah (fi\'il shahih) atau tsubutun nun (Af\'alul Khamsah seperti يَفْعَلُونَ).',
              '<strong>Manshub (أَنْ، لَنْ، كَيْ، لِـ):</strong> Tanda fathah atau hadzfun nun.',
              '<strong>Majzum (لَمْ، لَمَّا، لَامُ الْأَمْرِ، لَا النَّاهِيَةُ، إِنْ/مَنْ Syarat):</strong> Mempunyai 3 tanda jazm: (1) <strong>Sukun</strong> untuk fi\'il shahihul akhir, (2) <strong>Hadzfu Harfil \'Illah</strong> (membuang huruf illat ا، و، ي) untuk fi\'il mu\'tal akhir, (3) <strong>Hadzfun Nun</strong> untuk Af\'alul Khamsah.'
            ],
            formulas: [
              'Pola Kalimat Syarat: أَدَاةُ الشَّرْطِ (إِنْ / مَنْ) + فِعْلُ الشَّرْطِ (مَجْزُوم) + جَوَابُ الشَّرْطِ (مَجْزُوم)'
            ],
            example: 'إِنْ تَجْتَهِدْ فِي دُرُوسِكَ تَنْجَحْ → تَجْتَهِدْ (fi\'il syarat) dan تَنْجَحْ (jawab syarat) keduanya majzum dengan tanda SUKUN.',
            tip: 'Cek huruf akhir fi\'il syarat: jika huruf biasa → Sukun; jika hilang huruf illatnya → Hadzfu Harfil \'Illah; jika jamak/mutsanna hilang nun → Hadzfun Nun.'
          },
          {
            name: 'Maf\'ul Muthlaq, Maf\'ul li-Ajlih & Maf\'ul Ma\'ah',
            summary: 'Ketiganya termasuk kelompok <em>Al-Manshubat</em> (isim yang wajib dibaca nashab/fathah) yang melengkapi makna kalimat dengan fungsi spesifik.',
            points: [
              '<strong>Maf\'ul Muthlaq (المفعول المطلق):</strong> Mashdar manshub yang berasal dari lafaz fi\'il yang sama untuk menguatkan makna (ta\'kid), menjelaskan jenis (nau\'), atau jumlah (\'adad).',
              '<strong>Maf\'ul li-Ajlih (المفعول لأجله):</strong> Isim mashdar manshub (umumnya perbuatan hati/niat) yang menjelaskan sebab atau alasan terjadinya fi\'il (menjawab "mengapa").',
              '<strong>Maf\'ul Ma\'ah (المفعول معه):</strong> Isim manshub yang terletak setelah <em>wau ma\'iyyah</em> (و yang bermakna "bersama/menyertai", bukan kata sambung biasa).'
            ],
            formulas: [
              'Maf\'ul Muthlaq: فِعْلٌ + مَصْدَرٌ مِنْ لَفْظِهِ (Contoh: قَرَأْتُ قِرَاءَةً)\nMaf\'ul li-Ajlih: فِعْلٌ + مَصْدَرٌ قَلْبِيٌّ لِلتَّعْلِيلِ (Contoh: قُمْتُ احْتِرَامًا)\nMaf\'ul Ma\'ah: فِعْلٌ + وَ (بِمَعْنَى مَعَ) + اِسْمٌ مَنْصُوبٌ (Contoh: سِرْتُ وَالشَّاطِئَ)'
            ],
            example: '1) فَرِحْتُ فَرَحًا شَدِيدًا (Maf\'ul Muthlaq) | 2) أَدْرُسُ طَلَبًا لِلْعِلْمِ (Maf\'ul li-Ajlih) | 3) جَاءَ الطَّالِبُ وَطُلُوعَ الشَّمْسِ (Maf\'ul Ma\'ah).',
            tip: 'Kisi-kisi menguji definisi nahwu dan penentuan istilah dari uraian definisi—ingat kata kunci: "seakar dengan fi\'il" = Muthlaq; "menjelaskan sebab" = li-Ajlih; "setelah wau ma\'iyyah" = Ma\'ah.'
          },
          {
            name: 'Taukid, Mulhaq bil-Mutsanna, Af\'alul Khamsah & Al-Ibdal',
            summary: 'Materi lanjutan Modul KIBAR 3 Level 2 (hal. 160–175) yang menguji penguat makna (Taukid), kata yang disamakan dengan mutsanna, lima bentuk fi\'il mudhari\', serta perubahan huruf (Al-Ibdal).',
            points: [
              '<strong>Taukid (التوكيد):</strong> Penguat kata sebelumnya, terdiri dari <em>Taukid Lafzhi</em> (pengulangan lafaz) dan <em>Taukid Ma\'nawi</em> (memakai kata <em>نَفْسُ، عَيْنُ، كُلُّ، جَمِيعُ، كِلَا، كِلْتَا</em> yang bersambung dhamir).',
              '<strong>Mulhaq bil-Mutsanna (الملحق بالمثنى):</strong> Kata bermakna dua yang i\'rabnya mengikuti mutsanna (rafa\' dengan alif, nashab/jar dengan ya\'), seperti <em>اِثْنَانِ، اِثْنَتَانِ، كِلَا، كِلْتَا</em> (bila bersambung dhamir).',
              '<strong>Af\'alul Khamsah (الأفعال الخمسة):</strong> Fi\'il mudhari\' yang bersambung alif itsnain, wau jama\'ah, atau ya\' mukhathabah (<em>يَفْعَلَانِ، تَفْعَلَانِ، يَفْعَلُونَ، تَفْعَلُونَ، تَفْعَلِينَ</em>); marfu\' dengan tsubutun nun, manshub/majzum dengan hadzfun nun.',
              '<strong>Al-Ibdal (الإبدال):</strong> Penggantian huruf untuk meringankan pelafalan, seperti perubahan ت pada wazan اِفْتَعَلَ menjadi د setelah huruf ز pada kata <em>اِزْدَحَمَ</em> (asalnya <em>اِزْتَحَمَ</em>).'
            ],
            example: 'حَضَرَ الطُّلَّابُ كُلُّهُمْ (Taukid Ma\'nawi) | جَاءَ الطَّالِبَانِ كِلَاهُمَا (Mulhaq bil-Mutsanna) | لَنْ تَنَالُوا الْبِرَّ (Af\'alul Khamsah manshub dengan hadzfun nun).',
            tip: 'Perhatikan syarat Taukid Ma\'nawi dan كِلَا/كِلْتَا: wajib bersambung dengan dhamir yang cocok dengan muakkad-nya!'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Pada kalimat syarat "إِنْ تَجْتَهِدْ فِي دُرُوسِكَ تَنْجَحْ"، tanda jazm pada fi\'il syarat "تَجْتَهِدْ" adalah...',
        options: ['Dhammah', 'Fathah', 'Sukun', 'Hadzfun Nun'],
        answer: 2,
        explanation: 'تَجْتَهِدْ adalah fi\'il mudhari\' shahihul akhir (tidak diakhiri huruf illat atau nun jamak), sehingga tanda jazmnya adalah sukun.'
      },
      {
        type: 'pg',
        stem: 'Isim manshub yang disebutkan untuk menjelaskan sebab atau alasan terjadinya suatu perbuatan (seperti kata "احْتِرَامًا" dalam kalimat قُمْتُ احْتِرَامًا لِلْأُسْتَاذِ) disebut...',
        options: ['Maf\'ul Bih (مفعول به)', 'Maf\'ul Muthlaq (مفعول مطلق)', 'Maf\'ul li-Ajlih (مفعول لأجله)', 'Maf\'ul Ma\'ah (مفعول معه)'],
        answer: 2,
        explanation: 'Maf\'ul li-Ajlih menjelaskan alasan/tujuan dilakukannya perbuatan (menjawab pertanyaan "mengapa").'
      },
      {
        type: 'pg',
        stem: 'Pada kalimat "سِرْتُ وَالشَّاطِئَ" (Aku berjalan menyusuri pantai), kata "الشَّاطِئَ" berkedudukan sebagai...',
        options: ['Maf\'ul Ma\'ah', 'Maf\'ul Muthlaq', 'Khabar', 'Mubtada\''],
        answer: 0,
        explanation: 'Kata yang terletak setelah wawu ma\'iyyah (بمعنى مع / bersama) dan dibaca manshub disebut Maf\'ul Ma\'ah.'
      },
      {
        type: 'pg',
        stem: 'Mashdar manshub yang berasal dari lafaz fi\'il yang sama untuk menguatkan makna atau menjelaskan jenis/bilangan perbuatan (contoh: فَرِحْتُ فَرَحًا شَدِيدًا) disebut...',
        options: ['Maf\'ul li-Ajlih', 'Maf\'ul Muthlaq', 'Na\'ibul Fa\'il', 'Hal'],
        answer: 1,
        explanation: 'Maf\'ul Muthlaq adalah mashdar yang seakar dengan fi\'il sebelumnya.'
      },
      {
        type: 'pg',
        stem: 'Fi\'il mudhari\' dari dhamir "نَحْنُ" pada kalimat "نَحْنُ ........ إِلَى الْمَكْتَبَةِ كُلَّ يَوْمٍ" adalah...',
        options: ['أَذْهَبُ', 'تَذْهَبُ', 'نَذْهَبُ', 'يَذْهَبُونَ'],
        answer: 2,
        explanation: 'Dhamir نَحْنُ diawali huruf mudhara\'ah نَ → نَذْهَبُ.'
      },
      {
        type: 'essay',
        stem: 'Buatlah 2 kalimat sederhana dalam bahasa Arab: satu kalimat mengandung Maf\'ul li-Ajlih dan satu kalimat mengandung Maf\'ul Muthlaq!',
        rubric: 'Maf\'ul li-Ajlih: أَدْرُسُ طَلَبًا لِلْعِلْمِ (atau قُمْتُ إِكْرَامًا لِلْمُعَلِّمِ). Maf\'ul Muthlaq: قَرَأْتُ الْكِتَابَ قِرَاءَةً جَيِّدَةً.'
      }
    ]
  },
  {
    id: 'ppkn',
    title: 'Pendidikan Pancasila dan Kewarganegaraan',
    date: '2026-12-26',
    dayLabel: 'Sabtu, 26 Desember',
    session: 'Sesi 2 · 09.30–10.30',
    timeStart: '09.30',
    durationMinutes: 60,
    officialFormat: '60 menit · 35 soal + 5 uraian',
    topics: [
      {
        title: 'Pancasila sebagai Dasar Negara, Ideologi & Pandangan Hidup',
        subtopics: [
          {
            name: 'Tiga Fungsi Pokok Pancasila & Ideologi Terbuka',
            summary: 'Pancasila menjadi fondasi kehidupan bernegara dengan tiga fungsi pokok utama serta sifatnya yang terbuka terhadap dinamika perkembangan zaman tanpa mengubah nilai dasarnya.',
            points: [
              '<strong>1. Dasar Negara:</strong> Sumber dari segala sumber hukum dan landasan penyelenggaraan pemerintahan serta peraturan perundang-undangan.',
              '<strong>2. Pandangan Hidup Bangsa:</strong> Pedoman sikap, perilaku, dan pegangan moral bangsa Indonesia dalam kehidupan sehari-hari.',
              '<strong>3. Ideologi Negara:</strong> Sistem gagasan dan cita-cita luhur bersama yang mengarahkan tujuan nasional bangsa.',
              '<strong>Sifat Ideologi Terbuka:</strong> Nilai <em>dasar</em> (5 sila) bersifat tetap; nilai <em>instrumental</em> (UUD, UU, kebijakan pemerintah) dan nilai <em>praksis</em> (praktik sehari-hari) berkembang dinamis.'
            ],
            formulas: [
              'Hierarki Nilai Ideologi Terbuka:\nNilai Dasar (Tetap / 5 Sila) → Nilai Instrumental (Peraturan/Kebijakan) → Nilai Praksis (Perilaku Nyata)'
            ],
            example: 'Kebijakan pemerintah mengatur etika kecerdasan buatan (AI) agar tetap menghargai martabat manusia dan persatuan bangsa adalah bentuk nilai instrumental Pancasila.',
            tip: 'Hafalkan tiga fungsi pokok Pancasila (Dasar Negara, Pandangan Hidup, Ideologi Negara) karena ditanyakan langsung di kisi-kisi.'
          },
          {
            name: 'Pilar Visi Indonesia Emas 2045',
            summary: 'Visi Indonesia Emas 2045 adalah peta jalan pembangunan jangka panjang menuju negara berdaulat, maju, adil, dan makmur pada usia 100 tahun kemerdekaan RI.',
            points: [
              '<strong>Pilar 1:</strong> Pembangunan Manusia serta Penguasaan Ilmu Pengetahuan dan Teknologi (IPTEK).',
              '<strong>Pilar 2:</strong> Pembangunan Ekonomi Berkelanjutan.',
              '<strong>Pilar 3:</strong> Pemerataan Pembangunan.',
              '<strong>Pilar 4:</strong> Pemantapan Ketahanan Nasional dan Tata Kelola Kepemerintahan.'
            ],
            example: 'Program beasiswa riset dan hilirisasi industri hijau mendukung Pilar 1 dan Pilar 2 Visi Indonesia 2045.',
            tip: 'Kisi-kisi menguji soal pengecualian pilar Visi Indonesia 2045—hafalkan keempat pilar resminya!'
          }
        ]
      },
      {
        title: 'Pengamalan Sila, Keterkaitan Antarsila & Demokrasi',
        subtopics: [
          {
            name: 'Keterkaitan Antarsila (Sila 1–5)',
            summary: 'Kelima sila Pancasila bersifat hierarkis-piramidal dan merupakan satu kesatuan organis yang saling menjiwai serta tidak dapat dipisahkan.',
            points: [
              '<strong>Hubungan Sila 1 & Sila 2:</strong> Ketuhanan Yang Maha Esa menjiwai penghormatan terhadap martabat dan hak asasi sesama manusia (contoh: menghormati kebebasan beribadah pemeluk agama lain).',
              '<strong>Hubungan Sila 1 & Sila 3:</strong> Nilai spiritualitas memperkuat persatuan dan toleransi dalam keberagaman bangsa.',
              '<strong>Sila 4 di Sekolah:</strong> Rapat kelas atau pemilihan pengurus OSIS dengan musyawarah mufakat dan menghargai pendapat berbeda.',
              '<strong>Cita-Cita Sila 5:</strong> Terwujudnya keadilan sosial dan kesejahteraan yang merata bagi seluruh rakyat Indonesia.'
            ],
            example: 'Siswa beragama berbeda saling menjaga ketenangan saat perayaan hari besar keagamaan → mencerminkan keterkaitan Sila 1, 2, dan 3.',
            tip: 'Pada soal studi kasus sekolah/masyarakat, cari inti perilakunya: ibadah/toleransi (1), kemanusiaan (2), persatuan (3), musyawarah (4), atau keadilan/kesejahteraan (5).'
          },
          {
            name: 'Demokrasi Pancasila Era Reformasi, Amendemen UUD & Pasal 33',
            summary: 'Sistem ketatanegaraan Indonesia menjabarkan kedaulatan rakyat dalam UUD NRI Tahun 1945 yang telah mengalami empat kali amendemen (1999–2002) serta ekonomi demokrasi berdasarkan Pasal 33.',
            points: [
              '<strong>Pasal 1 ayat (2) UUD NRI 1945:</strong> "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."',
              '<strong>Prinsip yang Dipertahankan dalam Amendemen UUD 1945:</strong> Pembukaan UUD 1945 tidak diubah, bentuk Negara Kesatuan Republik Indonesia (NKRI), sistem pemerintahan presidensial, dan penjelasan yang bersifat normatif dimasukkan ke batang tubuh.',
              '<strong>Karakteristik Demokrasi Pancasila Era Reformasi:</strong> Pemilu langsung (presiden, DPR/DPD/DPRD), kebebasan pers & berserikat yang bertanggung jawab, multipartai, serta mekanisme <em>checks and balances</em>.',
              '<strong>Ekonomi Demokrasi (Pasal 33 UUD 1945):</strong> Perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan; cabang produksi penting dan bumi/air/kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran rakyat.'
            ],
            example: 'Pemilu langsung dan pembatasan masa jabatan presiden maksimal 2 periode mencegah kekuasaan absolut di era Reformasi.',
            tip: 'Hafalkan bunyi Pasal 1 ayat (2) UUD 1945 pasca-amendemen dan 4 prinsip dasar yang tidak diubah saat amendemen!'
          }
        ]
      }
    ],
    questions: [
      {
        type: 'pg',
        stem: 'Dalam rapat kelas, siswa menentukan rangkaian kegiatan 17 Agustus melalui kesepakatan bersama dengan menghargai seluruh usulan teman. Sikap tersebut merupakan pengamalan Pancasila terutama sila...',
        options: ['Pertama', 'Kedua', 'Keempat', 'Kelima'],
        answer: 2,
        explanation: 'Mengambil keputusan bersama melalui musyawarah untuk mufakat merupakan pengamalan Sila Keempat.'
      },
      {
        type: 'pg',
        stem: 'Berikut ini yang merupakan tiga fungsi pokok Pancasila bagi bangsa dan negara Indonesia adalah...',
        options: [
          'Dasar Negara, Pandangan Hidup Bangsa, dan Ideologi Negara',
          'Undang-Undang Dasar, Peraturan Pemerintah, dan Perjanjian Internasional',
          'Lambang Negara, Lagu Kebangsaan, dan Bahasa Persatuan',
          'Sistem Ekonomi, Sistem Politik, dan Sistem Pertahanan'
        ],
        answer: 0,
        explanation: 'Tiga fungsi pokok Pancasila adalah sebagai Dasar Negara, Pandangan Hidup Bangsa, dan Ideologi Negara.'
      },
      {
        type: 'pg',
        stem: 'Berikut ini yang BUKAN termasuk dalam 4 Pilar Visi Indonesia Emas 2045 adalah...',
        options: [
          'Pembangunan Manusia serta Penguasaan Ilmu Pengetahuan dan Teknologi',
          'Pembangunan Ekonomi Berkelanjutan',
          'Pemerataan Pembangunan',
          'Sentralisasi Penuh Kekuasaan Pemerintah Pusat Tanpa Otonomi Daerah'
        ],
        answer: 3,
        explanation: 'Empat pilar Visi Indonesia 2045 meliputi SDM & IPTEK, ekonomi berkelanjutan, pemerataan pembangunan, serta ketahanan nasional & tata kelola pemerintahan.'
      },
      {
        type: 'pg',
        stem: 'Sikap saling menghormati kebebasan beribadah pemeluk agama lain demi menjaga kerukunan dan martabat kemanusiaan menunjukkan keterkaitan erat antara sila...',
        options: [
          'Pertama dan Kedua',
          'Kedua dan Kelima',
          'Ketiga dan Keempat',
          'Keempat dan Kelima'
        ],
        answer: 0,
        explanation: 'Kebebasan beragama (Sila ke-1) yang menghormati hak dan martabat sesama manusia (Sila ke-2).'
      },
      {
        type: 'pg',
        stem: 'Cita-cita utama yang ingin diwujudkan melalui pengamalan Sila Kelima Pancasila adalah...',
        options: [
          'Kebebasan mutlak tanpa batas hukum',
          'Terwujudnya keadilan sosial dan kesejahteraan yang merata bagi seluruh rakyat Indonesia',
          'Penyeragaman seluruh budaya daerah',
          'Dominasi kelompok mayoritas dalam ekonomi'
        ],
        answer: 1,
        explanation: 'Sila ke-5 berorientasi pada keadilan sosial dan pemerataan kesejahteraan seluruh rakyat.'
      },
      {
        type: 'essay',
        stem: 'Jelaskan mengapa Pancasila disebut sebagai ideologi terbuka dan berikan dua contoh aktualisasinya dalam kebijakan pemerintah atau kehidupan siswa di sekolah!',
        rubric: 'Ideologi terbuka: nilai dasar tetap, nilai instrumental & praksis berkembang sesuai zaman. Contoh: regulasi literasi digital/AI berdasarkan nilai Pancasila, musyawarah OSIS yang inklusif, dan program pemerataan akses pendidikan.'
      }
    ]
  }
];
