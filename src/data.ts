import { Subject, QuizCategory, ARModel, VideoItem } from './types';

export const SUBJECTS: Subject[] = [
  {
    id: 'matematika',
    title: 'Mathematics',
    icon: 'calculate',
    description: 'From foundational algebra to advanced calculus, explore structured lessons that build strong analytical and problem-solving skills.',
    level: 'SD - SMA / Umum',
    modulesCount: 12,
    modules: [
      {
        id: 'm1',
        title: 'Konsep Dasar Aljabar & Variabel',
        duration: '15 menit',
        summary: 'Memahami bagaimana variabel merepresentasikan nilai yang tidak diketahui.',
        content: 'Aljabar adalah cabang matematika yang menggantikan angka dengan huruf untuk membuktikan rumus dan menyelesaikan masalah persamaan. Rumus dasar seperti ax + b = c memungkinkan kita menemukan variabel x dengan isolasi aljabar.'
      },
      {
        id: 'm2',
        title: 'Geometri Ruang & Bangun Datar',
        duration: '20 menit',
        summary: 'Menghitung luas permukaan, volume kubus, prisma, dan tabung.',
        content: 'Geometri mempelajari hubungan antara titik, garis, sudut, dan ruang. Untuk tabung, rumus volume V = π × r² × t digunakan secara luas dalam dunia arsitektur dan teknik sipil.'
      },
      {
        id: 'm3',
        title: 'Kalkulus Diferensial & Integral',
        duration: '25 menit',
        summary: 'Memahami laju perubahan instan dan akumulasi luas di bawah kurva.',
        content: 'Turunan (diferensial) mengukur seberapa cepat suatu fungsi berubah saat inputnya berubah, sedangkan integral mengukur akumulasi total kuantitas.'
      }
    ]
  },
  {
    id: 'sains',
    title: 'Natural Sciences',
    icon: 'science',
    description: 'Uncover the mysteries of the natural world through detailed modules in biology, chemistry, and physics, supported by interactive experiments.',
    level: 'SMP - SMA',
    modulesCount: 15,
    modules: [
      {
        id: 's1',
        title: 'Fisika Termodinamika & Panas',
        duration: '18 menit',
        summary: 'Hukum Pertama dan Kedua Termodinamika dalam sistem energi.',
        content: 'Termodinamika menjelaskan bagaimana energi panas berpindah dan diubah menjadi kerja mekanis. Energi tidak dapat diciptakan atau dimusnahkan, hanya dapat diubah bentuknya.'
      },
      {
        id: 's2',
        title: 'Struktur Atom & Reaksi Kimia',
        duration: '22 menit',
        summary: 'Tabel periodik, ikatan kovalen, dan ikatan ionik.',
        content: 'Atom terdiri dari proton dan neutron di inti atom, yang dikelilingi oleh elektron. Reaksi kimia terjadi saat ikatan antar-atom terbentuk atau terputus.'
      }
    ]
  },
  {
    id: 'sejarah',
    title: 'History & Culture',
    icon: 'menu_book',
    description: 'Journey through time to understand human civilization. Engaging narratives and rich historical contexts bring past events to life.',
    level: 'Semua Tingkat',
    modulesCount: 10,
    modules: [
      {
        id: 'h1',
        title: 'Peradaban Kuno & Jalur Rempah',
        duration: '15 menit',
        summary: 'Sejarah maritim Nusantara dan dampaknya terhadap perdagangan global.',
        content: 'Nusantara merupakan pusat perdagangan rempah-rempah dunia sejak abad ke-1, menghubungkan pedagang dari India, Tiongkok, Arab, dan Eropa.'
      }
    ]
  },
  {
    id: 'bahasa',
    title: 'Languages',
    icon: 'language',
    description: 'Master new languages with immersive lessons focusing on grammar, vocabulary, and practical conversational skills for global communication.',
    level: 'Pemula - Mahir',
    modulesCount: 14,
    modules: [
      {
        id: 'l1',
        title: 'Tata Bahasa Interaktif & Percakapan',
        duration: '12 menit',
        summary: 'Struktur kalimat efektif dan penguasaan kosa kata praktis.',
        content: 'Penguasaan bahasa membutuhkan latihan terstruktur pada empat pilar: mendengarkan, berbicara, membaca, dan menulis.'
      }
    ]
  },
  {
    id: 'komputer',
    title: 'Computer Science',
    icon: 'computer',
    description: 'Learn programming, algorithms, and data structures. Build a solid foundation in computational thinking for the modern digital landscape.',
    level: 'Pemula - Lanjutan',
    modulesCount: 18,
    modules: [
      {
        id: 'c1',
        title: 'Pemikiran Komputasional & Logika Algoritma',
        duration: '20 menit',
        summary: 'Dekomposisi, pengenalan pola, abstraksi, dan desain algoritma.',
        content: 'Computational thinking membantu memecahkan masalah kompleks dengan langkah-langkah terstruktur yang dapat dieksekusi oleh sistem komputer.'
      }
    ]
  },
  {
    id: 'seni',
    title: 'Arts & Design',
    icon: 'palette',
    description: 'Cultivate creativity through visual arts, design principles, and art history. Express ideas visually with comprehensive tutorials and theory.',
    level: 'Umum',
    modulesCount: 8,
    modules: [
      {
        id: 'a1',
        title: 'Prinsip Desain Visual & Komposisi',
        duration: '15 menit',
        summary: 'Keseimbangan, kontras, ritme, dan hierarki visual.',
        content: 'Desain visual yang baik memandu mata pemirsa secara alami dan menyampaikan pesan secara jelas dan estetis.'
      }
    ]
  }
];

