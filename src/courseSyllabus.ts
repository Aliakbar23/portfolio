import { Course, StudyTopic, QuickQuiz } from "./types";

export type CourseDetails = Omit<Course, "name" | "sks" | "grade">;

export const courseSyllabus: Record<string, CourseDetails> = {
  // ── SEMESTER 1 ──
  "Pendidikan Agama Islam": {
    description: "Mempelajari nilai-nilai luhur keislaman, pembentukan akhlak mulia, dan integrasi moral spiritual dalam dunia akademik dan karir profesional teknologi informasi.",
    topics: [
      {
        title: "Tauhid dan Keimanan",
        description: "Menanamkan nilai ketuhanan sebagai basis pondasi moralitas diri.",
        keyConcept: "Fondasi keimanan yang kokoh melahirkan integritas moral tinggi (akhlakul karimah) di kehidupan nyata."
      },
      {
        title: "Akhlakul Karimah",
        description: "Mengembangkan karakter terpuji, etika sosial, kejujuran, dan sopan santun universal.",
        keyConcept: "Sikap amanah (dapat dipercaya) merupakan kunci sukses berkolaborasi di lingkungan industri."
      },
      {
        title: "Integrasi Islam & Sains",
        description: "Mendalami sejarah emas keilmuan Islam serta integrasi nilai etis keagamaan dalam perkembangan IPTEK modern.",
        keyConcept: "Teknologi tanpa bimbingan moral bisa merusak, sementara moral tanpa teknologi akan tertinggal."
      },
      {
        title: "Muamalah & Etika Kerja",
        description: "Prinsip keadilan, anti-korupsi, kebaikan bersama (maslahah), dan tanggung jawab dalam bekerja.",
        keyConcept: "Bekerja secara profesional dan jujur adalah bentuk ibadah nyata dalam kehidupan sehari-hari."
      }
    ],
    quizzes: [
      {
        question: "Di bawah ini, manakah yang merupakan salah satu etika kerja utama dalam konsep Islam?",
        options: [
          "Mengejar materi sebesar-besarnya tanpa peduli cara",
          "Amanah (jujur dan bertanggung jawab)",
          "Menghindari penggunaan teknologi modern",
          "Menyelesaikan pekerjaan secara asal-asalan"
        ],
        correctIndex: 1,
        explanation: "Amanah yang berarti dapat dipercaya, jujur, serta bertanggung jawab penuh atas tugas yang diberikan adalah fondasi utama etika kerja dalam Islam."
      },
      {
        question: "Bagaimanakah integrasi terbaik antara sains/teknologi dan iman dalam pandangan Islam?",
        options: [
          "Menggunakan sains untuk membuktikan hal gaib secara mutlak",
          "Menolak perkembangan sains karena bertentangan dengan tradisi kuno",
          "Memanfaatkan sains dan teknologi demi maslahat umat dengan berlandaskan etika moralitas keagamaan",
          "Mementingkan sains saja dan mengesampingkan nilai-nilai ketuhanan"
        ],
        correctIndex: 2,
        explanation: "Integrasi terbaik adalah memanfaatkan sains dan teknologi untuk kemaslahatan manusia dengan dipandu oleh nilai etika moral keagamaan agar tidak disalahgunakan."
      },
      {
        question: "Apakah arti dari sifat 'Siddiq' yang harus diteladani dalam kehidupan profesional sehari-hari?",
        options: [
          "Jujur dan selaras antara ucapan dengan perbuatan",
          "Menyampaikan informasi penting hanya jika dibayar",
          "Cerdas mencari celah hukum untuk keuntungan pribadi",
          "Bisa dipercaya memegang rahasia kejahatan"
        ],
        correctIndex: 0,
        explanation: "Siddiq berarti jujur dan benar. Dalam dunia kerja, sifat ini terwujud dalam bentuk kejujuran profesional serta konsistensi antara perkataan dan perbuatan."
      }
    ]
  },
  "Pengantar Teknologi Informasi": {
    description: "Pengenalan komprehensif dasar-dasar teknologi informasi, meliputi hardware, software, jaringan, basis data, serta tren teknologi masa kini.",
    topics: [
      {
        title: "Sistem Komputer & Hardware",
        description: "Mengupas komponen fisik komputer seperti CPU, GPU, memori, input-output, serta siklus pemrosesan informasi.",
        keyConcept: "Arsitektur Von Neumann membagi komputer menjadi unit input, CPU, memori, dan unit output."
      },
      {
        title: "Sistem Operasi & Software",
        description: "Mempelajari fungsi dasar Sistem Operasi (OS) dan klasifikasi perangkat lunak aplikasi.",
        keyConcept: "OS bertindak sebagai mediator yang menjembatani interaksi hardware dengan program aplikasi pengguna."
      },
      {
        title: "Dasar Jaringan & Internet",
        description: "Konsep dasar komunikasi data, protokol internet (TCP/IP), dan cara kerja jaringan global.",
        keyConcept: "IP Address berfungsi sebagai alamat unik perangkat di jaringan untuk bertukar data secara tepat sasaran."
      },
      {
        title: "Tren Teknologi Modern",
        description: "Eksplorasi konsep awal Cloud Computing, Internet of Things (IoT), Big Data, dan Artificial Intelligence.",
        keyConcept: "Teknologi digital modern berfokus pada skalabilitas, otomatisasi, dan pemrosesan data cerdas."
      }
    ],
    quizzes: [
      {
        question: "Apakah fungsi utama dari Sistem Operasi (Operating System) dalam komputer?",
        options: [
          "Membuat file presentasi secara otomatis",
          "Mengirim email ke server web eksternal",
          "Mengelas sirkuit elektronik motherboard",
          "Mengelola resource hardware dan software serta menyediakan interface pengguna"
        ],
        correctIndex: 3,
        explanation: "Sistem Operasi mengelola seluruh sumber daya perangkat keras dan lunak komputer serta bertindak sebagai perantara komunikasi antara program dengan hardware."
      },
      {
        question: "Manakah jenis memori komputer di bawah ini yang sifatnya mudah hilang datanya saat komputer dimatikan (volatile)?",
        options: [
          "RAM (Random Access Memory)",
          "Hard Disk Drive (HDD)",
          "Flash Disk USB",
          "ROM (Read Only Memory)"
        ],
        correctIndex: 0,
        explanation: "RAM adalah memori volatile yang datanya akan terhapus total ketika aliran listrik komputer terputus (dimatikan)."
      },
      {
        question: "Protokol standar global yang digunakan untuk mengatur komunikasi data di jaringan Internet adalah?",
        options: [
          "HTTP saja tanpa enkripsi",
          "TCP/IP (Transmission Control Protocol / Internet Protocol)",
          "FTP untuk transfer gambar grafis",
          "SMTP untuk jaringan nirkabel lokal"
        ],
        correctIndex: 1,
        explanation: "TCP/IP adalah suite protokol standar komunikasi global yang menyatukan komputer-komputer di seluruh dunia dalam jaringan internet."
      }
    ]
  },
  "Matematika Dasar": {
    description: "Menanamkan logika matematika kuat, analisis kalkulus fungsi riil, limit, turunan, dan integral untuk pemecahan masalah algoritma komputasi.",
    topics: [
      {
        title: "Fungsi dan Grafik",
        description: "Memahami domain, kodomain, jenis-jenis fungsi (linier, kuadrat, eksponensial), dan teknik pemetaan koordinat.",
        keyConcept: "Fungsi f(x) memetakan setiap elemen x tepat ke satu elemen y di kodomain."
      },
      {
        title: "Limit dan Kekontinuan",
        description: "Mempelajari perilaku nilai fungsi ketika mendekati suatu titik tertentu secara tak terhingga.",
        keyConcept: "Konsep limit mendefinisikan kemiringan kurva dan menjadi pintu gerbang kalkulus modern."
      },
      {
        title: "Turunan (Diferensial)",
        description: "Menghitung laju perubahan nilai fungsi secara instan dan menggunakannya untuk optimasi nilai maksimum/minimum.",
        keyConcept: "Turunan f'(x) mewakili kemiringan (gradien) garis singgung kurva f(x) di titik x."
      },
      {
        title: "Integral (Akumulasi Nilai)",
        description: "Mendalami integral tentu dan tak tentu sebagai luasan di bawah kurva dan anti-turunan.",
        keyConcept: "Teorema Dasar Kalkulus menghubungkan diferensiasi dengan integrasi sebagai operasi yang berkebalikan."
      }
    ],
    quizzes: [
      {
        question: "Jika f(x) = 4x^3 + 5x^2 - 3, berapakah turunan pertama dari fungsi tersebut (f'(x))?",
        options: [
          "f'(x) = 12x^2 + 10x",
          "f'(x) = 4x^2 + 5x",
          "f'(x) = 12x^3 + 10x^2",
          "f'(x) = 8x^2 + 10"
        ],
        correctIndex: 0,
        explanation: "Menggunakan aturan turunan pangkat d/dx(x^n) = n*x^(n-1), turunan dari 4x^3 adalah 12x^2, turunan dari 5x^2 adalah 10x, dan turunan dari -3 (konstanta) adalah 0. Sehingga hasilnya 12x^2 + 10x."
      },
      {
        question: "Berapakah hasil nilai dari limit x mendekati 3 untuk fungsi f(x) = (x^2 - 9) / (x - 3)?",
        options: [
          "0",
          "3",
          "6",
          "Tak terdefinisi"
        ],
        correctIndex: 2,
        explanation: "Bentuk (x^2 - 9) dapat difaktorkan menjadi (x - 3)(x + 3). Elemen (x - 3) di pembilang dan penyebut saling meniadakan, menyisakan fungsi (x + 3). Evaluasi limit ketika x mendekati 3: 3 + 3 = 6."
      },
      {
        question: "Manakah konsep di bawah ini yang paling tepat menggambarkan makna dari integral tentu?",
        options: [
          "Menghitung kemiringan garis singgung di satu titik kurva secara instan",
          "Mengukur luas daerah di bawah kurva fungsi dalam batas wilayah tertentu",
          "Mencari nilai titik belok maksimum dari fungsi kuadrat",
          "Mengalikan fungsi x dengan konstanta nol secara berulang"
        ],
        correctIndex: 1,
        explanation: "Integral tentu mewakili akumulasi penjumlahan kontinu, yang secara geometris diartikan sebagai pengukuran luas daerah di bawah kurva f(x) dalam batasan interval tertentu."
      }
    ]
  },
  "Komputer Desain": {
    description: "Mempelajari dasar desain grafis komunikasi visual, teori warna, tipografi, manipulasi foto bitmap, dan kreasi ilustrasi vektor secara digital.",
    topics: [
      {
        title: "Prinsip Desain & Teori Warna",
        description: "Dasar komposisi visual: keseimbangan, kontras, ritme, hirarki informasi, serta psikologi pemilihan skema warna.",
        keyConcept: "Model warna RGB digunakan untuk layar digital (emisi cahaya), sedangkan CMYK digunakan untuk media cetak."
      },
      {
        title: "Vektor vs Raster (Bitmap)",
        description: "Perbedaan fundamental berkas gambar berbasis koordinat rumus matematis (vektor) dengan kisi-kisi titik warna piksel (raster).",
        keyConcept: "Gambar vektor dapat diperbesar tanpa kehilangan ketajaman detail sedikit pun karena dihitung ulang secara matematis."
      },
      {
        title: "Manipulasi Foto (Photoshop)",
        description: "Teknik manipulasi foto bitmap: penggunaan masking, clipping mask, adjustment layer, retouching, dan komposisi gambar.",
        keyConcept: "Non-destructive editing dilakukan menggunakan adjustment layer dan mask agar piksel asli gambar tetap aman."
      },
      {
        title: "Desain Ilustrasi (Illustrator)",
        description: "Memanfaatkan alat pembentuk vektor (Pen Tool, Pathfinder, Shape Builder) untuk mendesain logo, ikon, dan layout media cetak.",
        keyConcept: "Pen tool melatih kontrol kurva bezier matematis untuk menciptakan lekukan vektor presisi tinggi."
      }
    ],
    quizzes: [
      {
        question: "Apakah keuntungan utama menggunakan desain berbasis vektor dibandingkan bitmap (raster)?",
        options: [
          "File desain vektor berukuran jauh lebih besar dari bitmap",
          "Desain vektor memiliki kedalaman warna foto realistis secara alami",
          "Desain vektor dapat diperbesar berukuran berapapun tanpa pecah atau buram",
          "Desain vektor hanya bisa diedit dengan smartphone layar sentuh"
        ],
        correctIndex: 2,
        explanation: "Desain vektor dibentuk oleh kurva dan rumus matematika, sehingga skalabilitasnya sempurna dan tidak akan mengalami degradasi kualitas (pecah/blur) saat diperbesar."
      },
      {
        question: "Model warna manakah yang paling direkomendasikan untuk karya desain yang ditujukan untuk dicetak fisik di kertas/baliho?",
        options: [
          "RGB (Red, Green, Blue)",
          "CMYK (Cyan, Magenta, Yellow, Key Black)",
          "HSV (Hue, Saturation, Value)",
          "Grayscale monokrom"
        ],
        correctIndex: 1,
        explanation: "CMYK adalah sistem warna berbasis pigmen pencampuran tinta cetak, menjadikannya standar industri mutlak untuk keperluan cetak fisik luar ruangan maupun dokumen kertas."
      },
      {
        question: "Fungsi dari fitur 'Masking' di dalam aplikasi manipulasi foto seperti Adobe Photoshop adalah?",
        options: [
          "Menghapus bagian piksel gambar secara permanen dan merusak file asli",
          "Menyembunyikan atau menampilkan bagian tertentu dari layer gambar secara non-destructive",
          "Mengubah gambar raster menjadi vektor secara otomatis dalam 3 detik",
          "Membuat gambar tampak lebih redup dengan filter pencahayaan biner"
        ],
        correctIndex: 1,
        explanation: "Masking bertugas menyembunyikan (warna hitam) atau memunculkan (warna putih) bagian layer secara fleksibel tanpa memotong atau menghapus piksel asli (non-destructive)."
      }
    ]
  },
  "Algoritma Pemrograman": {
    description: "Mempelajari pemikiran komputasional dasar, mendesain instruksi logis terstruktur lewat flowchart/pseudocode, dan mengimplementasikannya dalam bahasa C.",
    topics: [
      {
        title: "Logika Algoritma & Flowchart",
        description: "Membuat representasi logika terstruktur menggunakan diagram alir (flowchart) dan bahasa semu (pseudocode).",
        keyConcept: "Algoritma adalah deretan langkah logis terbatas untuk menyelesaikan masalah tertentu secara efisien."
      },
      {
        title: "Struktur Kontrol (Percabangan & Perulangan)",
        description: "Mengontrol jalannya eksekusi program dengan conditional branching (if-else, switch) dan looping (for, while, do-while).",
        keyConcept: "Struktur kontrol mengarahkan CPU untuk mengambil keputusan logis dan mengulangi tugas tertentu."
      },
      {
        title: "Fungsi dan Modularitas",
        description: "Memecah kode program besar menjadi modul-modul fungsi mandiri yang reusable dan mudah dirawat.",
        keyConcept: "Fungsi membagi masalah kompleks menjadi sub-masalah kecil (Divide and Conquer)."
      },
      {
        title: "Array & Pengalamatan Pointer Dasar",
        description: "Dasar penyimpanan koleksi data sejenis (array) dan pemahaman alokasi memori menggunakan alamat langsung pointer.",
        keyConcept: "Pointer menyimpan alamat memori fisik variabel lain, memberikan efisiensi akses di tingkat rendah."
      }
    ],
    quizzes: [
      {
        question: "Jika di dalam bahasa C dideklarasikan instruksi: int x = 5 % 2; berapakah nilai variabel x?",
        options: [
          "2",
          "1",
          "2.5",
          "0"
        ],
        correctIndex: 1,
        explanation: "Operator '%' (modulo) bertugas mengembalikan sisa hasil pembagian bulat. Angka 5 dibagi 2 menghasilkan 2 dengan sisa pembagian 1. Maka, x bernilai 1."
      },
      {
        question: "Struktur perulangan manakah yang menjamin blok kode di dalamnya minimal akan dieksekusi sebanyak satu kali meskipun kondisi bernilai FALSE sejak awal?",
        options: [
          "for loop",
          "while loop",
          "do-while loop",
          "if-else conditional"
        ],
        correctIndex: 2,
        explanation: "Perulangan do-while mengeksekusi blok kode terlebih dahulu sebelum melakukan pengecekan kondisi logis di akhir pernyataan. Sehingga, minimal berjalan 1 kali."
      },
      {
        question: "Apakah yang disimpan di dalam sebuah variabel bertipe Pointer pada pemrograman tingkat rendah?",
        options: [
          "Nilai bilangan bulat konstan",
          "Nama alias dari variabel global",
          "Kumpulan karakter string dinamis",
          "Alamat lokasi memori fisik variabel lain"
        ],
        correctIndex: 3,
        explanation: "Pointer adalah variabel khusus yang menyimpan alamat lokasi memori fisik dari variabel lain, bukan menyimpan nilai datanya secara langsung."
      }
    ]
  },
  "Arsitek Komputer": {
    description: "Mengupas bagian dalam komputer: sistem bilangan biner, gerbang logika digital, sirkuit aritmatika ALU, register, memori cache, dan set instruksi CPU.",
    topics: [
      {
        title: "Biner & Aljabar Boolean",
        description: "Sistem bilangan komputer (biner, oktal, heksadesimal) dan logika Boolean dasar penyusun sirkuit terpadu.",
        keyConcept: "Gerbang logika (AND, OR, NOT, XOR) adalah fondasi perangkat keras komputer untuk memproses sinyal listrik."
      },
      {
        title: "Siklus Kerja CPU (Instruction Cycle)",
        description: "Alur eksekusi prosesor modern: mengambil instruksi (Fetch), menerjemahkan (Decode), dan menjalankan perintah (Execute).",
        keyConcept: "Program Counter (PC) melacak alamat instruksi berikutnya di memori utama RAM yang akan dieksekusi CPU."
      },
      {
        title: "Arsitektur Memori Hierarkis",
        description: "Mengoptimalkan biaya dan kecepatan akses: dari register internal CPU, Cache L1/L2/L3, RAM, hingga media penyimpanan sekunder.",
        keyConcept: "Prinsip Locality of Reference memungkinkan Cache Memory berkecepatan tinggi menyediakan data sebelum CPU meminta RAM."
      },
      {
        title: "Set Instruksi & Bahasa Assembly",
        description: "Memahami antarmuka instruksi mesin tingkat rendah (Assembly) yang dipahami oleh prosesor fisik.",
        keyConcept: "Assembly memetakan instruksi kode biner mesin langsung ke kode mnemonik yang ramah manusia."
      }
    ],
    quizzes: [
      {
        question: "Manakah komponen dari CPU yang bertanggung jawab langsung untuk melakukan perhitungan aritmatika dan logika?",
        options: [
          "Control Unit",
          "Register",
          "Cache L1",
          "ALU (Arithmetic Logic Unit)"
        ],
        correctIndex: 3,
        explanation: "ALU (Arithmetic Logic Unit) adalah bagian dari prosesor (CPU) yang didesain khusus untuk menjalankan operasi perhitungan matematika dan logika Boolean."
      },
      {
        question: "Gerbang logika manakah yang akan menghasilkan output TRUE (1) hanya jika kedua inputnya bernilai berbeda?",
        options: [
          "XOR",
          "AND",
          "OR",
          "NAND"
        ],
        correctIndex: 0,
        explanation: "Gerbang XOR (Exclusive OR) menghasilkan output TRUE (1) jika salah satu input bernilai berbeda (misal 1 dan 0). Jika keduanya sama (0 dan 0 atau 1 and 1), outputnya FALSE (0)."
      },
      {
        question: "Register internal CPU manakah yang berfungsi memegang alamat memori instruksi selanjutnya yang akan diproses?",
        options: [
          "Instruction Register (IR)",
          "Program Counter (PC)",
          "Accumulator",
          "Memory Buffer Register (MBR)"
        ],
        correctIndex: 1,
        explanation: "Program Counter (PC) bertugas memegang atau menunjuk alamat instruksi berikutnya di memori utama RAM yang siap diambil (fetch) untuk dieksekusi."
      }
    ]
  },

  // ── SEMESTER 2 ──
  "Metode Numerik": {
    description: "Pemecahan permasalahan matematika kompleks secara hampiran menggunakan algoritma komputasi numerik ketika metode analitis eksak sulit dilakukan.",
    topics: [
      {
        title: "Analisis Galat (Error Analysis)",
        description: "Memahami galat bawaan, galat pembulatan (round-off), galat pemotongan (truncation), dan propagasi galat komputer.",
        keyConcept: "Representasi angka float di komputer memiliki presisi terbatas yang memicu kemunculan galat pembulatan."
      },
      {
        title: "Pencarian Akar Non-Linier",
        description: "Mempelajari metode tertutup (Bisection, Regula Falsi) dan metode terbuka (Newton-Raphson, Secant) untuk melacak titik f(x) = 0.",
        keyConcept: "Metode Newton-Raphson menggunakan kemiringan turunan fungsi untuk mencapai konvergensi akar dengan cepat."
      },
      {
        title: "Sistem Persamaan Linier (SPL) Numerik",
        description: "Penyelesaian persamaan matriks berdimensi besar dengan metode Eliminasi Gauss, Gauss-Jordan, dan iterasi Gauss-Seidel.",
        keyConcept: "Iterasi Gauss-Seidel memperbarui tebakan variabel secara dinamis untuk menghemat konsumsi memori komputasi SPL."
      },
      {
        title: "Integrasi & Diferensiasi Numerik",
        description: "Teknik hampiran integral dengan aturan Trapesium, Simpson 1/3, Simpson 3/8, serta pendekatan selisih maju/mundur.",
        keyConcept: "Metode Simpson membagi kurva menjadi segmen parabola kecil untuk memperkecil nilai error hampiran integrasi."
      }
    ],
    quizzes: [
      {
        question: "Mengapa metode numerik sangat penting dalam bidang pemrograman komputer?",
        options: [
          "Agar komputer tidak memerlukan memori RAM dalam memproses data",
          "Karena komputer hanya dapat melakukan operasi dasar aritmatika secara cepat untuk menghampiri kalkulus yang kompleks",
          "Untuk mempermudah pembuatan antarmuka grafis (UI/UX) website",
          "Untuk mengubah bahasa pemrograman Java menjadi JavaScript secara langsung"
        ],
        correctIndex: 1,
        explanation: "Banyak masalah matematika dunia nyata yang tidak memiliki solusi analitis eksak. Metode numerik mengubah kalkulus menjadi komputasi operasi matematika sederhana (+, -, *, /) yang sangat cepat diselesaikan komputer."
      },
      {
        question: "Metode numerik manakah yang memanfaatkan garis singgung (turunan fungsi f'(x)) untuk menemukan nilai hampiran akar secara iteratif?",
        options: [
          "Bisection Method",
          "Newton-Raphson Method",
          "Regula Falsi Method",
          "Trapezoidal Rule"
        ],
        correctIndex: 1,
        explanation: "Metode Newton-Raphson adalah metode terbuka yang menggunakan gradien/garis singgung kurva fungsi f(x) di titik tebakan awal untuk mendekati akar fungsi secara kuadratik."
      },
      {
        question: "Apakah yang dimaksud dengan 'Galat Pemotongan' (Truncation Error) di dalam metode numerik?",
        options: [
          "Error akibat komputer membatasi digit angka desimal di memori RAM",
          "Error akibat penghentian deret tak terhingga matematika menjadi jumlah suku yang terbatas",
          "Kesalahan mengetik instruksi variabel di file editor kode",
          "Kesalahan alokasi bandwidth jaringan saat bertukar data biner"
        ],
        correctIndex: 1,
        explanation: "Galat pemotongan terjadi ketika formula deret tak hingga (misal deret Taylor) dihentikan (dipotong) pada suku ke-n tertentu untuk memudahkan perhitungan komputer."
      }
    ]
  },
  "Pemrograman Berorientasi Objek": {
    description: "Mengadopsi paradigma pemrograman modern berbasis Class dan Object di Java, serta penerapan 4 pilar utama: Enkapsulasi, Pewarisan, Polimorfisme, dan Abstraksi.",
    topics: [
      {
        title: "Class, Object, dan Constructor",
        description: "Membuat kerangka cetak biru kelas (class), menginstansiasi objek nyata (object), dan inisialisasi parameter lewat constructor.",
        keyConcept: "Class mendefinisikan blueprint (atribut & metode), sedangkan Object adalah instansi konkret berwujud memori fisik."
      },
      {
        title: "Enkapsulasi & Data Hiding",
        description: "Membatasi akses data sensitif dengan visibilitas private serta menyediakan jalur akses terkontrol menggunakan getter dan setter.",
        keyConcept: "Enkapsulasi melindungi integritas state internal objek dari modifikasi ilegal pihak eksternal."
      },
      {
        title: "Pewarisan (Inheritance)",
        description: "Membentuk hubungan hierarki di mana subclass mewarisi properti dan metode dari superclass, menghindari duplikasi kode.",
        keyConcept: "Pewarisan mendukung reusabilitas kode secara efisien dengan pola relasi 'is-a' (adalah)."
      },
      {
        title: "Polimorfisme & Abstraksi",
        description: "Method overriding/overloading untuk aksi banyak bentuk, serta pembuatan cetak biru abstrak lewat interface & abstract class.",
        keyConcept: "Polimorfisme memungkinkan objek seragam dipanggil dengan respon dinamis bergantung pada tipe instansi aslinya."
      }
    ],
    quizzes: [
      {
        question: "Manakah kata kunci (keyword) di bahasa Java yang digunakan untuk mengimplementasikan pewarisan (inheritance) antar-kelas?",
        options: [
          "implements",
          "inherits",
          "extends",
          "interface"
        ],
        correctIndex: 2,
        explanation: "Di Java, kata kunci 'extends' digunakan agar sebuah kelas turunan (subclass) mewarisi seluruh kemampuan kelas induknya (superclass)."
      },
      {
        question: "Pilar utama OOP manakah yang bertujuan membungkus data/variabel beserta metode pengolahnya serta membatasi akses ilegal dari luar objek?",
        options: [
          "Polimorfisme",
          "Enkapsulasi (Encapsulation)",
          "Pewarisan (Inheritance)",
          "Abstraksi (Abstraction)"
        ],
        correctIndex: 1,
        explanation: "Enkapsulasi melindungi data sensitif dengan modifier private dan hanya membuka akses terbatas lewat metode publik getter dan setter (data hiding)."
      },
      {
        question: "Apakah yang membedakan antara konsep Method Overloading dan Method Overriding di pemrograman berorientasi objek?",
        options: [
          "Overloading memiliki nama method sama dengan parameter berbeda dalam satu kelas, sedangkan Overriding menulis ulang method kelas induk di kelas anak",
          "Overloading khusus untuk class abstrak, sedangkan overriding khusus untuk antarmuka interface",
          "Overloading berjalan di runtime memori, sedangkan overriding berjalan saat proses compile saja",
          "Tidak ada perbedaan secara teknis, keduanya hanya istilah sinonim"
        ],
        correctIndex: 0,
        explanation: "Method Overloading terjadi di satu kelas yang sama (static polymorphism), sedangkan Method Overriding mendefinisikan ulang fungsi warisan superclass di subclass dengan parameter identik (dynamic polymorphism)."
      }
    ]
  },
  "Interaksi Manusia dan Komputer": {
    description: "Mempelajari aspek psikologi pengguna, prinsip kegunaan (usability), perancangan alur wireframe/prototype, dan evaluasi antarmuka digital yang ergonomis.",
    topics: [
      {
        title: "Prinsip Usability (Kegunaan)",
        description: "Mengukur tingkat kemudahan sistem dipelajari (learnability), efisiensi, retensi memori, minimalisasi error, dan kepuasan pengguna.",
        keyConcept: "Sistem yang baik harus berorientasi pada kebutuhan dan kenyamanan cara berpikir manusia pengguna (User-Centered Design)."
      },
      {
        title: "8 Golden Rules Shneiderman",
        description: "Panduan desain antarmuka universal: konsistensi, penyediaan feedback informatif, dialog penutup, penanganan error, hingga kemudahan revert.",
        keyConcept: "Aturan emas Shneiderman berfokus untuk memberikan kontrol penuh bagi kenyamanan interaksi pengguna."
      },
      {
        title: "Wireframing & Prototyping",
        description: "Proses merancang tata letak visual rendah resolusi (wireframe) menuju mock-up interaktif (high-fidelity prototype) menggunakan Figma.",
        keyConcept: "Prototyping meminimalkan resiko kesalahan desain sebelum developer menulis kode program sesungguhnya."
      },
      {
        title: "Evaluasi Heuristik",
        description: "Menguji interface berdasarkan kriteria standar para ahli untuk menemukan kelemahan usability.",
        keyConcept: "Evaluasi Heuristik Nielsen membantu mendeteksi masalah kegunaan sejak dini dengan biaya yang efisien."
      }
    ],
    quizzes: [
      {
        question: "Mana di bawah ini yang paling mewakili prinsip utama dari User-Centered Design (UCD)?",
        options: [
          "Mendesain sistem sesuai keinginan developer secara sepihak",
          "Fokus utama desain dirancang menyesuaikan kebutuhan, batasan, dan perilaku pengguna",
          "Menghilangkan semua teks instruksi dan hanya mengandalkan gambar abstrak",
          "Memaksa pengguna mempelajari instruksi teknis pemrograman agar paham cara memakai web"
        ],
        correctIndex: 1,
        explanation: "User-Centered Design (UCD) menempatkan manusia pengguna (user) sebagai pusat dari setiap keputusan desain antarmuka, alur kerja, dan kegunaan sistem."
      },
      {
        question: "Aturan emas desain antarmuka '8 Golden Rules' yang menekankan pentingnya sistem memberikan umpan balik atas setiap aksi pengguna disebut?",
        options: [
          "Strive for consistency",
          "Offer informative feedback",
          "Support internal locus of control",
          "Design dialogs to yield closure"
        ],
        correctIndex: 1,
        explanation: "Offer informative feedback menjamin sistem selalu memberi respon visual/informasi yang jelas atas setiap tindakan pengguna agar mereka tahu apa yang sedang terjadi."
      },
      {
        question: "Metode pengujian kegunaan antarmuka berdasarkan 10 standar kegunaan umum oleh pakar tanpa melibatkan pengguna nyata disebut?",
        options: [
          "Usability Testing lapangan",
          "A/B Split Testing",
          "Evaluasi Heuristik (Heuristic Evaluation)",
          "Focus Group Discussion (FGD)"
        ],
        correctIndex: 2,
        explanation: "Evaluasi Heuristik dilakukan oleh penilai ahli menggunakan prinsip kegunaan universal (seperti 10 Usability Heuristics Jakob Nielsen) untuk mengidentifikasi masalah antarmuka."
      }
    ]
  },
  "RPL": {
    description: "Menerapkan prinsip rekayasa perangkat lunak terstruktur: metodologi SDLC, pengumpulan kebutuhan, pemodelan analisis diagram UML, serta penjaminan kualitas QA.",
    topics: [
      {
        title: "Metodologi SDLC (Software Development Life Cycle)",
        description: "Membandingkan siklus hidup software tradisional (Waterfall) dengan pendekatan modern yang lincah dan berulang (Agile & Scrum).",
        keyConcept: "Agile membagi pengembangan menjadi iterasi-iterasi pendek untuk beradaptasi cepat dengan perubahan kebutuhan pasar."
      },
      {
        title: "Analisis & Dokumentasi Spesifikasi (SRS)",
        description: "Teknik mengumpulkan dan merumuskan kebutuhan fungsional (apa yang sistem lakukan) dan kebutuhan non-fungsional (performa, keamanan).",
        keyConcept: "Dokumen SRS yang solid bertindak sebagai kontrak spesifikasi teknis tunggal dalam pengembangan tim."
      },
      {
        title: "Pemodelan UML (Unified Modeling Language)",
        description: "Visualisasi blueprint arsitektur sistem: Use Case Diagram untuk fungsionalitas, Class Diagram untuk data, dan Sequence Diagram untuk alur pesan.",
        keyConcept: "UML adalah jembatan komunikasi visual standar antara tim bisnis, sistem analis, dan tim programmer."
      },
      {
        title: "Software Testing & QA",
        description: "Teknik penjaminan kualitas program melalui pengujian Black Box (fungsional), White Box (logika kode), serta penulisan Unit Testing.",
        keyConcept: "Pengujian berkelanjutan bertujuan mendeteksi bug sedini mungkin untuk meminimalisasi kerugian perbaikan di masa rilis."
      }
    ],
    quizzes: [
      {
        question: "Apa tujuan utama diadakannya tahapan 'Daily Standup Meeting' pada metodologi pengembangan perangkat lunak Scrum?",
        options: [
          "Melakukan audit dan penulisan ulang seluruh baris kode program",
          "Melaporkan progress kemarin, rencana hari ini, dan hambatan teknis yang dihadapi secara singkat",
          "Mendemonstrasikan produk jadi langsung kepada klien eksternal",
          "Menghukum anggota tim yang melakukan kesalahan pengetikan sintaks"
        ],
        correctIndex: 1,
        explanation: "Daily Standup adalah pertemuan harian singkat (maksimal 15 menit) dalam Scrum agar seluruh anggota tim dapat menyelaraskan progress kerja, rencana harian, serta mendiskusikan kendala (blockers)."
      },
      {
        question: "UML diagram manakah yang digunakan khusus untuk menggambarkan interaksi fungsionalitas sistem dari sudut pandang pengguna luar (actor)?",
        options: [
          "Class Diagram",
          "Sequence Diagram",
          "Use Case Diagram",
          "Activity Diagram"
        ],
        correctIndex: 2,
        explanation: "Use Case Diagram memodelkan interaksi antara aktor (user atau sistem eksternal) dengan fungsionalitas yang ditawarkan oleh perangkat lunak."
      },
      {
        question: "Pengujian perangkat lunak di mana penguji (QA) menguji fungsionalitas aplikasi tanpa mengetahui struktur internal kode program disebut?",
        options: [
          "White Box Testing",
          "Gray Box Testing",
          "Integration Testing",
          "Black Box Testing"
        ],
        correctIndex: 3,
        explanation: "Black Box Testing berfokus pada pengujian input dan output kesesuaian fitur aplikasi tanpa memeriksa logika baris kode internalnya."
      }
    ]
  },
  "Algoritma v.2": {
    description: "Eksplorasi mendalam struktur data lanjut (Stack, Queue, Linked List, Tree, Graph) dan evaluasi efisiensi komputasi menggunakan analisis kompleksitas Big O.",
    topics: [
      {
        title: "Analisis Kompleksitas Big O",
        description: "Mengukur performa efisiensi alokasi waktu dan memori algoritma ketika ukuran input data (n) bertumbuh sangat besar.",
        keyConcept: "Algoritma yang baik menjaga agar kompleksitas waktu tidak bertumbuh secara eksponensial seiring bertambahnya data."
      },
      {
        title: "Linked List & Manajemen Pointer Dinamis",
        description: "Pembuatan rantai data dinamis dengan node penunjuk di memori RAM, meliputi Single, Double, dan Circular Linked List.",
        keyConcept: "Linked List memungkinkan manipulasi penambahan/penghapusan data di tengah secara cepat tanpa pergeseran elemen."
      },
      {
        title: "Tree (Pohon) & Graph (Graf)",
        description: "Representasi data hierarkis dan jaringan tak berarah: traversal pohon biner (BST) dan pencarian graf (BFS, DFS).",
        keyConcept: "Pohon Biner Terurut (BST) mempercepat waktu pencarian data menjadi O(log n) dalam kondisi seimbang."
      },
      {
        title: "Sorting & Searching Lanjut",
        description: "Membedakan efisiensi algoritma Bubble Sort, Merge Sort, Quick Sort, serta Binary Search.",
        keyConcept: "Quick Sort menggunakan taktik rekursif pivot-partitioning untuk mengurutkan data acak secara cepat."
      }
    ],
    quizzes: [
      {
        question: "Apakah arti dari kompleksitas waktu O(1) pada analisis performa algoritma menggunakan notasi Big O?",
        options: [
          "Algoritma berjalan dalam waktu konstan, tidak terpengaruh oleh jumlah data input",
          "Algoritma memerlukan waktu linier sesuai jumlah data",
          "Algoritma hanya bisa berjalan jika jumlah data input bernilai 1",
          "Algoritma mengalami kegagalan eksekusi secara konstan"
        ],
        correctIndex: 0,
        explanation: "O(1) menunjukkan Kompleksitas Waktu Konstan. Artinya, berapa pun banyaknya data input (n), operasi algoritma akan selesai dalam waktu yang tetap stabil (tidak bertambah lambat)."
      },
      {
        question: "Manakah struktur data di bawah ini yang menerapkan konsep akses data LIFO (Last In First Out)?",
        options: [
          "Queue (Antrean)",
          "Linked List",
          "Stack (Tumpukan)",
          "Binary Search Tree"
        ],
        correctIndex: 2,
        explanation: "Stack menggunakan prinsip LIFO, di mana data yang paling terakhir dimasukkan (push) akan menjadi data yang pertama kali dikeluarkan (pop)."
      },
      {
        question: "Metode pencarian data terurut manakah yang membagi ruang pencarian menjadi dua bagian secara berulang demi mencapai efisiensi O(log n)?",
        options: [
          "Linear Search",
          "Binary Search",
          "Bubble Search",
          "Depth-First Search"
        ],
        correctIndex: 1,
        explanation: "Binary Search bekerja dengan cara membandingkan nilai tengah array terurut dengan nilai kunci, kemudian memangkas setengah ruang pencarian yang tidak relevan secara berulang."
      }
    ]
  },
  "Animasi 2D": {
    description: "Mempelajari seni menghidupkan objek mati lewat 12 prinsip dasar animasi, pembuatan aset ilustrasi digital, pengerjaan frame-by-frame, dan rigging karakter 2D.",
    topics: [
      {
        title: "12 Prinsip Dasar Animasi",
        description: "Panduan legendaris animator Disney: Squash & Stretch untuk elastisitas, Anticipation untuk ancang-ancang, Timing & Spacing, hingga Appeal.",
        keyConcept: "Penerapan 12 prinsip animasi menciptakan gerakan digital yang terasa natural, berbobot, dan menarik dinikmati."
      },
      {
        title: "Frame-by-Frame vs Keyframing (Tweening)",
        description: "Teknik animasi dengan menggambar lembar demi lembar secara manual dibandingkan interpolasi gerakan otomatis komputer antar keyframe.",
        keyConcept: "Tweening mempermudah transisi gerakan secara otomatis, menghemat waktu pengerjaan frame per frame."
      },
      {
        title: "Desain Aset & Karakter 2D",
        description: "Membangun karakter dan latar belakang visual yang konsisten menggunakan piranti vektor Adobe Animate.",
        keyConcept: "Karakter 2D harus dirancang dengan susunan layer yang rapi agar mempermudah pemisahan sendi organ saat digerakkan."
      },
      {
        title: "Rigging & Bone Tool",
        description: "Memasang kerangka tulang digital (bone) pada karakter 2D untuk menghasilkan pergerakan sendi tubuh yang luwes.",
        keyConcept: "Rigging mempermudah kontrol gerak kinematik karakter tanpa perlu mendesain ulang bentuk anatomi dari nol."
      }
    ],
    quizzes: [
      {
        question: "Manakah prinsip animasi dasar yang digunakan untuk memberikan kesan bobot fisik dan kelenturan (elastisitas) pada objek ketika bergerak?",
        options: [
          "Appeal",
          "Anticipation",
          "Squash and Stretch",
          "Staging"
        ],
        correctIndex: 2,
        explanation: "Squash & Stretch (mengempis dan meregang) adalah prinsip utama untuk menunjukkan berat, kecepatan, dan kelenturan dari sebuah objek ketika bergerak atau membentur lantai."
      },
      {
        question: "Prinsip dasar gerakan ancang-ancang sebelum sebuah karakter melakukan aksi utama (seperti menekuk lutut sebelum melompat) disebut?",
        options: [
          "Anticipation",
          "Slow In and Slow Out",
          "Follow Through",
          "Arcs"
        ],
        correctIndex: 0,
        explanation: "Anticipation mempersiapkan penonton untuk sebuah gerakan utama dengan memberikan ancang-ancang kecil sebelum aksi tersebut terjadi."
      },
      {
        question: "Apakah fungsi utama dari teknik 'Tweening' (interpolasi komputer) di dalam software animasi modern?",
        options: [
          "Membeli lisensi lagu berhak cipta secara otomatis",
          "Mengisi suara dialog pengisi suara karakter",
          "Membuat frame transisi gerakan secara otomatis di antara dua buah keyframe utama",
          "Mengubah gambar warna menjadi sketsa garis hitam putih"
        ],
        correctIndex: 2,
        explanation: "Tweening (In-betweening) secara otomatis menghasilkan frame-frame pergerakan di antara dua keyframe koordinat yang didefinisikan animator, menghemat ribuan jam menggambar manual."
      }
    ]
  },

  // ── SEMESTER 3 ──
  "Jaringan Komputer": {
    description: "Mempelajari arsitektur komunikasi data komputer global, lapisan protokol OSI & TCP/IP, teknik subnetting IP, konfigurasi perutean router, dan keamanan siber dasar.",
    topics: [
      {
        title: "OSI 7 Layer & TCP/IP",
        description: "Struktur standar transmisi data komputer secara berlapis dari media kabel fisik (Physical Layer) hingga aplikasi pengguna (Application Layer).",
        keyConcept: "Setiap layer membungkus data dengan header khusus (enkapsulasi) sebelum dialirkan ke media transmisi."
      },
      {
        title: "IP Addressing & Subnetting",
        description: "Pengalamatan logis protokol IPv4, pembagian kelas, alokasi netmask, dan pemecahan jaringan dengan teknik VLSM.",
        keyConcept: "Subnetting membagi jaringan fisik besar menjadi segmen-segmen logis terpisah untuk meningkatkan keamanan dan performa."
      },
      {
        title: "Protokol Routing & Switching",
        description: "Prinsip kerja Router dan Switch dalam mengarahkan paket data antar-jaringan secara dinamis menggunakan tabel routing.",
        keyConcept: "Router bekerja di Layer 3 (Network) berdasarkan alamat IP, sedangkan Switch bekerja di Layer 2 (Data Link) menggunakan alamat fisik MAC."
      },
      {
        title: "Keamanan Jaringan & VPN",
        description: "Mekanisme pengamanan jaringan menggunakan Firewall, Network Address Translation (NAT), dan enkripsi VPN.",
        keyConcept: "VPN membuat jalur terowongan terenkripsi aman (secure tunnel) di atas infrastruktur internet publik."
      }
    ],
    quizzes: [
      {
        question: "Pada model referensi OSI 7 Layer, di lapisan (layer) manakah protokol HTTP, FTP, dan SMTP bekerja?",
        options: [
          "Network Layer",
          "Application Layer",
          "Transport Layer",
          "Physical Layer"
        ],
        correctIndex: 1,
        explanation: "HTTP, FTP, dan SMTP adalah protokol tingkat tinggi yang langsung berinteraksi dengan perangkat lunak aplikasi pengguna, sehingga bekerja di Application Layer (Layer 7)."
      },
      {
        question: "Apakah fungsi utama dari Network Address Translation (NAT) di dalam jaringan komputer?",
        options: [
          "Menerjemahkan nama domain web menjadi alamat IP numerik",
          "Mengubah file data HTML menjadi sinyal analog gelombang kabel",
          "Menerjemahkan alamat IP lokal privat menjadi satu alamat IP publik agar dapat terhubung internet",
          "Mengukur kecepatan transmisi bit per detik kabel serat optik"
        ],
        correctIndex: 2,
        explanation: "NAT bertugas menerjemahkan alamat IP privat (internal lokal) ke alamat IP publik tunggal di router gerbang luar agar ribuan komputer lokal dapat menjelajah internet publik."
      },
      {
        question: "Manakah perangkat jaringan keras di bawah ini yang bekerja secara spesifik pada OSI Layer 2 (Data Link) menggunakan alamat fisik MAC?",
        options: [
          "Router",
          "Switch",
          "Hub bodoh",
          "Repeater kabel"
        ],
        correctIndex: 1,
        explanation: "Switch beroperasi pada OSI Layer 2. Ia mengarahkan lalu lintas data dengan cara memindai tabel alamat MAC unik dari kartu jaringan ethernet (NIC) perangkat tujuan."
      }
    ]
  },
  "Pemrograman GUI": {
    description: "Membangun aplikasi desktop berantarmuka grafis interaktif menggunakan pustaka Java Swing/JavaFX dengan paradigma pemrograman berbasis deteksi event aksi.",
    topics: [
      {
        title: "Pemrograman Berbasis Event (Event-Driven)",
        description: "Alur program yang pasif menunggu pemicu eksternal seperti klik tombol mouse, input keyboard, atau timer.",
        keyConcept: "Event Listener bertugas mengawasi interaksi visual dan memicu eksekusi fungsi penanganan yang tepat (Handler)."
      },
      {
        title: "Komponen Kontainer Swing",
        description: "Pemanfaatan komponen GUI bawaan Java: JFrame sebagai jendela induk, JPanel kontainer, JButton, JTextField, dan JLabel.",
        keyConcept: "Swing menggunakan struktur komposit di mana kontainer dapat menampung beragam komponen grafis lainnya."
      },
      {
        title: "Layout Managers",
        description: "Teknik otomatisasi penyusunan letak komponen agar fleksibel saat ukuran window diubah (FlowLayout, BorderLayout, GridLayout).",
        keyConcept: "Layout Manager menghindarkan penulisan koordinat piksel absolut agar UI dapat merespon resolusi layar berbeda secara adaptif."
      },
      {
        title: "Koneksi Database Desktop (JDBC)",
        description: "Proses mengintegrasikan antarmuka visual desktop Java dengan RDBMS MySQL menggunakan driver JDBC.",
        keyConcept: "JDBC menyediakan jembatan API terstandardisasi untuk mengirimkan kueri SQL langsung dari aplikasi Java."
      }
    ],
    quizzes: [
      {
        question: "Apakah fungsi utama dari 'Layout Manager' di dalam pemrograman antarmuka grafis (GUI)?",
        options: [
          "Mengatur posisi, tata letak, dan ukuran komponen visual secara otomatis agar adaptif",
          "Menghubungkan program GUI ke server database MySQL secara rahasia",
          "Mengubah kode Java menjadi file executable exe secara instan",
          "Melacak kesalahan penulisan algoritma kuis pada program desktop"
        ],
        correctIndex: 0,
        explanation: "Layout Manager berfungsi mengatur tata letak, susunan, dan penyesuaian ukuran seluruh komponen visual GUI di dalam window secara otomatis dan adaptif ketika window berubah skala."
      },
      {
        question: "Mekanisme di mana program GUI menunggu terjadinya tindakan dari luar (seperti mouse click atau keypress) baru menjalankan fungsi terkait disebut?",
        options: [
          "Object-Oriented Programming",
          "Event-Driven Programming",
          "Procedural Programming",
          "Recursive Execution"
        ],
        correctIndex: 1,
        explanation: "Event-Driven Programming berjalan pasif dan hanya bertindak (menjalankan handler) ketika mendeteksi adanya pemicu event (tindakan pengguna)."
      },
      {
        question: "Kelas JDBC Java manakah yang bertugas memegang koneksi ke database dan mengeksekusi kueri SQL statis?",
        options: [
          "DriverManager",
          "ResultSet",
          "Statement / Connection",
          "SQLException"
        ],
        correctIndex: 2,
        explanation: "Objek Connection memelihara hubungan fisik ke server database, sedangkan Statement bertugas mengirimkan instruksi SQL kueri menuju database tersebut."
      }
    ]
  },
  "Matematika Diskrit": {
    description: "Mempelajari struktur objek-objek matematika yang tidak saling bersambungan (diskrit), teori logika proposisi, himpunan, kombinatorika, graf, dan pohon.",
    topics: [
      {
        title: "Logika Matematika & Himpunan",
        description: "Operasi logika Boolean formal, tabel kebenaran, hukum implikasi, dan manipulasi diagram Venn himpunan.",
        keyConcept: "Logika diskrit merupakan fondasi awal perancangan gerbang logika prosesor dan penulisan kondisi if-else di program."
      },
      {
        title: "Kombinatorika & Teori Peluang",
        description: "Teknik menghitung kemungkinan kombinasi susunan objek tanpa perlu mendaftarnya satu per satu: permutasi dan kombinasi.",
        keyConcept: "Kombinasi digunakan saat urutan objek tidak penting, sedangkan Permutasi sangat memperhatikan urutan."
      },
      {
        title: "Teori Graf (Network Modeling)",
        description: "Konsep simpul (vertex) dan sisi (edge) untuk memodelkan jaringan jalan raya, internet, hingga rute terpendek (Dijkstra).",
        keyConcept: "Graf merepresentasikan entitas terdistribusi dan hubungan keterkaitannya secara matematis terstruktur."
      },
      {
        title: "Pohon (Tree) & Rekurensi",
        description: "Struktur graf terhubung yang tidak memiliki sirkuit tertutup, serta teknik pembuktian rumus rekursif dengan induksi matematika.",
        keyConcept: "Induksi matematika membuktikan kebenaran suatu pernyataan logis untuk semua bilangan bulat positif."
      }
    ],
    quizzes: [
      {
        question: "Perbedaan utama antara konsep Permutasi dan Kombinasi dalam ilmu kombinatorika matematika diskrit adalah?",
        options: [
          "Kombinasi digunakan untuk menghitung matriks, sedangkan permutasi untuk pecahan desimal",
          "Permutasi sangat memperhatikan urutan susunan objek, sedangkan Kombinasi tidak memperdulikan urutan",
          "Permutasi selalu menghasilkan nilai pecahan, sedangkan kombinasi menghasilkan bilangan bulat negatif",
          "Tidak ada perbedaan sama sekali, keduanya adalah rumus yang identik"
        ],
        correctIndex: 1,
        explanation: "Permutasi digunakan ketika urutan penataan objek dianggap sangat penting (misal: kode PIN 123 != 321). Sedangkan Kombinasi digunakan ketika urutan tidak dipermasalahkan (misal: memilih 3 pemain dari 5 kandidat)."
      },
      {
        question: "Dalam teori Graf, apakah yang dimaksud dengan sebutan 'Path' (Jalur)?",
        options: [
          "Titik pusat dari sirkuit pohon",
          "Garis vertikal yang tidak terhubung dengan simpul",
          "Urutan simpul-simpul berdekatan yang saling terhubung oleh garis sisi (edges)",
          "Jumlah koneksi terbanyak di simpul pusat"
        ],
        correctIndex: 2,
        explanation: "Path mewakili rute perjalanan di graf, berupa barisan simpul dan sisi yang dilewati berturut-turut untuk berpindah dari satu simpul asal ke simpul tujuan."
      },
      {
        question: "Apakah proposisi logika p ∧ q (P AND Q) akan bernilai TRUE?",
        options: [
          "Hanya jika kedua pernyataan p dan q bernilai TRUE",
          "Jika minimal salah satu dari p atau q bernilai TRUE",
          "Hanya jika kedua pernyataan p dan q bernilai FALSE",
          "Jika nilai p berbeda dengan nilai q"
        ],
        correctIndex: 0,
        explanation: "Operator konjungsi (∧ / AND) mewajibkan seluruh premis penyusunnya bernilai benar (TRUE) agar menghasilkan nilai kebenaran akhir yang benar."
      }
    ]
  },
  "Client Side Programming": {
    description: "Pengembangan antarmuka website sisi depan menggunakan HTML5 semantik, CSS3 responsif (Flexbox/Grid), JavaScript ES6+ interaktif, dan manipulasi struktur DOM.",
    topics: [
      {
        title: "HTML5 Semantik & Aksesibilitas",
        description: "Menyusun kerangka halaman web menggunakan tag semantik baru (header, nav, section, article, footer) demi keramahan SEO.",
        keyConcept: "Tag semantik membantu mesin pencari (Google SEO) memahami struktur dan esensi penting konten web Anda."
      },
      {
        title: "CSS3 Flexbox & Grid Layout",
        description: "Teknik menata elemen layout web secara modern, presisi, responsif, dan rapi tanpa bantuan CSS float.",
        keyConcept: "Flexbox sangat ideal untuk penataan layout satu dimensi, sedangkan Grid didesain untuk layout dua dimensi."
      },
      {
        title: "JavaScript DOM Manipulation",
        description: "Cara mengontrol, memodifikasi, menambah, atau menghapus elemen dan atribut HTML secara dinamis dari file JavaScript.",
        keyConcept: "DOM (Document Object Model) adalah representasi pohon terstruktur halaman web yang dapat dimanipulasi runtime."
      },
      {
        title: "Modern JS (ES6+) & Asynchronous",
        description: "Memanfaatkan fitur modern JavaScript seperti Arrow Function, Destructuring, Promises, dan Async/Await untuk fetch data API.",
        keyConcept: "Async/Await memungkinkan penulisan kode asinkronus dengan gaya penulisan linier sinkronus yang mudah dibaca."
      }
    ],
    quizzes: [
      {
        question: "Manakah teknologi sisi klien (Client-Side) yang bertanggung jawab untuk mendefinisikan interaktivitas, logika dinamis, dan manipulasi data di browser web?",
        options: [
          "HTML",
          "CSS",
          "JavaScript",
          "SQL"
        ],
        correctIndex: 2,
        explanation: "HTML bertindak sebagai penyusun struktur konten, CSS mengatur styling visual, sedangkan JavaScript adalah bahasa pemrograman sisi klien yang bertugas mengatur interaktivitas dan logika dinamis."
      },
      {
        question: "Metode DOM JavaScript manakah yang paling direkomendasikan untuk mengambil elemen HTML tunggal berdasarkan pemilih (selector) CSS?",
        options: [
          "document.getElementsByClassName()",
          "document.querySelector()",
          "document.getElementById()",
          "document.write()"
        ],
        correctIndex: 1,
        explanation: "document.querySelector() mengambil elemen pertama yang cocok dengan parameter pemilih (selector) CSS, menjadikannya fleksibel untuk kelas, id, atau tag."
      },
      {
        question: "Fitur JavaScript ES6 manakah yang digunakan untuk mempermudah penulisan data asinkron API dengan gaya linier seperti kode sinkron?",
        options: [
          "Arrow Function",
          "Callback Functions",
          "Promise chaining",
          "Async / Await"
        ],
        correctIndex: 3,
        explanation: "Async/Await dibangun di atas Promise untuk merapikan penulisan kode asinkronus agar bebas dari Callback Hell."
      }
    ]
  },
  "Sistem Operasi": {
    description: "Mempelajari arsitektur inti kernel sistem operasi: manajemen proses penjadwalan CPU, memori virtual paging, sistem berkas disk, dan penanganan kondisi kebuntuan deadlock.",
    topics: [
      {
        title: "Manajemen Proses & Penjadwalan CPU",
        description: "Bagaimana sistem operasi menjalankan banyak proses secara bersamaan menggunakan algoritma First-Come-First-Served, SJF, dan Round Robin.",
        keyConcept: "Context switching adalah proses penyimpanan state CPU agar tugas lain dapat berjalan secara bergantian (multitasking)."
      },
      {
        title: "Sinkronisasi & Deadlock",
        description: "Menghindari kondisi balapan data (race condition) menggunakan Semaphore/Mutex, serta deteksi kondisi kebuntuan deadlock.",
        keyConcept: "Deadlock dipicu oleh 4 kondisi: Mutual Exclusion, Hold and Wait, No Preemption, dan Circular Wait."
      },
      {
        title: "Manajemen Memori RAM & Paging",
        description: "Pengelolaan memori terbatas menggunakan konsep memori virtual, segmentasi, paging, dan algoritma penggantian halaman cache.",
        keyConcept: "Virtual Memory memungkinkan eksekusi program berukuran lebih besar dari kapasitas memori fisik RAM yang sebenarnya."
      },
      {
        title: "Sistem Berkas & I/O Management",
        description: "Mempelajari bagaimana data disimpan secara logis di dalam disk sekunder menggunakan file system (NTFS, ext4) dan buffering.",
        keyConcept: "File System memetakan blok-blok data mentah di piringan magnetik hard drive menjadi susunan folder logis."
      }
    ],
    quizzes: [
      {
        question: "Apakah yang dimaksud dengan kondisi 'Deadlock' di dalam konsep Sistem Operasi?",
        options: [
          "Keadaan di mana dua atau lebih proses saling menunggu resource secara permanen sehingga eksekusi macet total",
          "Kegagalan sistem akibat komputer kehabisan daya listrik secara mendadak",
          "Proses penghapusan file sampah di hard disk secara otomatis oleh sistem",
          "Keadaan ketika memori RAM beroperasi dengan kecepatan maksimal tanpa henti"
        ],
        correctIndex: 0,
        explanation: "Deadlock adalah situasi kebuntuan di mana beberapa proses saling mengunci sumber daya (resources) dan saling menunggu tanpa batas waktu, sehingga sistem berhenti merespon secara total."
      },
      {
        question: "Algoritma penjadwalan CPU manakah yang menetapkan alokasi batas waktu kecil (quantum time) untuk membagi porsi CPU ke setiap proses secara bergiliran?",
        options: [
          "Shortest Job First (SJF)",
          "First-Come First-Served (FCFS)",
          "Round Robin (RR)",
          "Priority Scheduling"
        ],
        correctIndex: 2,
        explanation: "Round Robin adalah algoritma multitasking adil yang membagi waktu eksekusi CPU ke setiap proses secara siklis bergiliran menggunakan unit quantum waktu."
      },
      {
        question: "Apakah fungsi utama dari konsep Virtual Memory di dalam sistem operasi modern?",
        options: [
          "Membeli RAM fisik secara online lewat jaringan internet",
          "Mengeksekusi program berukuran lebih besar dari RAM fisik dengan memanfaatkan ruang penyimpanan sekunder disk sebagai swap",
          "Mengurangi panas suhu prosesor CPU ketika bekerja berat",
          "Mempercepat pengetikan kode kuis JavaScript di web browser"
        ],
        correctIndex: 1,
        explanation: "Virtual Memory memetakan memori program ke disk sekunder (paging/swapping) saat RAM penuh, memungkinkan program berukuran raksasa tetap dapat berjalan."
      }
    ]
  },
  "Basis Data": {
    description: "Perancangan database relasional terstruktur: pemodelan diagram ERD, normalisasi data (1NF-3NF), kueri bahasa SQL standar DDL/DML, dan manajemen transaksi ACID.",
    topics: [
      {
        title: "Pemodelan ERD (Entity Relationship Diagram)",
        description: "Teknik mendesain representasi grafis skema basis data konseptual meliputi entitas, atribut, kunci utama (primary key), dan relasi kardinalitas.",
        keyConcept: "ERD yang terstruktur dengan baik menjamin keutuhan relasi data bisnis sejak tahap perancangan awal."
      },
      {
        title: "Normalisasi (1NF, 2NF, 3NF)",
        description: "Proses merapikan relasi tabel untuk menghilangkan anomali insert/update/delete serta redundansi penyimpanan data ganda.",
        keyConcept: "Normalisasi memecah tabel gemuk menjadi tabel-tabel kecil yang saling terhubung melalui relasi kunci asing (Foreign Key)."
      },
      {
        title: "Kueri SQL (DDL, DML, DCL)",
        description: "Bahasa query standar untuk berinteraksi dengan database relasional (MySQL, Postgres): pembuatan tabel (CREATE, ALTER) dan manipulasi baris data (SELECT, JOIN).",
        keyConcept: "Kueri JOIN menggabungkan baris data dari dua tabel atau lebih berdasarkan kecocokan kolom kunci terkait."
      },
      {
        title: "Prinsip Transaksi ACID",
        description: "Menjamin reliabilitas pengolahan database melalui sifat Atomicity (semua atau tidak sama sekali), Consistency, Isolation, dan Durability.",
        keyConcept: "ACID memastikan integritas data tetap konsisten meskipun terjadi sistem crash di tengah jalan transaksi."
      }
    ],
    quizzes: [
      {
        question: "Kategori bahasa kueri SQL manakah yang bertugas memodifikasi, menambah, memperbarui, dan menghapus record baris data di dalam database?",
        options: [
          "DDL (Data Definition Language)",
          "DML (Data Manipulation Language)",
          "DCL (Data Control Language)",
          "XML (Extensible Markup Language)"
        ],
        correctIndex: 1,
        explanation: "DML (Data Manipulation Language) berisi perintah manipulasi data seperti SELECT, INSERT, UPDATE, dan DELETE. Sedangkan DDL berisi perintah struktur seperti CREATE, ALTER, DROP."
      },
      {
        question: "Apakah target utama yang ingin dicapai pada tahapan 'Normalisasi basis data relasional'?",
        options: [
          "Meningkatkan konsumsi ruang penyimpanan disk secara masif",
          "Membatasi jumlah tabel database maksimal berjumlah 3 buah saja",
          "Menghindari anomali modifikasi data dan meminimalisasi redundansi (duplikasi) data",
          "Mendistribusikan database ke sistem cloud tanpa kueri SQL"
        ],
        correctIndex: 2,
        explanation: "Normalisasi membersihkan anomali insert/update/delete serta menyingkirkan duplikasi data ganda di dalam tabel database."
      },
      {
        question: "Karakteristik ACID properties yang menjamin sebuah transaksi database harus berjalan sukses seutuhnya atau dibatalkan total (roll back) jika gagal adalah?",
        options: [
          "Consistency",
          "Atomicity",
          "Isolation",
          "Durability"
        ],
        correctIndex: 1,
        explanation: "Atomicity mewajibkan satu bundel operasi transaksi bekerja layaknya satu atom tunggal tak terbagi: sukses semua atau gagal semua tanpa menyisakan data menggantung."
      }
    ]
  },

  // ── SEMESTER 4 ──
  "Riset Operasi": {
    description: "Penerapan metode matematika ilmiah kuantitatif guna memodelkan sistem operasi industri dan mencari solusi pengambilan keputusan optimasi alokasi sumber daya terbatas.",
    topics: [
      {
        title: "Model Program Linier",
        description: "Memformulasikan masalah dunia nyata menjadi fungsi tujuan matematis dan persamaan kendala linier.",
        keyConcept: "Program linier mencari titik ekstrem koordinat daerah layak keputusan untuk mengoptimalkan keuntungan."
      },
      {
        title: "Metode Simpleks",
        description: "Algoritma iteratif aljabar matriks untuk memecahkan masalah program linier berdimensi variabel banyak.",
        keyConcept: "Metode Simpleks berpindah secara cerdas antar titik sudut daerah layak (simpul) hingga nilai optimum ditemukan."
      },
      {
        title: "Model Transportasi",
        description: "Mengatur alokasi distribusi pengiriman barang optimal dari berbagai pabrik ke berbagai pasar dengan total biaya minimal.",
        keyConcept: "Metode Least Cost dan VAM digunakan untuk menyusun alokasi tebakan awal distribusi transportasi."
      },
      {
        title: "Masalah Penugasan (Assignment Problem)",
        description: "Metode Hungaria untuk memetakan penugasan pekerja ke proyek secara optimal satu-ke-satu demi efisiensi biaya/waktu.",
        keyConcept: "Metode Hungaria mereduksi nilai elemen baris dan kolom matriks biaya untuk melacak pasangan tugas dengan ongkos nol."
      }
    ],
    quizzes: [
      {
        question: "Apakah tujuan utama dari penerapan ilmu Riset Operasi di bidang industri perangkat lunak dan bisnis?",
        options: [
          "Mendapatkan alokasi keputusan optimal (keuntungan maksimal/biaya minimal) dari sumber daya yang terbatas",
          "Menulis kode program CSS agar responsif di layar handphone",
          "Mendeteksi virus malware di server sistem operasi Linux",
          "Melakukan backup data database SQL secara otomatis setiap malam"
        ],
        correctIndex: 0,
        explanation: "Riset Operasi adalah disiplin ilmu pemodelan analisis matematis untuk membantu manajemen mengambil keputusan alokasi terbaik yang mengoptimalkan keuntungan atau meminimalkan biaya pengoperasian."
      },
      {
        question: "Algoritma Riset Operasi manakah yang digunakan khusus untuk memecahkan masalah pemrograman linear dengan jumlah variabel keputusan yang banyak secara iteratif aljabar?",
        options: [
          "Metode Hungaria",
          "Metode Simpleks",
          "Algoritma Dijkstra",
          "Aturan Trapezoidal"
        ],
        correctIndex: 1,
        explanation: "Metode Simpleks memecahkan masalah linear programming berskala besar secara iteratif berpindah-pindah antar sudut matriks koordinat daerah layak hingga tercapai solusi optimal."
      },
      {
        question: "Metode khusus apakah yang digunakan untuk mencari solusi optimal pada Masalah Penugasan (Assignment Problem)?",
        options: [
          "Metode MODI",
          "North-West Corner Rule",
          "Vogel's Approximation Method",
          "Metode Hungaria (Hungarian Method)"
        ],
        correctIndex: 3,
        explanation: "Metode Hungaria mereduksi matriks penalti biaya satu-satu secara teratur untuk menjamin biaya penugasan pekerja ke tugas bernilai paling efisien."
      }
    ]
  },
  "Virtual Reality and Augmented Reality": {
    description: "Mendesain dan mengembangkan aplikasi lingkungan virtual imersif (VR) dan penambahan objek digital ke dunia nyata (AR) menggunakan engine Unity 3D.",
    topics: [
      {
        title: "Prinsip Immersive & Spatial UI",
        description: "Bagaimana mata dan otak merespon kedalaman visual 3D, pelacakan sensor posisi kepala (6 DoF), serta desain user interface spasial.",
        keyConcept: "Desain UI VR harus ditaruh di dalam ruang 3D (World Space UI) bukan menempel datar di layar monitor (Screen Space UI)."
      },
      {
        title: "Pengembangan VR Unity 3D",
        description: "Memanfaatkan XR Interaction Toolkit di Unity untuk mengontrol navigasi pergerakan teleportasi dan interaksi menggenggam objek digital.",
        keyConcept: "VR memblokir input sensor dunia luar sepenuhnya untuk memindahkan kesadaran visual user ke dunia virtual 3D."
      },
      {
        title: "Pengembangan AR (Vuforia & AR Foundation)",
        description: "Teknik pelacakan bidang datar tanah, deteksi marker gambar fisik, dan proyeksi objek 3D di atas rekaman kamera real-time.",
        keyConcept: "Augmented Reality mengintegrasikan elemen digital virtual secara bertumpuk di atas dunia nyata nyata."
      },
      {
        title: "Optimasi Performa XR",
        description: "Menjaga frame rate stabil (minimal 90 FPS) agar pengguna terhindar dari pusing simulasi (simulation sickness) akibat lag render.",
        keyConcept: "Mengurangi beban poligon 3D mesh dan menyederhanakan perhitungan bayangan dinamis (realtime shadow) adalah hal wajib di XR."
      }
    ],
    quizzes: [
      {
        question: "Apakah perbedaan mendasar antara teknologi Virtual Reality (VR) dan Augmented Reality (AR)?",
        options: [
          "VR didesain khusus untuk mengedit basis data SQL, sedangkan AR untuk game console",
          "VR menutup akses dunia nyata sepenuhnya untuk masuk dunia digital, sedangkan AR menumpangkan objek digital di atas dunia nyata",
          "VR hanya menampilkan teks hitam putih, sedangkan AR menampilkan grafis animasi berwarna-warni",
          "VR selalu membutuhkan koneksi internet fiber optik, sedangkan AR berjalan offline tanpa kabel"
        ],
        correctIndex: 1,
        explanation: "Virtual Reality (VR) menciptakan isolasi lingkungan digital buatan 100% imersif, sedangkan Augmented Reality (AR) memperkaya dunia fisik nyata dengan menyisipkan proyeksi objek virtual interaktif di atasnya."
      },
      {
        question: "Untuk merancang user interface (UI) di dalam dunia VR, tipe Canvas Unity manakah yang wajib dideklarasikan?",
        options: [
          "World Space",
          "Screen Space - Overlay",
          "Screen Space - Camera",
          "Holographic Canvas"
        ],
        correctIndex: 0,
        explanation: "Canvas tipe World Space memosisikan UI sebagai objek fisik 3D di dalam dunia virtual, memungkinkan kepala pengguna melacak dan menatapnya secara spasial 3D."
      },
      {
        question: "Mengapa frame-rate rendering minimal 90 FPS sangat krusial dijaga dalam pengembangan game/aplikasi VR?",
        options: [
          "Agar ukuran file instalasi apk game menjadi lebih kecil",
          "Mencegah terjadinya simulation sickness (pusing/mual) akibat keterlambatan respon visual sensor gerak kepala",
          "Agar game dapat diakses di komputer Pentium 4 jadul",
          "Untuk mempercepat loading kueri database server Supabase"
        ],
        correctIndex: 1,
        explanation: "Keterlambatan visual (latency) memicu konflik sensorik antara mata dengan cairan telinga dalam manusia. Rendering minimal 90 FPS menjamin pergerakan visual instan dan halus."
      }
    ]
  },
  "Kecerdasan Buatan": {
    description: "Pengenalan algoritma kecerdasan buatan klasik: pencarian ruang keadaan, sistem representasi logika pengetahuan formal, penalaran inferensi cerdas, dan fondasi awal pembelajaran mesin.",
    topics: [
      {
        title: "Algoritma Pencarian Buta & Terarah",
        description: "Menyelesaikan labirin masalah menggunakan Breadth-First Search (BFS), Depth-First Search (DFS), hingga algoritma heuristik cerdas A*.",
        keyConcept: "Fungsi Heuristik membantu A* memperkirakan jarak sisa menuju tujuan untuk memangkas jalur pencarian tak berguna."
      },
      {
        title: "Sistem Pakar & Logika Inferensi",
        description: "Pemodelan pengetahuan menggunakan aturan IF-THEN formal dan mekanisme mesin inferensi Forward/Backward Chaining.",
        keyConcept: "Forward Chaining mengumpulkan fakta awal terlebih dahulu untuk ditarik kesimpulan kesimpulan akhir."
      },
      {
        title: "Adversarial Search (Minimax)",
        description: "Algoritma pengambilan keputusan taktis untuk game pertarungan dua pemain (seperti Catur atau Tic-Tac-Toe) dengan memprediksi respon lawan.",
        keyConcept: "Pohon keputusan Minimax berasumsi bahwa lawan selalu memilih langkah paling merugikan posisi Anda."
      },
      {
        title: "Fondasi Awal Machine Learning",
        description: "Konsep dasar agen cerdas belajar dari data: klasifikasi terbimbing, klasterisasi, dan konsep dasar neuron buatan (perceptron).",
        keyConcept: "Machine learning melatih komputer menyimpulkan aturan rumus secara mandiri dari sekumpulan pola contoh data."
      }
    ],
    quizzes: [
      {
        question: "Bagaimanakah cara kerja penarikan kesimpulan pada mekanisme 'Forward Chaining' di Sistem Pakar?",
        options: [
          "Menebak secara acak tanpa aturan logika sama sekali",
          "Dimulai dari hipotesis akhir, lalu berjalan mundur mencari fakta pendukung di lapangan",
          "Melakukan kueri pencarian database SQL dengan kueri JOIN berulang kali",
          "Dimulai dari sekumpulan fakta yang diketahui, lalu menerapkan aturan logika untuk mencapai kesimpulan akhir"
        ],
        correctIndex: 3,
        explanation: "Forward Chaining adalah metode inferensi berbasis data (data-driven) yang memulai perjalanannya dari premis-premis atau fakta-fakta awal yang valid, lalu mencocokkannya dengan aturan logika IF-THEN untuk menghasilkan konklusi akhir."
      },
      {
        question: "Manakah algoritma pencarian graf yang menggunakan informasi nilai Heuristik untuk melacak rute terpendek secara terarah?",
        options: [
          "Breadth-First Search (BFS)",
          "Depth-First Search (DFS)",
          "Algoritma A* (A-Star)",
          "Bubble Search"
        ],
        correctIndex: 2,
        explanation: "A* mengombinasikan biaya jalur aktual g(n) dengan perkiraan biaya heuristik h(n) menuju target untuk menemukan rute terpendek secara efisien."
      },
      {
        question: "Apakah fungsi utama dari algoritma 'Minimax' di dalam kecerdasan buatan game papan (catur/tic-tac-toe)?",
        options: [
          "Mendapatkan langkah terbaik dengan memaksimalkan keuntungan diri sendiri dan meminimalkan keuntungan lawan",
          "Membeli bidak catur baru di toko digital",
          "Mendesain tampilan logo game menggunakan Adobe Photoshop",
          "Melakukan scraping data artikel internet secara acak"
        ],
        correctIndex: 0,
        explanation: "Minimax memodelkan pohon keputusan game bergiliran, memproyeksikan langkah lawan terbaik (meminimalkan skor kita) untuk melacak langkah defensif/ofensif optimal kita."
      }
    ]
  },
  "Computer Aided Design": {
    description: "Pemodelan presisi teknik arsitektur dua dimensi (2D) dan pemodelan benda padat tiga dimensi (3D) menggunakan perangkat lunak industri standar AutoCAD.",
    topics: [
      {
        title: "Interface & Perintah Dasar AutoCAD",
        description: "Penguasaan navigasi koordinat Cartesian, sistem layer gambar, pengerjaan presisi dengan penangkap titik objek snap (OSNAP).",
        keyConcept: "Menggunakan pintasan perintah keyboard (command shortcut) mempercepat efisiensi menggambar denah teknis."
      },
      {
        title: "Gambar Denah Rekayasa 2D",
        description: "Teknik menggambar denah rumah, tampak potongan, sirkuit kabel, dengan penulisan dimensi standar gambar teknik.",
        keyConcept: "Gambar teknik adalah media komunikasi universal insinyur yang mengutamakan skala presisi tinggi."
      },
      {
        title: "Pemodelan Padat 3D (Solid Modeling)",
        description: "Mengubah gambar profil datar 2D menjadi bentuk volume padat 3D memanfaatkan perintah Extrude, Revolve, Loft, dan operasi Boolean.",
        keyConcept: "Operasi Boolean (Union, Subtract, Intersect) memotong atau menggabungkan volume benda padat digital secara presisi."
      },
      {
        title: "Rendering & Dokumentasi Teknik",
        description: "Pemberian material tekstur visual objek 3D, pencahayaan, penyusunan tata letak kertas cetak cetak denah (Layout viewport).",
        keyConcept: "Viewport memproyeksikan visual 3D model ke dalam lembar gambar detail cetak 2D secara terukur skala."
      }
    ],
    quizzes: [
      {
        question: "Manakah fitur di AutoCAD yang digunakan untuk mengunci titik target gambar (seperti titik tengah lingkaran atau ujung garis) secara presisi tanpa tebakan visual?",
        options: [
          "Extrude Tool",
          "Object Snap (OSNAP)",
          "Boolean Subtract",
          "Render Viewport"
        ],
        correctIndex: 1,
        explanation: "Object Snap (OSNAP) secara otomatis mengunci kursor mouse pada titik-titik geometris akurat (seperti Endpoint, Midpoint, Center) dari objek gambar."
      },
      {
        question: "Perintah (Command) AutoCAD manakah yang digunakan untuk menarik gambar profil tertutup 2D menjadi bentuk solid 3D secara tegak lurus?",
        options: [
          "Revolve",
          "Extrude",
          "Union",
          "Fillet"
        ],
        correctIndex: 1,
        explanation: "Extrude memberikan dimensi tinggi/kedalaman pada gambar profil 2D tertutup (seperti lingkaran/persegi) untuk bertransformasi menjadi balok/silinder solid 3D."
      },
      {
        question: "Operasi Boolean solid 3D manakah yang digunakan khusus untuk mengikis/memotong suatu volume objek padat dengan volume objek padat lainnya?",
        options: [
          "Subtract",
          "Union",
          "Intersect",
          "Fillet"
        ],
        correctIndex: 0,
        explanation: "Subtract melubangi atau mengikis bidang padat objek A berdasarkan perpotongan volume objek B yang beririsan dengannya."
      }
    ]
  },
  "Basis Data Lanjut": {
    description: "Mempelajari pemrograman prosedural database SQL di sisi server: pembuatan Stored Procedure, Trigger, teknik pengindeksan optimasi kueri, dan konsep basis data terdistribusi.",
    topics: [
      {
        title: "Pemrograman SQL Prosedural (PL/SQL)",
        description: "Menulis blok kode pemrograman prosedural lengkap dengan variabel, percabangan loop, dan penanganan error di dalam server database.",
        keyConcept: "PL/SQL meminimalkan lalu lintas jaringan dengan mengeksekusi logika kalkulasi data langsung di dalam server."
      },
      {
        title: "Stored Procedure & Triggers",
        description: "Membuat fungsi tersimpan di server yang dapat dipanggil aplikasi, serta trigger pemicu otomatis ketika baris data diubah.",
        keyConcept: "Trigger mengotomatiskan audit perubahan data dan menjaga konsistensi integritas referensial database secara ketat."
      },
      {
        title: "Optimasi Query & Indexing",
        description: "Menganalisis performa kueri menggunakan kueri EXPLAIN dan mempercepat pencarian data besar menggunakan indeks B-Tree.",
        keyConcept: "Indeks bertindak seperti indeks kamus buku, memangkas proses pemindaian seluruh tabel (Full Table Scan) menjadi pencarian cepat."
      },
      {
        title: "Database Terdistribusi & Replikasi",
        description: "Konsep replikasi data Master-Slave, fragmentasi data horizontal/vertikal, dan transaksi konsisten terdistribusi.",
        keyConcept: "Replikasi database meningkatkan ketersediaan data (high availability) dan mendistribusikan beban kueri baca secara seimbang."
      }
    ],
    quizzes: [
      {
        question: "Apakah pengaruh utama dari pembuatan 'Index' pada kolom tabel database yang berukuran jutaan baris?",
        options: [
          "Mempercepat proses pencarian data (SELECT) secara drastis, namun menambah sedikit beban waktu saat penulisan data (INSERT/UPDATE)",
          "Mempercepat proses penulisan data baru, tetapi merusak data lama secara acak",
          "Menghapus seluruh baris data ganda secara otomatis setiap jam",
          "Memaksa database beralih menjadi serverless Firebase secara paksa"
        ],
        correctIndex: 0,
        explanation: "Indeks membuat struktur indeks pencarian cepat (seperti B-Tree). Hal ini sangat mempercepat kueri SELECT. Namun, karena indeks harus diperbarui saat data bertambah, proses INSERT/UPDATE/DELETE memerlukan sedikit kalkulasi tambahan."
      },
      {
        question: "Blok kode program SQL yang disimpan di server database dan didesain untuk terpicu (dijalankan) secara otomatis sesaat setelah aksi INSERT/UPDATE/DELETE terjadi disebut?",
        options: [
          "Stored Procedure",
          "Trigger",
          "View",
          "Transaction"
        ],
        correctIndex: 1,
        explanation: "Trigger bertindak sebagai pengawas otomatis. Ia dieksekusi oleh DBMS secara spontan ketika event modifikasi data terjadi untuk menjaga integritas data."
      },
      {
        question: "Konsep replikasi database di mana seluruh kueri tulis data (write) dikirim ke satu server utama sedangkan kueri baca (read) disebar ke beberapa server pembantu disebut?",
        options: [
          "Master-Slave Replication",
          "Master-Master Replication",
          "Database Sharding",
          "Horizontal Fragmentation"
        ],
        correctIndex: 0,
        explanation: "Master-Slave replication mendelegasikan tugas tulis ke server Master (pusat), lalu mereplikasi perubahannya ke server-server Slave untuk menangani beban pembacaan data tinggi."
      }
    ]
  },
  "Computer Vision": {
    description: "Mempelajari pemrosesan gambar digital tingkat lanjut agar komputer dapat menganalisis, mengenali pola objek, mendeteksi tepi, dan mengklasifikasikan citra menggunakan pustaka OpenCV Python.",
    topics: [
      {
        title: "Representasi Citra & Operasi Piksel",
        description: "Memahami matriks citra, konversi ruang warna (RGB, Grayscale, HSV), histogram citra, dan penyesuaian kontras.",
        keyConcept: "Citra digital dipandang komputer sebagai matriks dua dimensi berisi nilai intensitas piksel numerik."
      },
      {
        title: "Filtering Spasial & Deteksi Tepi",
        description: "Mengurangi noise gambar menggunakan Gaussian Blur dan melacak batas objek lewat operator Sobel, Laplacian, dan deteksi tepi Canny.",
        keyConcept: "Konvolusi matriks kernel meluncur di atas citra untuk menghitung nilai piksel baru berdasarkan tetangganya."
      },
      {
        title: "Segmentasi & Morfologi Citra",
        description: "Pemisahan objek dari latar belakang dengan Thresholding (ambang batas), serta operasi morfologi Dilation dan Erosion.",
        keyConcept: "Operasi morfologi merapikan lubang pixel kecil dan memisahkan objek-objek yang saling berdempetan."
      },
      {
        title: "Deteksi Objek & OpenCV",
        description: "Implementasi pelacakan kontur bentuk, deteksi lingkaran (Hough Transform), hingga deteksi wajah klasik berbasis Haar Cascade.",
        keyConcept: "Haar Cascades memindai fitur kontras wajah (mata, hidung) secara cepat di atas jendela citra yang bergeser."
      }
    ],
    quizzes: [
      {
        question: "Di dalam pemrosesan citra Computer Vision, apakah fungsi utama dari proses 'Gaussian Blur'?",
        options: [
          "Membuat gambar hitam putih menjadi berwarna alami secara otomatis",
          "Menghilangkan noise (derau) frekuensi tinggi dan menghaluskan detail citra",
          "Menghitung jumlah poligon objek 3D di layar komputer",
          "Mendeteksi koordinat lokasi wajah manusia secara realtime"
        ],
        correctIndex: 1,
        explanation: "Gaussian Blur adalah filter matematika low-pass filter yang digunakan untuk mengurangi noise citra, mereduksi detail yang tidak penting, serta menghaluskan piksel gambar sebelum dideteksi tepinya."
      },
      {
        question: "Manakah ruang warna (Color Space) yang memisahkan informasi kecerahan (value) dengan intensitas warna asli (hue, saturation) sehingga sangat disukai untuk deteksi warna konsisten?",
        options: [
          "RGB",
          "Grayscale",
          "HSV (Hue, Saturation, Value)",
          "CMYK"
        ],
        correctIndex: 2,
        explanation: "HSV mengisolasi warna asli (Hue) dari pencahayaan (Value), sehingga algoritma deteksi warna tidak mudah terganggu oleh bayangan atau fluktuasi sinar lampu."
      },
      {
        question: "Algoritma Canny Detector digunakan di Computer Vision untuk keperluan?",
        options: [
          "Mendeteksi garis batas tepi (edges) pada citra secara optimal",
          "Mengompres ukuran gambar JPG menjadi PNG",
          "Mengubah citra 2D menjadi model 3D cad",
          "Mendeteksi keberadaan teks sandi rahasia"
        ],
        correctIndex: 0,
        explanation: "Canny Edge Detection adalah standar deteksi tepi legendaris yang melalui fase penghalusan noise, pelacakan gradien arah tepi, non-maximum suppression, hingga thresholding histeresis."
      }
    ]
  },
  "Server Side Programming": {
    description: "Pengembangan backend arsitektur server terstruktur menggunakan framework PHP Laravel, menguasai pola MVC, ORM database, pembuatan layanan RESTful API, dan sistem keamanan token JWT.",
    topics: [
      {
        title: "Arsitektur MVC Laravel",
        description: "Pembagian tanggung jawab backend: Model untuk interaksi database, View penyaji presentasi data, dan Controller penampung logika bisnis.",
        keyConcept: "Pola MVC memisahkan kode logika backend dengan tampilan visual depan agar proyek besar mudah dirawat secara kolaboratif."
      },
      {
        title: "ORM Eloquent & Migrasi Database",
        description: "Memanipulasi tabel database relasional menggunakan objek pemrograman PHP berorientasi objek murni tanpa perlu kueri SQL mentah.",
        keyConcept: "Eloquent ORM memetakan satu buah tabel database langsung menjadi satu buah Class model di kode Laravel."
      },
      {
        title: "RESTful API Service",
        description: "Merancang antarmuka pertukaran data JSON standar industri berbasis metode HTTP (GET, POST, PUT, DELETE) yang bersih.",
        keyConcept: "REST API menyediakan endpoint pertukaran data tanpa menyimpan status koneksi pengguna di server (stateless)."
      },
      {
        title: "Autentikasi Bearer Token JWT",
        description: "Mekanisme pengamanan endpoint API backend menggunakan token tanda tangan digital JSON Web Token.",
        keyConcept: "Token JWT dikirimkan di header HTTP Bearer untuk mengesahkan identitas pengguna di setiap kueri API tanpa beban query sesi database."
      }
    ],
    quizzes: [
      {
        question: "Apakah peran utama dari komponen 'Controller' di dalam arsitektur pengembangan web MVC?",
        options: [
          "Menyusun kueri tabel database relasional secara fisik di memori sekunder",
          "Menerima request pengguna, memproses logika bisnis/data, dan mengembalikan response yang sesuai",
          "Menyajikan style CSS visual antarmuka agar website terlihat estetik",
          "Menghubungkan kabel ethernet switch fisik di ruang server data"
        ],
        correctIndex: 1,
        explanation: "Controller bertindak sebagai pengatur lalu lintas utama di MVC. Ia menerima request dari client (via router), meminta data dari Model, memproses logika bisnisnya, lalu mengirimkannya ke View atau mengembalikannya sebagai JSON API."
      },
      {
        question: "Manakah di bawah ini yang merupakan keuntungan menggunakan Eloquent ORM di Laravel dibandingkan query SQL mentah?",
        options: [
          "Memungkinkan query database dijalankan tanpa perlu menginstal server MySQL",
          "Menghilangkan bahasa pemrograman PHP dari server",
          "Mengizinkan interaksi basis data menggunakan penulisan sintaks OOP PHP yang intuitif dan aman dari SQL Injection",
          "Membuat halaman website merender style CSS secara instan"
        ],
        correctIndex: 2,
        explanation: "Eloquent ORM membungkus row database sebagai objek OOP, menyediakan fungsi-fungsi built-in (seperti find, save, delete) serta validasi otomatis terhadap SQL injection berbahaya."
      },
      {
        question: "Metode HTTP standar manakah yang dideklarasikan khusus di REST API untuk mengirimkan data baru (menambah record) ke server?",
        options: [
          "GET",
          "PUT",
          "DELETE",
          "POST"
        ],
        correctIndex: 3,
        explanation: "Dalam konvensi RESTful API, metode POST digunakan untuk mengirimkan payload data entitas baru ke backend server untuk diproses dan disimpan."
      }
    ]
  },

  // ── SEMESTER 5 ──
  "Deep Learning": {
    description: "Mempelajari arsitektur jaringan saraf tiruan mendalam (Deep Neural Networks), algoritma propagasi mundur (backpropagation), pemrosesan gambar CNN, dan klasifikasi teks RNN dengan TensorFlow/Keras.",
    topics: [
      {
        title: "Multi-Layer Perceptron & Backpropagation",
        description: "Arsitektur dasar saraf tiruan berlapis, fungsi aktivasi (ReLU, Sigmoid), fungsi kerugian, dan optimasi bobot lewat Gradient Descent.",
        keyConcept: "Backpropagation menyalurkan sinyal error dari output mundur ke belakang untuk memperbaiki bobot-bobot neuron."
      },
      {
        title: "Convolutional Neural Networks (CNN)",
        description: "Arsitektur deep learning khusus pengenalan pola gambar memanfaatkan layer konvolusi, pooling, dan fully connected layer.",
        keyConcept: "Layer konvolusi mengekstrak fitur spasial gambar secara otomatis mulai dari garis tepi hingga bentuk objek kompleks."
      },
      {
        title: "Recurrent Neural Networks (RNN) & LSTM",
        description: "Jaringan saraf dengan memori internal berurutan untuk memproses data deret waktu (time-series) dan teks (NLP).",
        keyConcept: "LSTM (Long Short-Term Memory) memiliki arsitektur pintu gerbang (gates) untuk mengatasi masalah hilangnya gradien informasi jangka panjang."
      },
      {
        title: "TensorFlow & Keras Implementation",
        description: "Praktik membangun, melatih, mengevaluasi, dan mendeploy model deep learning menggunakan framework TensorFlow Python.",
        keyConcept: "Keras menyediakan API tingkat tinggi yang intuitif di atas TensorFlow untuk merancang arsitektur model secara cepat."
      }
    ],
    quizzes: [
      {
        question: "Manakah jenis arsitektur Deep Learning yang paling unggul dan didesain khusus untuk menganalisis dan mengenali pola spasial pada data citra gambar?",
        options: [
          "RNN (Recurrent Neural Network)",
          "CNN (Convolutional Neural Network)",
          "LSTM (Long Short-Term Memory)",
          "Perceptron Tunggal"
        ],
        correctIndex: 1,
        explanation: "CNN (Convolutional Neural Network) didesain khusus untuk mengolah data grid dua dimensi seperti citra gambar karena kemampuan filternya dalam mengekstraksi fitur spasial secara berlapis."
      },
      {
        question: "Fungsi dari algoritma 'Backpropagation' di dalam pelatihan model Jaringan Saraf Tiruan adalah?",
        options: [
          "Membagikan data latih ke komputer komputasi awan cloud",
          "Menghapus neuron yang tidak aktif secara permanen",
          "Menyalurkan sinyal error dari output mundur ke belakang untuk memperbarui bobot-bobot neuron menggunakan gradient descent",
          "Mengompres model deep learning menjadi format ZIP"
        ],
        correctIndex: 2,
        explanation: "Backpropagation menghitung gradien parsial fungsi loss terhadap bobot dari output mundur ke input untuk mengoptimalkan bobot neuron agar loss semakin minim."
      },
      {
        question: "Mengapa arsitektur LSTM (Long Short-Term Memory) jauh lebih unggul dibandingkan RNN klasik dalam memproses data deret teks panjang?",
        options: [
          "Karena LSTM tidak membutuhkan kalkulasi turunan matematika",
          "Karena LSTM memecahkan masalah vanishing gradient dengan sistem gerbang (gates) penyimpan memori jangka panjang",
          "Karena LSTM otomatis mengubah teks menjadi format gambar JPG",
          "Karena LSTM hanya bisa berjalan di memori internal handphone"
        ],
        correctIndex: 1,
        explanation: "LSTM memelihara memori jangka panjang (cell state) yang dikontrol oleh Forget Gate, Input Gate, dan Output Gate untuk mencegah erosi nilai gradien pada deret waktu yang sangat panjang."
      }
    ]
  },
  "Mobile Programming": {
    description: "Pengembangan aplikasi ponsel cerdas sistem Android menggunakan bahasa pemrograman modern Kotlin, antarmuka Jetpack Compose, dan integrasi dengan layanan RESTful API backend.",
    topics: [
      {
        title: "Siklus Hidup Activity Android",
        description: "Memahami siklus hidup komponen aplikasi (onCreate, onStart, onResume, onPause, onDestroy) untuk mencegah kebocoran memori.",
        keyConcept: "Mengelola siklus hidup Activity dengan tepat menjaga aplikasi tetap lancar dan menghemat konsumsi baterai perangkat."
      },
      {
        title: "Jetpack Compose (Declarative UI)",
        description: "Membangun antarmuka mobile modern yang deklaratif dan reaktif menggunakan fungsi-fungsi Kotlin murni tanpa XML.",
        keyConcept: "Declarative UI merekonstruksi tampilan layar secara dinamis hanya saat terjadi perubahan state data terkait."
      },
      {
        title: "Manajemen Data & Arsitektur MVVM",
        description: "Pola arsitektur bersih memisahkan logika UI (View) dengan penyimpanan data (ViewModel) dan penanganan database lokal (Room).",
        keyConcept: "ViewModel mempertahankan data UI dari hancur saat terjadi rotasi layar perangkat ponsel."
      },
      {
        title: "Konsumsi API (Retrofit) & Coroutines",
        description: "Mengambil data JSON dari server backend secara asinkron di latar belakang (background thread) agar UI tidak membeku.",
        keyConcept: "Kotlin Coroutines memfasilitasi penulisan tugas berat asinkron dengan kode yang ringan, ringkas, dan non-blocking."
      }
    ],
    quizzes: [
      {
        question: "Apakah keuntungan utama menggunakan pola arsitektur MVVM (Model-View-ViewModel) pada pengembangan aplikasi Android?",
        options: [
          "Menjamin aplikasi mobile terpasang otomatis di iPhone tanpa perlu Xcode",
          "Mengurangi ukuran file gambar aplikasi menjadi nol kilobyte secara otomatis",
          "Memisahkan logika bisnis dan data dari komponen UI sehingga kode program lebih modular, mudah diuji, dan aman dari rotasi layar",
          "Memungkinkan aplikasi berjalan tanpa menggunakan baterai ponsel fisik"
        ],
        correctIndex: 2,
        explanation: "MVVM memisahkan tanggung jawab kode secara terstruktur. ViewModel menjaga state data tetap aman dari kehancuran siklus hidup Activity (seperti rotasi layar), sedangkan View hanya berfokus menampilkan layout grafis."
      },
      {
        question: "Method di dalam siklus hidup Activity Android (Activity Lifecycle) manakah yang dipanggil pertama kali ketika aplikasi diluncurkan?",
        options: [
          "onStart",
          "onResume",
          "onCreate",
          "onInitialize"
        ],
        correctIndex: 2,
        explanation: "onCreate() dipanggil pertama kali oleh OS Android saat Activity dibuat, menjadi tempat inisialisasi view layout, deklarasi binding data, dan state awal."
      },
      {
        question: "Teknologi multithreading Kotlin yang digunakan khusus untuk menjalankan operasi berat asinkronus (seperti fetch API) secara ringan tanpa memblokir UI utama adalah?",
        options: [
          "Java Threads",
          "Kotlin Coroutines",
          "AsyncTask",
          "Retrofit Query"
        ],
        correctIndex: 1,
        explanation: "Kotlin Coroutines memicu utas virtual yang sangat ringan untuk mengelola tugas asinkron dengan syntax yang seolah sinkron, menghindarkan UI utama (Main Thread) dari freeze."
      }
    ]
  },
  "Framework Programming": {
    description: "Pengembangan web skala besar modern berbasis pola arsitektur Single Page Application (SPA): menguasai framework React.js, TypeScript, state management, dan integrasi API.",
    topics: [
      {
        title: "React Komponen & Props",
        description: "Membuat blok-blok UI modular mandiri, mengirimkan parameter konfigurasi (props), dan merender data secara dinamis.",
        keyConcept: "Komponen adalah unit fungsional terkecil di React yang menggabungkan elemen visual HTML dengan logika JS."
      },
      {
        title: "State Management & React Hooks",
        description: "Mengontrol status data internal komponen menggunakan `useState`, memicu efek samping operasi dengan `useEffect`, dan Hooks kustom.",
        keyConcept: "State adalah memori lokal komponen yang memicu proses render ulang visual secara otomatis ketika nilainya diperbarui."
      },
      {
        title: "Routing & Client-Side Navigation",
        description: "Mekanisme perpindahan halaman web secara instan tanpa perlu reload dokumen HTML dari server memanfaatkan React Router.",
        keyConcept: "SPA mensimulasikan navigasi multi-halaman dengan membongkar-pasang komponen visual secara dinamis di browser."
      },
      {
        title: "TypeScript Integration",
        description: "Menambahkan pengetikan variabel ketat (strict typing) di atas kode React untuk mendeteksi bug kesalahan ketik sejak fase coding.",
        keyConcept: "TypeScript menjamin integritas parameter props dan state, menghindarkan error 'undefined is not a function' di produksi."
      }
    ],
    quizzes: [
      {
        question: "Di dalam framework React, fungsi utama dari hook 'useEffect' adalah untuk?",
        options: [
          "Menangani operasi efek samping (side effects) seperti fetch data dari API, setup subscription, atau manipulasi DOM manual",
          "Membuat variabel state lokal baru yang reaktif",
          "Mengubah file CSS menjadi file JavaScript secara otomatis di browser",
          "Mendefinisikan tipe data statis di dalam file konfigurasi TypeScript"
        ],
        correctIndex: 0,
        explanation: "Hook useEffect digunakan untuk mengeksekusi kode efek samping (side effects) setelah komponen selesai dirender ke layar, seperti mengambil data dari API backend, memasang event listener, atau sinkronisasi data."
      },
      {
        question: "Apakah peran utama dari berkas 'TypeScript' (.ts/.tsx) ketika diintegrasikan ke dalam proyek pemrograman React?",
        options: [
          "Mempercepat loading website di browser Chrome",
          "Memberikan warna neon otomatis pada teks kode editor",
          "Menyediakan sistem pengetikan variabel statis yang ketat untuk mendeteksi error penulisan kode sebelum program di-build",
          "Mengubah database MySQL menjadi serverless"
        ],
        correctIndex: 2,
        explanation: "TypeScript menambahkan static type checking pada JavaScript. Ini mendeteksi salah ketik properti objek, parameter fungsi yang kurang, atau ketidakcocokan tipe data langsung saat coding."
      },
      {
        question: "Bagaimanakah cara kerja arsitektur Single Page Application (SPA) di React untuk menyajikan konten halaman berbeda?",
        options: [
          "Dengan meminta dokumen HTML baru secara utuh ke web server di setiap klik menu",
          "Membongkar dan memuat ulang komponen visual secara dinamis di sisi klien (browser) menggunakan router client-side tanpa reload halaman",
          "Menyimpan seluruh data website ke memori lokal handphone user",
          "Menghubungkan browser langsung ke database Supabase tanpa backend"
        ],
        correctIndex: 1,
        explanation: "SPA menghindari full-page reload dengan mencegat navigasi link, kemudian merender komponen React yang sesuai secara instan dengan memodifikasi DOM di browser."
      }
    ]
  },
  "Statistik dan Probabilitas": {
    description: "Mempelajari pengumpulan, analisis, interpretasi, penyusunan presentasi data statistik deskriptif, teori probabilitas peluang, distribusi variabel acak, dan uji hipotesis penarikan keputusan.",
    topics: [
      {
        title: "Statistik Deskriptif & Distribusi Frekuensi",
        description: "Menghitung pemusatan data (Mean, Median, Modus) dan penyebaran data (Varians, Standar Deviasi, Kuartil).",
        keyConcept: "Standar Deviasi mengukur seberapa jauh sebaran titik data sampel menyimpang dari rata-rata pusatnya."
      },
      {
        title: "Teori Probabilitas & Variabel Acak",
        description: "Hukum dasar peluang, teorema Bayes, dan pemodelan variabel acak diskrit/kontinu.",
        keyConcept: "Teorema Bayes memperbarui probabilitas hipotesis berdasarkan bukti baru yang didapatkan di lapangan."
      },
      {
        title: "Distribusi Probabilitas Standar",
        description: "Mendalami model distribusi Binomial untuk kejadian sukses/gagal, distribusi Poisson, dan Distribusi Normal Gauss.",
        keyConcept: "Kurva Distribusi Normal berbentuk lonceng simetris yang ditentukan sepenuhnya oleh nilai rata-rata dan standar deviasi."
      },
      {
        title: "Estimasi & Uji Hipotesis",
        description: "Merumuskan hipotesis nol (H0) dan alternatif (H1), menghitung nilai p-value, dan menarik kesimpulan berdasarkan tingkat signifikansi.",
        keyConcept: "Uji hipotesis memberikan landasan bukti matematis untuk menerima atau menolak asumsi keputusan bisnis."
      }
    ],
    quizzes: [
      {
        question: "Apakah yang dimaksud dengan 'Standar Deviasi' (Simpangan Baku) di dalam statistika?",
        options: [
          "Nilai tengah dari sekumpulan data yang telah diurutkan",
          "Ukuran seberapa jauh variasi data menyebar dari nilai rata-rata pusatnya",
          "Selisih antara nilai data tertinggi dengan nilai data terendah",
          "Hasil penjumlahan seluruh nilai data dibagi dengan jumlah sampel"
        ],
        correctIndex: 1,
        explanation: "Standar Deviasi adalah ukuran statistik deskriptif yang menunjukkan tingkat penyebaran atau dispersi titik-titik data sampel dari nilai rata-rata (mean) pusatnya."
      },
      {
        question: "Teorema matematika yang digunakan khusus untuk memperbarui nilai peluang suatu hipotesis setelah diperoleh bukti atau informasi baru adalah?",
        options: [
          "Teorema Pythagoras",
          "Teorema Limit Pusat",
          "Teorema Bayes",
          "Hukum Newton"
        ],
        correctIndex: 2,
        explanation: "Teorema Bayes dirumuskan khusus untuk menghitung peluang bersyarat P(A|B), memperbarui peluang mula-mula (prior) setelah dipengaruhi oleh fakta baru (evidence)."
      },
      {
        question: "Uji statistik untuk memutuskan apakah hipotesis nol (H0) harus ditolak atau diterima berdasarkan batas tingkat signifikansi alpha disebut?",
        options: [
          "Uji Hipotesis (Hypothesis Testing)",
          "Uji Korelasi Pearson",
          "Analisis Distribusi Normal",
          "Ekualisasi Histogram"
        ],
        correctIndex: 0,
        explanation: "Uji Hipotesis menguji klaim sampel data dengan membandingkan nilai p-value dengan batas alpha (misal 5%) untuk menarik kesimpulan kesimpulan ilmiah yang signifikan."
      }
    ]
  },
  "Data Mining": {
    description: "Mempelajari teknik penemuan pola berharga tersembunyi dari sekumpulan dataset besar menggunakan algoritma klasifikasi (Decision Tree), klasterisasi (K-Means), dan aturan asosiasi.",
    topics: [
      {
        title: "Preprocessing Data",
        description: "Langkah membersihkan data kotor: penanganan data kosong (missing values), reduksi dimensi, normalisasi skala data, dan integrasi data.",
        keyConcept: "Kualitas input data mentah menentukan kualitas keakuratan pola akhir yang dihasilkan model (Garbage In, Garbage Out)."
      },
      {
        title: "Algoritma Klasifikasi",
        description: "Melatih model mengelompokkan data baru ke kelas target tertentu menggunakan K-Nearest Neighbors, Naive Bayes, dan Decision Tree.",
        keyConcept: "Decision Tree memecah dataset secara rekursif menjadi kelompok kecil berdasarkan nilai atribut pembagi terbaik (Information Gain)."
      },
      {
        title: "Klasterisasi Unsupervised (K-Means)",
        description: "Mengelompokkan kumpulan data tak berlabel ke dalam klaster berdasarkan kemiripan jarak kedekatan koordinat (Euclidean Distance).",
        keyConcept: "K-Means mencari pusat klaster (centroid) secara iteratif untuk meminimalkan variasi jarak dalam klaster yang sama."
      },
      {
        title: "Aturan Asosiasi (Association Rules)",
        description: "Menemukan pola hubungan belanja barang yang sering dibeli bersamaan menggunakan algoritma Apriori.",
        keyConcept: "Aturan asosiasi diukur berdasarkan nilai Support (popularitas item) dan Confidence (keandalan hubungan antarkomponen)."
      }
    ],
    quizzes: [
      {
        question: "Manakah di bawah ini yang merupakan algoritma data mining populer yang didesain khusus untuk tugas klasterisasi tanpa label (unsupervised clustering)?",
        options: [
          "Decision Tree",
          "Naive Bayes",
          "K-Means Clustering",
          "Linear Regression"
        ],
        correctIndex: 2,
        explanation: "K-Means adalah algoritma klasterisasi unsupervised yang membagi data tak berlabel menjadi K kelompok berdasarkan kedekatan jarak karakteristik data."
      },
      {
        question: "Dalam algoritma asosiasi Apriori, rasio tingkat keyakinan hubungan barang A dibeli bersamaan dengan barang B disebut?",
        options: [
          "Support",
          "Confidence",
          "Lift Ratio",
          "Gain Ratio"
        ],
        correctIndex: 1,
        explanation: "Confidence mengukur seberapa sering barang B dibeli jika barang A sudah dibeli, bernilai P(B|A) sebagai rasio keandalan transaksi."
      },
      {
        question: "Mengapa tahap 'Data Preprocessing' mutlak harus dilakukan terlebih dahulu sebelum dataset dimasukkan ke algoritma pembelajaran mesin?",
        options: [
          "Agar ukuran file database SQL bertambah besar",
          "Untuk menghapus seluruh data numerik desimal",
          "Membersihkan noise, mengisi missing value, dan menstandarkan skala agar keakuratan model tetap tinggi (mencegah garbage-in-garbage-out)",
          "Menghubungkan data ke media sosial pribadi secara asinkronus"
        ],
        correctIndex: 2,
        explanation: "Dataset riil kerap mengandung duplikasi, data kosong, atau rentang skala jomplang yang dapat menyesatkan pelatihan model. Preprocessing merapikan kondisi ini."
      }
    ]
  },
  "Pengolahan Citra Digital (PCD)": {
    description: "Mempelajari teknik manipulasi matematika pada citra dua dimensi, transformasi domain frekuensi, restorasi piksel, ekstraksi fitur tepi, dan kompresi citra digital.",
    topics: [
      {
        title: "Sampling & Kuantisasi Citra",
        description: "Mengubah gambar optik kontinu menjadi koordinat kisi piksel digital (sampling) dan memetakan warna intensitas ke nilai diskrit biner (kuantisasi).",
        keyConcept: "Resolusi spasial ditentukan oleh sampling, sedangkan kedalaman warna ditentukan oleh tingkat kuantisasi bit."
      },
      {
        title: "Transformasi Fourier (Frekuensi Domain)",
        description: "Menganalisis citra berdasarkan spektrum frekuensi spasialnya menggunakan Fast Fourier Transform (FFT).",
        keyConcept: "Transformasi Fourier memetakan informasi piksel gambar menjadi komponen frekuensi gelombang sinus untuk mempermudah filter noise."
      },
      {
        title: "Restorasi & Perbaikan Citra (Enhancement)",
        description: "Meningkatkan kontras gambar lewat Ekualisasi Histogram dan mereduksi bintik noise lewat median/mean spatial filtering.",
        keyConcept: "Ekualisasi Histogram meratakan distribusi intensitas warna piksel untuk memunculkan detail area gelap tersembunyi."
      },
      {
        title: "Kompresi Citra Digital",
        description: "Teknik mereduksi ukuran file gambar secara lossy (JPEG) maupun lossless (PNG) dengan membuang redundansi informasi spasial.",
        keyConcept: "Kompresi JPEG memanfaatkan kelemahan mata manusia terhadap detail frekuensi tinggi untuk memangkas ukuran berkas."
      }
    ],
    quizzes: [
      {
        question: "Apakah tujuan dilakukannya proses 'Ekualisasi Histogram' pada pengolahan citra digital?",
        options: [
          "Meningkatkan kontras citra secara global dengan meratakan distribusi intensitas tingkat keabuan piksel",
          "Mengurangi ukuran resolusi dimensi piksel gambar menjadi setengahnya",
          "Mendeteksi keberadaan wajah manusia di dalam gambar secara instan",
          "Mengubah format gambar PNG menjadi vektor SVG secara matematis"
        ],
        correctIndex: 0,
        explanation: "Ekualisasi Histogram mendistribusikan ulang nilai intensitas piksel citra secara merata di seluruh rentang warna keabuan, sehingga kontras gambar meningkat tajam secara otomatis."
      },
      {
        question: "Dalam konversi citra analog kontinu menjadi citra digital, proses pemetaan intensitas warna kontinu ke dalam nilai-nilai bit diskrit disebut?",
        options: [
          "Sampling",
          "Kuantisasi (Quantization)",
          "Konvolusi",
          "Ekualisasi"
        ],
        correctIndex: 1,
        explanation: "Kuantisasi menetapkan nilai bit biner (misal 8-bit menghasilkan 256 gradasi) untuk merepresentasikan rentang warna kontinu dari optik asli."
      },
      {
        question: "Apakah perbedaan esensial dari teknik kompresi citra Lossless (seperti PNG) dengan Lossy (seperti JPEG)?",
        options: [
          "Lossless mempertahankan data citra asli secara utuh tanpa degradasi kualitas, sedangkan Lossy membuang sebagian data tak terlihat demi memangkas ukuran file",
          "Lossless selalu menghasilkan ukuran file lebih besar dari format mentah RAW",
          "Lossy hanya bisa berjalan di sistem operasi Android",
          "Tidak ada beda kualitas, hanya ekstensi filenya saja yang diubah"
        ],
        correctIndex: 0,
        explanation: "Lossless (seperti PNG) mengompres data tanpa kehilangan piksel satu pun. Lossy (seperti JPEG) mengeliminasi komponen warna halus yang kurang terdeteksi mata manusia untuk kompresi file jauh lebih kecil."
      }
    ]
  },
  "Pendidikan Kewarganegaraan": {
    description: "Menanamkan wawasan kebangsaan, nilai-nilai ketahanan nasional adatif, kesadaran hak dan kewajiban warga negara, serta etika kewarganegaraan digital yang beradab.",
    topics: [
      {
        title: "Wawasan Nusantara & Geopolitik",
        description: "Cara pandang bangsa Indonesia mengenai diri dan lingkungannya sebagai satu kesatuan wilayah darat, laut, dan udara.",
        keyConcept: "Wawasan Nusantara menyatukan keberagaman suku bangsa dalam bingkai Negara Kesatuan Republik Indonesia."
      },
      {
        title: "Demokrasi & Konstitusi UUD 1945",
        description: "Prinsip kedaulatan rakyat, pembagian kekuasaan Trias Politika, dan perlindungan Hak Asasi Manusia (HAM) secara konstitusional.",
        keyConcept: "UUD 1945 bertindak sebagai hukum dasar tertulis tertinggi yang membatasi kekuasaan penguasa negara."
      },
      {
        title: "Ketahanan Nasional di Era Digital",
        description: "Menjaga kedaulatan informasi bangsa dari ancaman siber, hoaks perpecahan, dan perang asimetris teknologi informasi.",
        keyConcept: "Ketahanan nasional menuntut kecakapan warga negara dalam memfilter disinformasi di media digital."
      },
      {
        title: "Kewarganegaraan Digital (Digital Citizenship)",
        description: "Mempelajari etika berinteraksi di ruang siber, perlindungan privasi data pribadi, dan kepatuhan hukum UU ITE.",
        keyConcept: "Etika kewarganegaraan digital mengutamakan kesopanan berkomentar dan tanggung jawab menjaga keamanan jejak digital diri."
      }
    ],
    quizzes: [
      {
        question: "Manakah perilaku yang paling mencerminkan etika kewarganegaraan digital (Digital Citizenship) yang baik di ruang siber?",
        options: [
          "Menyebarkan tautan berita sensasional tanpa memverifikasi kebenarannya",
          "Menghargai privasi orang lain, menyaring informasi sebelum membagikannya, dan berkata sopan di media sosial",
          "Menggunakan foto profil palsu untuk mengintimidasi pengguna internet lain",
          "Melakukan tindakan peretasan website instansi resmi pemerintah untuk hiburan"
        ],
        correctIndex: 1,
        explanation: "Etika kewarganegaraan digital menuntut tanggung jawab moral yang sama dengan dunia nyata, termasuk menghormati hak cipta/privasi, menyaring hoaks (saring sebelum sharing), dan menjaga etika berkomunikasi."
      },
      {
        question: "Cara pandang bangsa Indonesia mengenai keutuhan diri dan lingkungannya sebagai satu kesatuan geografis terintegrasi disebut?",
        options: [
          "Wawasan Nusantara",
          "Ketahanan Nasional",
          "Bhinneka Tunggal Ika",
          "Geopolitik Global"
        ],
        correctIndex: 0,
        explanation: "Wawasan Nusantara menegaskan keutuhan segenap wilayah tanah air dari Sabang hingga Merauke sebagai kesatuan politik, ekonomi, sosial budaya, dan pertahanan."
      },
      {
        question: "Manakah di bawah ini yang paling berhak menyandang kewajiban mutlak bela negara di era siber modern saat ini?",
        options: [
          "Hanya tentara nasional TNI dan kepolisian POLRI saja",
          "Pihak developer dan admin keamanan server pemerintah saja",
          "Seluruh warga negara Indonesia tanpa terkecuali melalui kontribusi penguatan literasi digital, pencegahan hoaks, dan kepatuhan siber",
          "Para hacker lokal bersertifikat internasional"
        ],
        correctIndex: 2,
        explanation: "Bela negara adalah hak sekaligus kewajiban seluruh warga negara Indonesia. Di era digital, ini terwujud dalam bentuk literasi tangkal hoaks, menjaga kedamaian medsos, dan kedaulatan data nasional."
      }
    ]
  },

  // ── SEMESTER 6 ──
  "Pengembangan Karir": {
    description: "Persiapan matang memasuki ekosistem industri profesional: personal branding digital, penyusunan portofolio portofolio produk komersial, teknik penulisan resume resume ATS-friendly, dan simulasi wawancara kerja.",
    topics: [
      {
        title: "Personal Branding & LinkedIn",
        description: "Membangun identitas profesional online yang terpercaya, menonjolkan keahlian khusus di profil LinkedIn, dan memperluas jaringan koneksi industri.",
        keyConcept: "Personal branding memetakan nilai jual unik keahlian Anda ke dalam media digital profesional yang mudah ditemukan rekruter."
      },
      {
        title: "Portofolio Digital Impresif",
        description: "Teknik menyajikan dokumentasi studi kasus projek nyata secara detail, ringkas, visual, dan menarik minat calon klien.",
        keyConcept: "Portofolio yang baik tidak sekadar memamerkan kode, tetapi menceritakan solusi pemecahan masalah dan dampak nyatanya."
      },
      {
        title: "Resume & CV ATS-Friendly",
        description: "Format penulisan resume standar industri yang mudah dipindai oleh sistem kecerdasan buatan screening lamaran kerja.",
        keyConcept: "Resume ATS mengandalkan tata letak kolom tunggal yang bersih dan penyisipan kata kunci keahlian yang relevan secara organik."
      },
      {
        title: "Wawancara Kerja (Interview) & Negosiasi",
        description: "Menjawab pertanyaan teknis dan HRD menggunakan metode STAR (Situation, Task, Action, Result), serta etika negosiasi kompensasi.",
        keyConcept: "Metode STAR menstrukturkan jawaban wawancara agar kronologis, berfokus tindakan, dan menyajikan hasil terukur."
      }
    ],
    quizzes: [
      {
        question: "Apakah tujuan utama dari penyusunan format Resume/CV dengan kriteria 'ATS-Friendly'?",
        options: [
          "Untuk memperbanyak ornamen warna-warni dan ilustrasi dekoratif di CV",
          "Meminimalkan jumlah halaman lamaran menjadi setengah halaman saja",
          "Agar mudah dipindai dan diberi nilai tinggi oleh sistem penyaring otomatis (Application Tracking System) yang digunakan rekruter perusahaan",
          "Menyembunyikan riwayat pendidikan formal pelamar secara permanen"
        ],
        correctIndex: 2,
        explanation: "Perusahaan besar menggunakan software ATS untuk memfilter CV secara otomatis. Format ATS-friendly menggunakan layout bersih tanpa elemen tabel rumit/grafik agar kata kunci kompetensi pelamar dapat terekstrak sempurna."
      },
      {
        question: "Dalam menjawab pertanyaan wawancara (interview) perilaku, metode STAR terbukti sangat efektif. Apakah kepanjangan dari singkatan STAR?",
        options: [
          "System, Technology, Application, Release",
          "Situation, Task, Action, Result",
          "Salary, Time, Agreement, Responsibility",
          "Strategy, Theory, Analysis, Review"
        ],
        correctIndex: 1,
        explanation: "STAR mewakili Situation (konteks masalah), Task (apa tanggung jawab Anda), Action (langkah konkret yang Anda kerjakan), dan Result (hasil terukur yang dicapai)."
      },
      {
        question: "Bagaimanakah strategi personal branding yang paling efektif bagi lulusan baru (fresh graduate) bidang Teknologi Informasi di platform LinkedIn?",
        options: [
          "Menulis status keluhan tentang sulitnya mencari kerja setiap hari",
          "Membagikan studi kasus pengerjaan proyek akhir, sertifikasi keahlian, kontribusi open source, serta ulasan teknologi relevan secara konsisten",
          "Mengirimkan spam CV lewat pesan chat langsung ke semua direktur perusahaan raksasa",
          "Menyembunyikan riwayat keahlian pemrograman agar dinilai misterius"
        ],
        correctIndex: 1,
        explanation: "Personal branding terbaik dibangun melalui pembuktian kompetensi nyata secara publik (social proof), seperti menceritakan kendala dan penyelesaian proyek portofolio Anda secara profesional."
      }
    ]
  },
  "Personality Development": {
    description: "Pengembangan kecerdasan emosional diri: etika komunikasi interpersonal yang asertif, teknik berbicara di depan umum (public speaking), kepemimpinan adaptif dalam tim, dan manajemen stres produktif.",
    topics: [
      {
        title: "Kecerdasan Emosional & Asertivitas",
        description: "Mengenali potensi emosi diri, berempati pada rekan tim, dan menyampaikan opini secara lugas dan sopan tanpa menyinggung.",
        keyConcept: "Komunikasi asertif memperjuangkan hak pendapat diri sendiri dengan tetap menghormati hak batasan orang lain."
      },
      {
        title: "Seni Public Speaking",
        description: "Mengatasi kecemasan demam panggung, mengatur teknik intonasi vokal, bahasa tubuh, dan struktur pembukaan presentasi yang memikat.",
        keyConcept: "Presentasi yang sukses memadukan konten informasi yang kredibel dengan penyampaian cerita (storytelling) yang empati."
      },
      {
        title: "Kepemimpinan Adaptif & Kolaborasi",
        description: "Gaya kepemimpinan situasional, pembagian pendelegasian tugas secara adil, dan resolusi konflik secara konstruktif di tim proyek.",
        keyConcept: "Pemimpin yang baik memfasilitasi potensi terbaik tim dan memikul tanggung jawab bersama atas kegagalan."
      },
      {
        title: "Manajemen Stres & Manajemen Waktu",
        description: "Menghindari kelelahan mental (burnout) kerja, merumuskan prioritas tugas lewat kuadran Eisenhower, dan menjaga keseimbangan hidup.",
        keyConcept: "Kuadran Eisenhower membagi tugas menjadi Mendesak-Penting untuk mengoptimalkan fokus energi harian."
      }
    ],
    quizzes: [
      {
        question: "Manakah di bawah ini yang mencerminkan gaya komunikasi yang 'Asertif' ketika menghadapi perbedaan pendapat dalam tim?",
        options: [
          "Menyerang rekan yang tidak setuju secara verbal untuk memenangkan ego",
          "Menyampaikan pendapat pribadi secara jujur, lugas, dengan nada tenang dan tetap mendengarkan argumen rekan lain secara objektif",
          "Memilih diam pasrah meskipun tidak setuju demi menghindari gesekan konflik",
          "Melaporkan ketidaksetujuan langsung kepada atasan tertinggi tanpa diskusi internal tim"
        ],
        correctIndex: 1,
        explanation: "Komunikasi asertif adalah titik tengah antara pasif dan agresif. Menghargai diri sendiri dengan berani berpendapat, sekaligus menghargai orang lain dengan mendengarkan secara hormat."
      },
      {
        question: "Menurut matriks manajemen waktu Eisenhower, tugas manakah yang harus segera dieksekusi secara mandiri saat itu juga?",
        options: [
          "Tugas yang Mendesak dan Penting (Urgent and Important)",
          "Tugas yang Tidak Mendesak namun Penting",
          "Tugas yang Mendesak tetapi Tidak Penting",
          "Tugas yang Tidak Mendesak dan Tidak Penting"
        ],
        correctIndex: 0,
        explanation: "Kuadran 1 (Mendesak & Penting) adalah krisis atau tenggat waktu dekat yang harus ditangani segera (Do It Now) agar tidak berdampak fatal."
      },
      {
        question: "Langkah terbaik untuk meredam demam panggung (kecemasan berlebih) sesaat sebelum melangsungkan presentasi publik adalah?",
        options: [
          "Menghindari kontak mata dengan penonton sepanjang sesi presentasi",
          "Melakukan pernapasan dalam teratur (deep breathing) dan memfokuskan pikiran pada pesan penting yang ingin dibagikan",
          "Mempercepat tempo bicara secepat mungkin agar sesi presentasi segera selesai",
          "Mengonsumsi kafein kopi dosis tinggi sebelum naik panggung"
        ],
        correctIndex: 1,
        explanation: "Pernapasan diafragma yang dalam menurunkan detak jantung akibat adrenalin kecemasan secara biologis, membantu otak berpikir jernih dan rileks."
      }
    ]
  },
  "Pendidikan Pancasila": {
    description: "Mendalami Pancasila sebagai ideologi pemersatu bangsa, dasar konstitusi negara, etika kehidupan bermasyarakat, serta pedoman implementasi keadilan sosial di era modern digital.",
    topics: [
      {
        title: "Sejarah Perumusan Pancasila",
        description: "Menelaah pidato BPUPKI Bung Karno, piagam Jakarta, dan proses konsensus luhur para pendiri bangsa melahirkan dasar negara.",
        keyConcept: "Pancasila dirancang sebagai titik temu filosofis (philosofische grondslag) yang menyatukan keberagaman Indonesia."
      },
      {
        title: "Nilai Etis Sila Pancasila",
        description: "Memaknai nilai ketuhanan, kemanusiaan beradab, persatuan, kerakyatan musyawarah, dan keadilan sosial bagi seluruh rakyat.",
        keyConcept: "Pancasila mengamanatkan agar pembangunan IPTEK dan ekonomi harus selalu memuliakan martabat kemanusiaan."
      },
      {
        title: "Pancasila sebagai Filter Ideologi Global",
        description: "Menangkal bahaya radikalisme ekstrim, konsumerisme buta, dan individualisme egois di era keterbukaan informasi internet.",
        keyConcept: "Nilai-nilai Pancasila menjadi pemandu kompas moral bangsa agar tidak larut dalam arus negatif globalisasi."
      },
      {
        title: "Implementasi Pancasila Profesional",
        description: "Mengamalkan toleransi beragama di kantor, kerja sama tim lintas suku, bersikap adil, dan mengutamakan kepentingan nasional.",
        keyConcept: "Integritas moral profesional adalah wujud pengamalan nyata butir Pancasila dalam karir pekerjaan."
      }
    ],
    quizzes: [
      {
        question: "Mengapa Pancasila disebut sebagai 'Philosofische Grondslag' bagi Negara Indonesia?",
        options: [
          "Karena ia merupakan fondasi filsafat mendalam, pandangan hidup, dan dasar negara tertulis yang menyatukan seluruh rakyat",
          "Karena Pancasila hanya berlaku untuk mahasiswa fakultas filsafat saja",
          "Karena Pancasila dibentuk khusus untuk mengatur operasional server komputer",
          "Karena ia membatasi rakyat Indonesia untuk mempelajari sains modern dari luar"
        ],
        correctIndex: 0,
        explanation: "Philosofische Grondslag berarti pondasi filsafat negara. Pancasila merupakan landasan berpikir, pandangan hidup, serta nilai moralitas tertinggi yang menopang seluruh tatanan hukum dan negara Indonesia."
      },
      {
        question: "Mengamalkan toleransi yang kuat antar-rekan kerja yang berbeda latar belakang agama di kantor IT mencerminkan nilai etis dari sila Pancasila ke-?",
        options: [
          "Sila Kedua",
          "Sila Ketiga",
          "Sila Kesatu (Ketuhanan Yang Maha Esa)",
          "Sila Kelima"
        ],
        correctIndex: 2,
        explanation: "Toleransi beragama, kebebasan menjalankan ibadah masing-masing di tempat kerja, merupakan pengamalan langsung butir Sila Kesatu."
      },
      {
        question: "Keadilan sosial di era digital dapat terwujud dalam dunia profesional teknologi melalui kontribusi?",
        options: [
          "Membatasi akses internet hanya untuk daerah perkotaan saja",
          "Mendesain teknologi/aplikasi inklusif yang mudah diakses difabel serta mendorong literasi digital merata",
          "Mengambil kode program developer lain secara ilegal untuk diperjualbelikan",
          "Menjual produk software dengan harga setinggi mungkin tanpa pandang wilayah"
        ],
        correctIndex: 1,
        explanation: "Sila kelima (Keadilan Sosial) menuntut penyetaraan hak. Dalam dunia digital, ini tecermin lewat perancangan aksesibilitas (accessibility) yang adil dan inklusif bagi semua golongan masyarakat."
      }
    ]
  },
  "Bahasa Indonesia": {
    description: "Penguasaan tata tulis bahasa Indonesia ragam ilmiah baku, teknik menyusun karya tulis akademik (makalah, laporan teknis), penyusunan abstrak, dan etika kutipan ilmiah.",
    topics: [
      {
        title: "Ragam Bahasa Ilmiah Baku",
        description: "Membedakan kata baku dan tidak baku, pembentukan kalimat efektif yang logis, dan penerapan kaidah ejaan bahasa Indonesia (PUEBI).",
        keyConcept: "Kalimat ilmiah harus objektif, logis, lugas, dan bebas dari ambiguitas penafsiran ganda."
      },
      {
        title: "Sistematika Karya Ilmiah",
        description: "Struktur penulisan karya ilmiah standar: Pendahuluan, Tinjauan Pustaka, Metode, Analisis Pembahasan, Kesimpulan, dan Daftar Pustaka.",
        keyConcept: "Struktur karya ilmiah dirancang sistematis agar alur pembuktian kebenaran akademis dapat ditelusuri secara logis."
      },
      {
        title: "Teknik Parafrasa & Anti-Plagiarisme",
        description: "Mengungkapkan kembali ide penulis lain menggunakan gaya bahasa sendiri tanpa mengubah arti penting aslinya.",
        keyConcept: "Parafrasa yang benar disertai kutipan sumber tepercaya menghindarkan tulisan dari kejahatan plagiarisme."
      },
      {
        title: "Penyusunan Abstrak & Laporan Teknis",
        description: "Menulis intisari laporan proyek yang padat, informatif, mencakup latar belakang masalah, metode, hasil, dan kesimpulan.",
        keyConcept: "Abstrak bertindak sebagai brosur utama karya tulis yang menyajikan kesimpulan riset dalam maksimal 250 kata."
      }
    ],
    quizzes: [
      {
        question: "Apakah yang dimaksud dengan tindakan 'Parafrasa' dalam penulisan karya tulis ilmiah akademis?",
        options: [
          "Menyalin persis satu paragraf penuh karya orang lain tanpa izin dan mengakuinya sebagai karya pribadi",
          "Menuliskan kembali ide/informasi dari penulis lain menggunakan kata-kata sendiri tanpa mengubah makna aslinya, serta mencantumkan sumber",
          "Menghapus seluruh daftar pustaka rujukan untuk menghemat jumlah halaman kertas",
          "Mengubah naskah bahasa Indonesia ilmiah menjadi puisi romantis"
        ],
        correctIndex: 1,
        explanation: "Parafrasa adalah menuliskan kembali ide orang lain dengan bahasa sendiri secara kreatif dan legal untuk menghindari plagiarisme, dengan kewajiban mutlak tetap menyertakan sitasi rujukan sumber asli."
      },
      {
        question: "Manakah di bawah ini yang merupakan contoh penulisan kalimat ilmiah baku yang efektif dan logis?",
        options: [
          "Peneliti mencurigai kalau server basis data itu mati karena kabelnya dimakan tikus.",
          "Berdasarkan analisis hasil pengujian, sistem backend Laravel mampu merespons kueri dalam waktu 15 milidetik.",
          "Menurut saya, mungkin programnya lumayan lambat sekali kalau datanya kebanyakan.",
          "Mata kuliah ini sangat asyik sekali di mana saya belajar koding Java."
        ],
        correctIndex: 1,
        explanation: "Kalimat ilmiah baku wajib ditulis secara objektif, lugas, terukur, pasif/netral, serta bebas dari penggunaan bahasa percakapan sehari-hari."
      },
      {
        question: "Abstrak di dalam laporan tugas akhir/skripsi harus menyajikan informasi padat yang mencakup?",
        options: [
          "Daftar lengkap keluhan mahasiswa selama kuliah di jurusan IT",
          "Biografi lengkap penulis beserta daftar riwayat hidup",
          "Latar belakang singkat, tujuan penelitian, metode yang digunakan, hasil analisis utama, dan kesimpulan riset",
          "Kumpulan istilah glosarium kamus komputer bahasa Inggris"
        ],
        correctIndex: 2,
        explanation: "Abstrak adalah representasi ringkas tulisan (maksimal 250 kata) yang menguraikan esensi utuh penelitian dari pendahuluan, metode, hingga temuan kesimpulan akhir."
      }
    ]
  },
  "Basic English": {
    description: "Pengembangan kemampuan komunikasi bahasa Inggris aktif untuk lingkungan kerja teknologi global: penulisan email profesional, diskusi teknis, presentasi slide, dan pemahaman dokumen teknis IT.",
    topics: [
      {
        title: "Technical Reading & IT Vocabulary",
        description: "Memahami dokumentasi API, buku manual teknologi, dan artikel riset berbahasa Inggris tanpa kendala hambatan istilah.",
        keyConcept: "Penguasaan kosa kata teknis IT mempercepat pemecahan masalah (debugging) melalui forum global seperti Stack Overflow."
      },
      {
        title: "Professional Email & Writing",
        description: "Menulis korespondensi bisnis formal berbahasa Inggris, lamaran pekerjaan, cover letter, dan pelaporan bug teknis secara profesional.",
        keyConcept: "Email profesional yang sopan dan terstruktur meningkatkan reputasi profesionalisme Anda di hadapan klien internasional."
      },
      {
        title: "Technical Presentation (Public Speaking)",
        description: "Teknik mempresentasikan portofolio proyek perangkat lunak di hadapan audiens internasional dengan alur transisi slide yang mulus.",
        keyConcept: "Presentasi teknis yang sukses memfokuskan visual pada solusi arsitektur aplikasi dan cara kerja sistemnya."
      },
      {
        title: "Interactive Workplace English",
        description: "Melatih kelancaran diskusi kolaborasi tim (Scrum meetings), memberikan feedback taktis, dan melangsungkan negosiasi proyek.",
        keyConcept: "Komunikasi bahasa Inggris yang asertif memupuk rasa percaya diri berkarir di perusahaan global (remote work)."
      }
    ],
    quizzes: [
      {
        question: "Which of the following phrases is the most professional way to start a business inquiry email in English?",
        options: [
          "Yo what's up, I need some websites designed real quick, reply fast.",
          "I am writing to inquire about the web development services your company provides.",
          "Hey! Gimme some details about your website code now, please.",
          "To whoever, I want a site, tell me the prices ASAP."
        ],
        correctIndex: 1,
        explanation: "'I am writing to inquire about...' is a highly polite, clear, and standard professional opening phrase for business correspondence in English."
      },
      {
        question: "In technical IT terminology, what does the common term 'deprecate' mean when referring to a software library or API?",
        options: [
          "To delete the server physically from the data center room",
          "To announce that a feature is outdated, should be avoided, and will be phased out in future releases",
          "To automatically double the performance speed of the database query",
          "To translate the code from Java directly to C++ inline"
        ],
        correctIndex: 1,
        explanation: "Deprecate indicates a system/API is still functional for backward compatibility but is obsolete, discouraged from use, and slated for complete removal."
      },
      {
        question: "Which option provides the most formal and professional way to deliver negative feedback during a team review?",
        options: [
          "Your code is completely garbage, write it again now.",
          "I noticed some edge cases that might cause issues; let's discuss how we can refine this implementation.",
          "I don't like this features, please delete all files immediately.",
          "Whatever you did here, it looks so messy, I am not going to review this."
        ],
        correctIndex: 1,
        explanation: "Constructive alignment focuses on the problem rather than the person, politely suggesting collaborative refinements instead of using harsh criticism."
      }
    ]
  },
  "Praktek Kerja Lapangan": {
    description: "Pengalaman kerja industri nyata: berkolaborasi di dalam tim engineering profesional, menerapkan teori akademis ke dalam proyek nyata, dan mengasah soft skills koordinasi kerja.",
    topics: [
      {
        title: "Integrasi Budaya Kerja Industri",
        description: "Beradaptasi dengan jam kerja profesional, struktur organisasi perusahaan, etika komunikasi kantor, dan aturan kerahasiaan data (NDA).",
        keyConcept: "PKL menjembatani jurang pemisah antara teori akademis di kelas dengan realitas dinamika kerja industri sesungguhnya."
      },
      {
        title: "Version Control Kolaboratif (Git)",
        description: "Praktik membagi tugas pengerjaan kode dengan aman menggunakan Git Branching, Pull Request, Resolving Conflicts, dan Code Review.",
        keyConcept: "Git branch memisahkan fitur baru dari kode produksi utama untuk mencegah kerusakan sistem saat integrasi."
      },
      {
        title: "Penyelesaian Proyek Komersial",
        description: "Terlibat langsung dalam mendesain, menulis kode, menguji, dan mendeploy aplikasi fungsional yang digunakan klien nyata.",
        keyConcept: "Proyek komersial menuntut penulisan kode yang bersih, terdokumentasi, dan lolos standar uji kelayakan tim QA."
      },
      {
        title: "Penyusunan Laporan PKL & Refleksi",
        description: "Menulis laporan formal pertanggungjawaban kegiatan magang, menganalisis solusi teknis yang diberikan, dan presentasi hasil magang.",
        keyConcept: "Laporan PKL melatih kemampuan sintesis analisis kontribusi kerja nyata ke dalam dokumen ilmiah terstruktur."
      }
    ],
    quizzes: [
      {
        question: "Di dalam version control Git yang sering digunakan saat kolaborasi magang (PKL), apakah kegunaan dari proses 'Pull Request' (PR)?",
        options: [
          "Menghapus seluruh salinan file proyek di komputer server pusat secara permanen",
          "Mengunduh file gambar promosi perusahaan untuk dijadikan wallpaper desktop",
          "Mengajukan perubahan kode di branch pribadi untuk direview, didiskusikan, dan digabungkan (merge) ke branch utama oleh tim",
          "Memaksa rekan kerja menghentikan aktivitas coding mereka secara sepihak"
        ],
        correctIndex: 2,
        explanation: "Pull Request (PR) adalah media kolaborasi dalam Git di mana developer memohon peninjauan kode (code review) kepada rekan tim sebelum kodenya disetujui untuk disatukan dengan kode produk utama."
      },
      {
        question: "Apakah kegunaan utama dari ditandatanganinya perjanjian kerahasiaan atau NDA (Non-Disclosure Agreement) saat memulai magang di perusahaan?",
        options: [
          "Melarang karyawan keluar dari kantor sebelum jam kerja selesai",
          "Mengikat secara hukum untuk menjaga kerahasiaan data sensitif, informasi bisnis, dan kekayaan intelektual milik perusahaan agar tidak dibocorkan ke luar",
          "Menetapkan gaji pokok bulanan karyawan magang secara mutlak",
          "Membatasi karyawan menggunakan sistem operasi selain Windows"
        ],
        correctIndex: 1,
        explanation: "NDA bertujuan melindungi aset data internal dan kekayaan intelektual rahasia perusahaan dari kebocoran ke pihak luar selama atau sesudah masa kerja berakhir."
      },
      {
        question: "Bagaimanakah tindakan terbaik untuk mengatasi terjadinya 'Merge Conflict' di Git ketika menggabungkan baris kode fitur Anda dengan branch utama?",
        options: [
          "Menghapus folder .git lokal dan menyerah menghentikan magang",
          "Melakukan overwrite memaksa push paksa (force push) untuk menghapus kode rekan lain",
          "Melakukan komunikasi dengan rekan kerja terkait untuk mendiskusikan baris kode mana yang benar, memperbaikinya secara manual di file konflik, lalu menyimpannya",
          "Menunggu server mati secara alami baru mengunggah file cadangan baru"
        ],
        correctIndex: 2,
        explanation: "Merge Conflict terjadi saat dua developer mengubah baris kode yang sama. Cara penyelesaian terbaik adalah melacak letak penanda konflik, berdiskusi dengan penulis kode asli, menyelesaikan konflik manual di editor, lalu commit ulang."
      }
    ]
  }
};