export const QUIZ_CATEGORIES: QuizCategory[] = [
  {
    id: 'bilangan',
    title: 'Bilangan',
    description: 'Latihan soal operasi hitung, pecahan, desimal, dan persentase. Kuasai dasar-dasar numerik untuk pemecahan masalah sehari-hari.',
    icon: 'calculate',
    colorClass: 'text-primary',
    badgeColorClass: 'border-primary/20 text-primary hover:bg-primary hover:text-on-primary',
    questions: [
      {
        id: 'q1',
        question: 'Berapakah hasil dari 3/4 + 2/5 dalam bentuk pecahan sederhana?',
        options: ['23/20', '5/9', '11/20', '15/20'],
        correctIndex: 0,
        explanation: 'Menyamakan penyebut menjadi 20: 3/4 = 15/20, 2/5 = 8/20. Maka 15/20 + 8/20 = 23/20 (atau 1 3/20).'
      },
      {
        id: 'q2',
        question: 'Sebuah barang mendapat diskon 20% dari harga Rp 150.000. Berapakah harga barang setelah diskon?',
        options: ['Rp 120.000', 'Rp 130.000', 'Rp 110.000', 'Rp 125.000'],
        correctIndex: 0,
        explanation: 'Nilai diskon = 20% × 150.000 = 30.000. Harga akhir = 150.000 - 30.000 = Rp 120.000.'
      },
      {
        id: 'q3',
        question: 'Jika 3x - 7 = 14, berapakah nilai dari x?',
        options: ['x = 7', 'x = 8', 'x = 6', 'x = 9'],
        correctIndex: 0,
        explanation: '3x = 14 + 7 = 21. x = 21 / 3 = 7.'
      }
    ]
  },
  {
    id: 'aljabar',
    title: 'Aljabar',
    description: 'Pecahkan persamaan, pertidaksamaan, dan fungsi. Pahami hubungan antar variabel melalui latihan soal yang terstruktur.',
    icon: 'function',
    colorClass: 'text-tertiary',
    badgeColorClass: 'border-tertiary/20 text-tertiary hover:bg-tertiary hover:text-on-tertiary',
    questions: [
      {
        id: 'q4',
        question: 'Faktorkan persamaan kuadrat x² + 5x + 6 = 0.',
        options: ['(x + 2)(x + 3) = 0', '(x - 2)(x - 3) = 0', '(x + 1)(x + 6) = 0', '(x - 1)(x + 6) = 0'],
        correctIndex: 0,
        explanation: 'Cari dua angka yang dijumlahkan bernilai 5 dan dikalikan bernilai 6, yaitu 2 dan 3. Bentuk faktornya adalah (x + 2)(x + 3) = 0.'
      },
      {
        id: 'q5',
        question: 'Tentukan nilai f(3) jika fungsi f(x) = 2x² - 4x + 1.',
        options: ['7', '13', '10', '5'],
        correctIndex: 0,
        explanation: 'f(3) = 2(3)² - 4(3) + 1 = 2(9) - 12 + 1 = 18 - 12 + 1 = 7.'
      }
    ]
  },
  {
    id: 'geometri',
    title: 'Geometri',
    description: 'Eksplorasi bentuk, ruang, ukuran, dan posisi. Latih visualisasi spasial Anda dengan soal bangun datar dan ruang.',
    icon: 'architecture',
    colorClass: 'text-primary',
    badgeColorClass: 'border-primary/20 text-primary hover:bg-primary hover:text-on-primary',
    questions: [
      {
        id: 'q6',
        question: 'Sebuah segitiga siku-siku memiliki alas 6 cm dan tinggi 8 cm. Berapakah panjang sisi miringnya (hipotenusa)?',
        options: ['10 cm', '12 cm', '14 cm', '9 cm'],
        correctIndex: 0,
        explanation: 'Menggunakan rumus Pythagoras: c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.'
      },
      {
        id: 'q7',
        question: 'Berapakah luas permukaan bola dengan jari-jari r = 7 cm? (Gunakan π ≈ 22/7)',
        options: ['616 cm²', '154 cm²', '308 cm²', '1232 cm²'],
        correctIndex: 0,
        explanation: 'Luas permukaan bola = 4 × π × r² = 4 × (22/7) × 7 × 7 = 4 × 22 × 7 = 616 cm².'
      }
    ]
  },
  {
    id: 'statistika',
    title: 'Statistika',
    description: 'Analisis data, probabilitas, dan penyajian grafik. Belajar mengambil kesimpulan dari kumpulan informasi numerik.',
    icon: 'bar_chart',
    colorClass: 'text-tertiary',
    badgeColorClass: 'border-tertiary/20 text-tertiary hover:bg-tertiary hover:text-on-tertiary',
    questions: [
      {
        id: 'q8',
        question: 'Berapakah rata-rata (mean) dari sekumpulan data: 4, 8, 6, 5, 7?',
        options: ['6', '5.5', '6.5', '7'],
        correctIndex: 0,
        explanation: 'Jumlah data = 4 + 8 + 6 + 5 + 7 = 30. Banyak data = 5. Mean = 30 / 5 = 6.'
      },
      {
        id: 'q9',
        question: 'Modus dari data: 3, 5, 7, 5, 8, 5, 9, 3 adalah...',
        options: ['5', '3', '7', '8'],
        correctIndex: 0,
        explanation: 'Modus adalah nilai yang paling sering muncul. Angka 5 muncul sebanyak 3 kali.'
      }
    ]
  }
];

export const AR_MODELS: ARModel[] = [
  {
    id: 'anatomi-jantung',
    title: 'Anatomi Sistem Organ Manusia',
    category: 'Biologi',
    badge: 'Biologi',
    cols: 'large',
    description: 'Putar, perbesar, dan amati aliran darah secara real-time. Pahami struktur kompleks tubuh manusia melalui interaksi langsung dengan model anatomis beresolusi tinggi.',
    details: 'Model 3D jantung dan sistem kardiovaskular interaktif. Pengguna dapat mengamati serambi kanan, serambi kiri, bilik kanan, bilik kiri, serta katup aorta dengan pencahayaan photorealistic.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFJwVUQTB_xtuSrpN3t9UEgg4_cAftp4hJzLWBPSkMAq1_0h0rCXQEjQ3_bnY7CPHRJQuyhbF-KM0NE7goEC2SQjT1tco8ukTMCuR6iC3d1juTXLJ0cIBlzkIz14wQRZAE3uJCxiL9eIbg2ooMO9rcjwKQjFf_T_w5Gvk_YuQ_u1-Ldj9ljzKBQJkEZS7joN4j-hJt3HcZd04Z2oeqaeukZrEgxEsDvNt2TpwZsfDqYXSOxHx1YtDrpA',
    annotations: [
      { label: 'Aorta', x: 50, y: 30, desc: 'Pembuluh darah utama yang membawa darah kaya oksigen dari jantung ke seluruh tubuh.' },
      { label: 'Bilik Kiri', x: 60, y: 60, desc: 'Rongga jantung dengan dinding tertebal yang memompa darah ke seluruh tubuh.' },
      { label: 'Katup Mitral', x: 40, y: 50, desc: 'Mengatur aliran darah satu arah dari atrium kiri ke ventrikel kiri.' }
    ]
  },
  {
    id: 'tata-surya',
    title: 'Eksplorasi Tata Surya',
    category: 'Astronomi',
    badge: 'Astronomi',
    cols: 'small',
    description: 'Hadirkan planet dan orbit di kamar Anda. Amati rotasi revolusi dan skala kosmik dengan akurasi ilmiah.',
    details: 'Simulasi tata surya berbasis skala astronomis aktual dengan animasi orbit planet real-time.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIqKnKpkMQjkdTq9ItcZsSvx4Ux_uuz8pi1DnxMspt9rbAvZYr37sQ1c0FM4RQV89O5ThCLaJfkQ2yjSxENq4H-s1ZUMEEch4u5WzDP5AUcSBfl-cQx3LUGYSE8C0GPKQvetR5USUgU8x-Q8ChijPS6c4Vv3BdBHfDZ5sWfCVhz2Oiz8Ol-sh89KbNQ715tPeBKv0_Y9oNWjLbyUhmtxdRxIVwrjEIH1mt1XSfSmpfD0e39_jj09usVg',
    annotations: [
      { label: 'Matahari', x: 20, y: 50, desc: 'Bintang pusat tata surya kita yang memancarkan panas dan energi gravitasi.' },
      { label: 'Orbit Bumi', x: 50, y: 50, desc: 'Jalur elips revolusi bumi mengelilingi matahari selama 365,25 hari.' }
    ]
  },
  {
    id: 'artefak-kuno',
    title: 'Artefak Peradaban Kuno',
    category: 'Sejarah',
    badge: 'Sejarah',
    cols: 'small',
    description: 'Bawa peninggalan sejarah ke ruang kelas Anda. Amati detail pahatan dan tekstur material dari segala sudut.',
    details: 'Model 3D fotogrametri topeng Firaun emas Mesir kuno dan prasasti kerajaan Nusantara.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgJI09qTYWxoAciTjNeeoBtBTd8RV-leCy7AGANcuE44Om3q-K93pyPkUq3vOMRQ6NrG7M-cIbk23zDf0hv4-Q6oCBNTgfdk0TP6ok5NxDPBUSz-5dHR2FN4TVikLeTedUrEXeLHMRqWx09eUyL-QliESWFuQxQ-gMjC1Q3Su8btNFdIflAPFjZJPOk3yFmVhOWCDrr9e_ZVjkFPJCZOwLjO38gWPt0UqhaJLEsC4DmL_LwFsL27Qjnw',
    annotations: [
      { label: 'Emas Murni 24K', x: 45, y: 35, desc: 'Lapisan emas murni dengan aksen batu Lapis Lazuli biru tua.' }
    ]
  },
  {
    id: 'molekul-atom',
    title: 'Struktur Molekul & Atomik',
    category: 'Kimia & Fisika',
    badge: 'Kimia & Fisika',
    cols: 'medium',
    description: 'Visualisasikan ikatan kimia tak kasat mata. Bentuk senyawa baru dan amati reaksi dalam simulasi molekuler tiga dimensi yang menawan.',
    details: 'Visualisasi ikatan kovalen, ikatan hidrogen, dan konfigurasi orbital elektron molekul protein & DNA.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpKSxCB41ISplBxfLprrl3DsH9mMF3FUixA5HyBfGYb8Uakdi5fZu8MCtNWm3iQm62Vt3uUW2672KYkhKc1yzfCaNh0aPxpWTb7ggHVaFTV3FQO8gn4qERVqxdSnKMRMtIOV0bpTxJ1A11ARcV5V_FXSktQ8bmfo0ek-6oQY8V7yo-brk-WYFX4ZiFI_cGPTIwlr3Y_x85kZtA0l4LGbwuogOGg1GLu8rnFv6yqWgQiOu9Q6pClQSetw',
    annotations: [
      { label: 'Ikatan Hidrogen', x: 55, y: 45, desc: 'Ikatan antar-molekul lemah namun krusial dalam menjaga heliks DNA.' }
    ]
  }
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'v-termodinamika',
    title: 'Memahami Hukum Termodinamika dalam Kehidupan Sehari-hari',
    category: 'Video Pilihan',
    instructor: 'Dr. Anita Handayani',
    duration: '15:24',
    views: '12.4k views',
    isFeatured: true,
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/...',
    // Ubah baris videoUrl di bawah ini:
    videoUrl: 'https://youtu.be/xoHt137BXJE?si=pbkjriWb9pYLa-2u',
    description: 'Termodinamika sering kali dianggap rumit, namun prinsip dasarnya...',
    transcript: [
       // ...
    ]
  },
  {
    id: 'v-kimia',
    title: 'Reaksi Kimia: Keajaiban di Tingkat Molekuler',
    category: 'Eksplorasi Sains',
    instructor: 'Kimia Dasar • Dr. Anita',
    duration: '10:45',
    views: '8.1k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAOp0SlN2sNj6WXSQ9ZP-uXHukZgkDiy__3ikmwXkVNTUZpTUtepwn0Efv4ts729l4ResJRqHbqZTxF92L1PnqvHwvlUYSaI9q7Df347aYuAzBw3BxJdcdLcJlVPqCqJIMX4ocrEPQSbhPcD-WWx20vMKGZHfqcUbuwLQB40fqJ0gtTDduY56xwzKOtuBMJwN0qt6xu1kBsQ9VyBCVgR6Lc5h6ergF94xHKCTIUzNZrAA4Wllr45wyjQ',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    description: 'Amati bagaimana reaksi eksotermik dan endotermik mengubah energi molekuler melalui visualisasi lab makro.'
  },
  {
    id: 'v-dna',
    title: 'Struktur DNA: Cetak Biru Kehidupan',
    category: 'Eksplorasi Sains',
    instructor: 'Biologi Menengah • Bpk. Budi',
    duration: '08:12',
    views: '15.3k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD20rMRhosVvJo_BLQpPI6RnoQr5esN7QXo0LdibPeoatsixGlbX_H96jQCsR9K_0HMHmqnXjiqb14o6aSbNq7Rtw4T5qaAt2Mj1kdQaLwxjdo4HMYH1I53rjlikbzEdXEZGQLey7usTzn1mHM-g-W7Q9N9_J0D7FrEWUrYaOqFvmJJ1ImO4qeDVLnvifIRwciBXkp8_IGRfibOttk-SyuVH-pygMB3G0pX2uAMqmTo1ScCZBZZ-IHRyg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    description: 'Menelusuri heliks ganda DNA, sintesis protein, dan pewarisan sifat keturunan.'
  },
  {
    id: 'v-tatasurya',
    title: 'Tata Surya: Mengenal Tetangga Bumi',
    category: 'Eksplorasi Sains',
    instructor: 'Astronomi • Prof. Surya',
    duration: '12:30',
    views: '20.9k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIqKnKpkMQjkdTq9ItcZsSvx4Ux_uuz8pi1DnxMspt9rbAvZYr37sQ1c0FM4RQV89O5ThCLaJfkQ2yjSxENq4H-s1ZUMEEch4u5WzDP5AUcSBfl-cQx3LUGYSE8C0GPKQvetR5USUgU8x-Q8ChijPS6c4Vv3BdBHfDZ5sWfCVhz2Oiz8Ol-sh89KbNQ715tPeBKv0_Y9oNWjLbyUhmtxdRxIVwrjEIH1mt1XSfSmpfD0e39_jj09usVg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    description: 'Perjalanan melintasi sabuk asteroid, planet kebumian, dan planet raksasa gas.'
  },
  {
    id: 'v-geometri',
    title: 'Geometri Ruang: Volume dan Luas Permukaan',
    category: 'Matematika Terapan',
    instructor: 'Matematika Dasar',
    duration: '05:22',
    views: '6.4k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTzFsK2sLbGoc6DxZQAIzovDo8NtDhaZNFaUK1VkKIYSpUbXzOcX1FcJhDRVX9_0hxHyIV7zU02BYGffHX8yDEVnizIqnH-kbRVeEvvdME6eVE3OLEl423YYSzcNfI7VfLiojmfwRUFaC5MRQMCu2aUozFO7oOevMxU9x7_PDm5Y7VUekwlAYn7d27UHshFpE4YfftvixZ4Qw7uEqDbOGkHI2hZiPeV6cHBJozQsxhvAaRRbxzlv37sw',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    description: 'Visualisasi 3D bangun ruang untuk membantu ingatan bentuk dan penerapan rumus.'
  },
  {
    id: 'v-aljabar',
    title: 'Aljabar Linear: Pengenalan Matriks',
    category: 'Matematika Terapan',
    instructor: 'Aljabar Lanjut',
    duration: '07:45',
    views: '9.8k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEmmqPNbiIMuCA81wXZk3MnbkF2OyGmiBwsufpFAQzR-FxhPG77aPb0Oukz5EkMkNelAffnQhMNZ9FbD_AV8BwzIbJa3uMvqhAWGf_AYpnoUqnUr0u2vNbSI5T9WCvUarURVgUuWgaTgCT1PEJLasrTlDOwYoUkURjsPvHjYWV7BUPX_kNuT_SDtL0SWuHVGy4A6vqxbQbvMo5LgkQ2_tKMq4uT5Tmowwe-83b6VHSQGibCGXA7hHqvA',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoylikes.mp4',
    description: 'Operasi pertambahan, perkalian matriks, dan pemanfaatan matriks dalam transformasi grafis.'
  },
  {
    id: 'v-statistik',
    title: 'Statistik Deskriptif: Membaca Data',
    category: 'Matematika Terapan',
    instructor: 'Statistika',
    duration: '06:10',
    views: '11.2k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqiqOmYFdYNsS02XyOazKaqt96p43lQYBuFsvtp_zbCBwP1heij5pjuuLbRfUZ6bGBmO-sbxjnh4_JZh__Qpo8jvLVZzWcwSnAy3rFxzeBDG6LC_-xLKGjmrxvbxIdcNaaP7TUu3RPQiwJ38SzbSir44qykmSAKk7qtNx6qNf7e01lPGUFx3UAG29BVMyi4hgroBsCMlqRo-AtYLl5VraIZb1s3keRtoma0L1hF36O7vAO-13PsumaHg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    description: 'Cara menyajikan histogram, diagram lingkaran, dan menghitung varians data.'
  },
  {
    id: 'v-kalkulus',
    title: 'Kalkulus: Konsep Dasar Limit',
    category: 'Matematika Terapan',
    instructor: 'Kalkulus I',
    duration: '09:05',
    views: '14.1k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBocTegrJNdcYNUmiAPYvDT4ZBb29rMro1Af2ojNW_9eif2gU7-wSwgYTmCP5iM8SjGEY3g2sox2Cqxc4ZmxT9dUdPyK1lEIzxTa6YPobUJUgRmWf-CfnCUqj6HhV4I6YCyPnOJNszDjcn-EhGrIpaf1-b9tws1LGay_MkJbeJ9UqkYrmmbHrkxp2AsN_tL5DJwk2FXL5IaFK-HaeIimQOhNiszBkYx6z85DSmr2LaGeeYBCLekCxPX3Q',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackBranding.mp4',
    description: 'Memahami fenomena kecenderungan nilai fungsi saat mendekati titik tertentu.'
  }
];
