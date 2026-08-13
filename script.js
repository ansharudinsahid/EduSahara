// EduSahara - Vanilla JavaScript Static Application Engine
// Standard JS file that runs directly without Node.js or Vite build steps

// Global State
let currentTab = 'beranda';
let isDarkMode = false;

let currentUser = {
  isLoggedIn: true,
  name: 'Ansharudin Sahid',
  email: 'ansharudinsahid@gmail.com',
  points: 120,
  completedQuizzes: ['bilangan']
};

// Data Store
const SUBJECTS = [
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

const QUIZ_CATEGORIES = [
  {
    id: 'bilangan',
    title: 'Bilangan',
    description: 'Latihan soal operasi hitung, pecahan, desimal, dan persentase. Kuasai dasar-dasar numerik untuk pemecahan masalah sehari-hari.',
    icon: 'calculate',
    colorClass: 'text-primary',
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

const AR_MODELS = [
  {
    id: 'anatomi-jantung',
    title: 'Anatomi Sistem Organ Manusia',
    category: 'Biologi',
    badge: 'Biologi',
    description: 'Putar, perbesar, dan amati aliran darah secara real-time. Pahami struktur kompleks tubuh manusia melalui interaksi langsung dengan model anatomis beresolusi tinggi.',
    details: 'Model 3D jantung dan sistem kardiovaskular interaktif. Pengguna dapat mengamati serambi kanan, serambi kiri, bilik kanan, bilik kiri, serta katup aorta dengan pencahayaan photorealistic.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFJwVUQTB_xtuSrpN3t9UEgg4_cAftp4hJzLWBPSkMAq1_0h0rCXQEjQ3_bnY7CPHRJQuyhbF-KM0NE7goEC2SQjT1tco8ukTMCuR6iC3d1juTXLJ0cIBlzkIz14wQRZAE3uJCxiL9eIbg2ooMO9rcjwKQjFf_T_w5Gvk_YuQ_u1-Ldj9ljzKBQJkEZS7joN4j-hJt3HcZd04Z2oeqaeukZrEgxEsDvNt2TpwZsfDqYXSOxHx1YtDrpA',
    annotations: [
      { label: 'Aorta', desc: 'Pembuluh darah utama yang membawa darah kaya oksigen dari jantung ke seluruh tubuh.' },
      { label: 'Bilik Kiri', desc: 'Rongga jantung dengan dinding tertebal yang memompa darah ke seluruh tubuh.' }
    ]
  },
  {
    id: 'tata-surya',
    title: 'Eksplorasi Tata Surya',
    category: 'Astronomi',
    badge: 'Astronomi',
    description: 'Hadirkan planet dan orbit di kamar Anda. Amati rotasi revolusi dan skala kosmik dengan akurasi ilmiah.',
    details: 'Simulasi tata surya berbasis skala astronomis aktual dengan animasi orbit planet real-time.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIqKnKpkMQjkdTq9ItcZsSvx4Ux_uuz8pi1DnxMspt9rbAvZYr37sQ1c0FM4RQV89O5ThCLaJfkQ2yjSxENq4H-s1ZUMEEch4u5WzDP5AUcSBfl-cQx3LUGYSE8C0GPKQvetR5USUgU8x-Q8ChijPS6c4Vv3BdBHfDZ5sWfCVhz2Oiz8Ol-sh89KbNQ715tPeBKv0_Y9oNWjLbyUhmtxdRxIVwrjEIH1mt1XSfSmpfD0e39_jj09usVg',
    annotations: [
      { label: 'Matahari', desc: 'Bintang pusat tata surya kita yang memancarkan panas dan energi gravitasi.' }
    ]
  },
  {
    id: 'artefak-kuno',
    title: 'Artefak Peradaban Kuno',
    category: 'Sejarah',
    badge: 'Sejarah',
    description: 'Bawa peninggalan sejarah ke ruang kelas Anda. Amati detail pahatan dan tekstur material dari segala sudut.',
    details: 'Model 3D fotogrametri topeng Firaun emas Mesir kuno dan prasasti kerajaan Nusantara.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgJI09qTYWxoAciTjNeeoBtBTd8RV-leCy7AGANcuE44Om3q-K93pyPkUq3vOMRQ6NrG7M-cIbk23zDf0hv4-Q6oCBNTgfdk0TP6ok5NxDPBUSz-5dHR2FN4TVikLeTedUrEXeLHMRqWx09eUyL-QliESWFuQxQ-gMjC1Q3Su8btNFdIflAPFjZJPOk3yFmVhOWCDrr9e_ZVjkFPJCZOwLjO38gWPt0UqhaJLEsC4DmL_LwFsL27Qjnw',
    annotations: [
      { label: 'Emas Murni 24K', desc: 'Lapisan emas murni dengan aksen batu Lapis Lazuli biru tua.' }
    ]
  },
  {
    id: 'molekul-atom',
    title: 'Struktur Molekul & Atomik',
    category: 'Kimia & Fisika',
    badge: 'Kimia & Fisika',
    description: 'Visualisasikan ikatan kimia tak kasat mata. Bentuk senyawa baru dan amati reaksi dalam simulasi molekuler tiga dimensi.',
    details: 'Visualisasi ikatan kovalen, ikatan hidrogen, dan konfigurasi orbital elektron molekul protein & DNA.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpKSxCB41ISplBxfLprrl3DsH9mMF3FUixA5HyBfGYb8Uakdi5fZu8MCtNWm3iQm62Vt3uUW2672KYkhKc1yzfCaNh0aPxpWTb7ggHVaFTV3FQO8gn4qERVqxdSnKMRMtIOV0bpTxJ1A11ARcV5V_FXSktQ8bmfo0ek-6oQY8V7yo-brk-WYFX4ZiFI_cGPTIwlr3Y_x85kZtA0l4LGbwuogOGg1GLu8rnFv6yqWgQiOu9Q6pClQSetw',
    annotations: [
      { label: 'Ikatan Hidrogen', desc: 'Ikatan antar-molekul lemah namun krusial dalam menjaga heliks DNA.' }
    ]
  }
];

const VIDEOS = [
  {
    id: 'v-termodinamika',
    title: 'Memahami Hukum Termodinamika dalam Kehidupan Sehari-hari',
    category: 'Video Pilihan',
    instructor: 'Dr. Anita Handayani',
    duration: '15:24',
    views: '12.4k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSr8G_Vb1dx_SqjRX1s_HvrzRGLA3n1tAATdeQAP3u-VAwt8W_e2PHAtRpxsqNSoibRDCDRXPVGugzR--lJYwUkdU1TtE1ufNfKwLduqop4MdmU7PKvUhtqZ84651W_z1ovWd-8N7pU6b9c5p2kk-OVZNb-0UnxCWyyEipmSRtNC-Jqek_ne28Ry5oG-k--bGRL51Ew2jAg9nhJxXo-xJgFei0DavekxteRhoVqYRkTX1UO9GWIu23ig',
    videoUrl: 'https://youtu.be/xoHt137BXJE?si=pbkjriWb9pYLa-2u',
    description: 'Termodinamika sering kali dianggap rumit, namun prinsip dasarnya dapat ditemukan dalam cara kerja kulkas, mesin kendaraan, hingga secangkir kopi panas yang mendingin di meja Anda.'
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
    id: 'v-geometri',
    title: 'Geometri Ruang: Volume dan Luas Permukaan',
    category: 'Matematika Terapan',
    instructor: 'Matematika Dasar',
    duration: '05:22',
    views: '6.4k views',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTzFsK2sLbGoc6DxZQAIzovDo8NtDhaZNFaUK1VkKIYSpUbXzOcX1FcJhDRVX9_0hxHyIV7zU02BYGffHX8yDEVnizIqnH-kbRVeEvvdME6eVE3OLEl423YYSzcNfI7VfLiojmfwRUFaC5MRQMCu2aUozFO7oOevMxU9x7_PDm5Y7VUekwlAYn7d27UHshFpE4YfftvixZ4Qw7uEqDbOGkHI2hZiPeV6cHBJozQsxhvAaRRbxzlv37sw',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    description: 'Visualisasi 3D bangun ruang untuk membantu ingatan bentuk dan penerapan rumus.'
  }
];

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
  updateUserUI();
  setupEventListeners();
  renderSubjectsGrid();
  renderQuizzesGrid();
  renderARGrid();
  renderVideosGrid();
});

// Tab Switcher
function showTab(tabName) {
  currentTab = tabName;
  const sections = ['beranda', 'materi', 'soal', 'ar', 'video', 'kontak'];

  sections.forEach((sec) => {
    const el = document.getElementById(`section-${sec}`);
    const navBtn = document.getElementById(`nav-btn-${sec}`);

    if (el) {
      if (sec === tabName) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }

    if (navBtn) {
      if (sec === tabName) {
        navBtn.className = 'text-[#c2652a] dark:text-[#e07a3c] border-b-2 border-[#c2652a] dark:border-[#e07a3c] font-bold pb-1 cursor-pointer';
      } else {
        navBtn.className = 'text-[#605850] dark:text-[#bdae9f] hover:text-[#c2652a] dark:hover:text-[#e07a3c] cursor-pointer';
      }
    }
  });

  // Close mobile drawer if open
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  if (mobileDrawer) mobileDrawer.classList.add('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Dark Mode Toggle
function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  const htmlEl = document.documentElement;
  const themeIcon = document.getElementById('theme-toggle-icon');

  if (isDarkMode) {
    htmlEl.classList.add('dark');
    if (themeIcon) themeIcon.textContent = 'light_mode';
  } else {
    htmlEl.classList.remove('dark');
    if (themeIcon) themeIcon.textContent = 'dark_mode';
  }
}

// User Profile UI Updater
function updateUserUI() {
  const userNameEl = document.getElementById('user-display-name');
  const userPointsEl = document.getElementById('user-display-points');
  const userAvatarEl = document.getElementById('user-display-avatar');

  if (currentUser.isLoggedIn) {
    if (userNameEl) userNameEl.textContent = currentUser.name;
    if (userPointsEl) userPointsEl.textContent = `${currentUser.points} Poin Belajar`;
    if (userAvatarEl) userAvatarEl.textContent = currentUser.name.charAt(0);
  } else {
    if (userNameEl) userNameEl.textContent = 'Tamu';
    if (userPointsEl) userPointsEl.textContent = 'Belum Masuk';
    if (userAvatarEl) userAvatarEl.textContent = '?';
  }
}

// Setup Event Listeners
function setupEventListeners() {
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu-drawer');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  const searchInput = document.getElementById('global-search-input');
  if (searchInput) {
    searchInput.addEventListener('focus', openSearchModal);
  }
}

// Dynamic Grid Rendering Functions
function renderSubjectsGrid() {
  const container = document.getElementById('subjects-grid-container');
  if (!container) return;

  container.innerHTML = SUBJECTS.map((sub) => `
    <article class="bg-white rounded-xl p-8 border border-[#d8d0c8]/60 shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div class="flex items-center gap-4 mb-6">
        <div class="w-12 h-12 rounded-full bg-[#fbe8d8] dark:bg-[#3d2e26] flex items-center justify-center text-[#c2652a] dark:text-[#e07a3c]">
          <span class="material-symbols-outlined text-2xl">${sub.icon}</span>
        </div>
        <div>
          <h3 class="text-2xl font-headline font-semibold text-[#3a302a]">${sub.title}</h3>
          <span class="text-xs text-[#605850] font-body">${sub.level}</span>
        </div>
      </div>
      <p class="text-[#605850] font-body mb-8 flex-grow leading-relaxed">${sub.description}</p>
      <button onclick="openSubjectModal('${sub.id}')" class="inline-flex items-center gap-2 text-[#c2652a] dark:text-[#e07a3c] font-body font-medium hover:underline cursor-pointer w-fit">
        Eksplorasi Subjek →
      </button>
    </article>
  `).join('');
}

function renderQuizzesGrid() {
  const container = document.getElementById('quizzes-grid-container');
  if (!container) return;

  container.innerHTML = QUIZ_CATEGORIES.map((q) => `
    <div class="bg-[#f6f0e8] rounded-2xl p-8 border border-[#d8d0c8]/40 flex flex-col h-full">
      <div class="w-14 h-14 rounded-xl bg-[#faf5ee] border border-[#d8d0c8]/50 flex items-center justify-center mb-6 text-[#c2652a]">
        <span class="material-symbols-outlined fill text-3xl">${q.icon}</span>
      </div>
      <h3 class="font-headline text-3xl font-medium text-[#3a302a] mb-4">${q.title}</h3>
      <p class="font-body text-[#605850] mb-8 leading-relaxed">${q.description}</p>
      <button onclick="startQuiz('${q.id}')" class="mt-auto px-6 py-3 bg-[#faf5ee] border border-[#c2652a]/20 text-[#c2652a] font-label font-medium rounded-lg hover:bg-[#c2652a] hover:text-white transition-all w-fit cursor-pointer">
        Mulai Kuis →
      </button>
    </div>
  `).join('');
}

function renderARGrid() {
  const container = document.getElementById('ar-grid-container');
  if (!container) return;

  container.innerHTML = AR_MODELS.map((ar) => `
    <div class="bg-[#f6f0e8] rounded-[2rem] overflow-hidden border border-[#d8d0c8]/50 flex flex-col">
      <img src="${ar.imageSrc}" class="w-full h-56 object-cover" alt="${ar.title}" />
      <div class="p-6 flex flex-col justify-between flex-grow">
        <div>
          <span class="bg-[#faf5ee] text-[#c2652a] px-3 py-1 rounded text-xs font-bold uppercase mb-3 inline-block">${ar.badge}</span>
          <h3 class="font-headline text-2xl font-bold text-[#3a302a] mb-2">${ar.title}</h3>
          <p class="text-[#605850] text-sm leading-relaxed mb-6">${ar.description}</p>
        </div>
        <button onclick="openARSimulator('${ar.id}')" class="px-6 py-3 bg-[#c2652a] text-white font-bold rounded-xl hover:bg-[#8a4518] cursor-pointer w-fit">
          Buka 3D AR →
        </button>
      </div>
    </div>
  `).join('');
}

function renderVideosGrid() {
  const container = document.getElementById('videos-grid-container');
  if (!container) return;

  container.innerHTML = VIDEOS.map((v) => `
    <div onclick="openVideoPlayer('${v.id}')" class="bg-[#f6f0e8] rounded-xl overflow-hidden border border-[#d8d0c8] cursor-pointer group flex flex-col">
      <div class="relative aspect-video bg-black">
        <img src="${v.imageSrc}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="${v.title}" />
        <div class="absolute inset-0 bg-black/30 flex items-center justify-center">
          <div class="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-[#c2652a] text-xl">▶</div>
        </div>
        <span class="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded">${v.duration}</span>
      </div>
      <div class="p-4 flex flex-col gap-1">
        <span class="text-xs font-bold text-[#c2652a] uppercase">${v.category}</span>
        <h3 class="font-headline text-lg font-bold text-[#3a302a] line-clamp-2">${v.title}</h3>
        <span class="text-xs text-[#605850]">${v.instructor} • ${v.views}</span>
      </div>
    </div>
  `).join('');
}

// Subject Reader Modal
let activeSubject = null;
let activeModuleIndex = 0;

function openSubjectModal(subjectId) {
  const sub = SUBJECTS.find((s) => s.id === subjectId);
  if (!sub) return;

  activeSubject = sub;
  activeModuleIndex = 0;

  document.getElementById('modal-subject-title').textContent = sub.title;
  renderSubjectModules();
  document.getElementById('subject-modal').classList.remove('hidden');
}

function closeSubjectModal() {
  document.getElementById('subject-modal').classList.add('hidden');
}

function renderSubjectModules() {
  if (!activeSubject) return;

  const sidebar = document.getElementById('modal-subject-sidebar');
  const content = document.getElementById('modal-subject-content');

  sidebar.innerHTML = activeSubject.modules.map((m, i) => `
    <button onclick="selectSubjectModule(${i})" class="w-full text-left p-3.5 rounded-xl transition-all cursor-pointer ${
      activeModuleIndex === i
        ? 'bg-[#c2652a] text-white font-semibold'
        : 'bg-white text-[#3a302a] hover:bg-[#f6f0e8] border border-[#d8d0c8]/30'
    }">
      <div class="text-xs opacity-80 mb-1">${m.duration}</div>
      <div class="font-headline text-lg leading-snug">${m.title}</div>
    </button>
  `).join('');

  const currentMod = activeSubject.modules[activeModuleIndex];
  if (currentMod) {
    content.innerHTML = `
      <div class="inline-block bg-[#fbe8d8] text-[#c2652a] text-xs font-bold px-3 py-1 rounded-full mb-4">
        ${currentMod.duration}
      </div>
      <h3 class="font-headline text-3xl font-bold text-[#3a302a] mb-4">${currentMod.title}</h3>
      <p class="font-body text-[#605850] text-sm italic mb-6 p-4 bg-white rounded-lg border-l-4 border-[#c2652a]">
        "${currentMod.summary}"
      </p>
      <div class="font-body text-[#3a302a] leading-relaxed space-y-4">
        <p>${currentMod.content}</p>
      </div>
    `;
  }
}

function selectSubjectModule(idx) {
  activeModuleIndex = idx;
  renderSubjectModules();
}

// Quiz Runner Modal
let currentQuizKey = null;
let quizQuestionIdx = 0;
let quizSelectedOpt = null;
let quizScore = 0;
let quizIsChecked = false;

function startQuiz(quizKey) {
  const quiz = QUIZ_CATEGORIES.find((q) => q.id === quizKey);
  if (!quiz) return;

  currentQuizKey = quizKey;
  quizQuestionIdx = 0;
  quizSelectedOpt = null;
  quizScore = 0;
  quizIsChecked = false;

  document.getElementById('quiz-category-title').textContent = quiz.title;
  renderQuizQuestion();
  document.getElementById('quiz-modal').classList.remove('hidden');
}

function closeQuizModal() {
  document.getElementById('quiz-modal').classList.add('hidden');
}

function renderQuizQuestion() {
  const quiz = QUIZ_CATEGORIES.find((q) => q.id === currentQuizKey);
  if (!quiz) return;

  const q = quiz.questions[quizQuestionIdx];
  const container = document.getElementById('quiz-question-container');

  if (!q) {
    container.innerHTML = `
      <div class="text-center py-8">
        <div class="w-16 h-16 rounded-full bg-[#fbe8d8] text-[#c2652a] flex items-center justify-center mx-auto mb-4">
          <span class="material-symbols-outlined text-4xl">emoji_events</span>
        </div>
        <h3 class="font-headline text-3xl font-bold text-[#3a302a] mb-2">Kuis Selesai!</h3>
        <p class="font-body text-[#605850] mb-6">Anda berhasil menjawab ${quizScore} dari ${quiz.questions.length} soal dengan benar.</p>
        <div class="bg-[#f6f0e8] p-4 rounded-xl max-w-xs mx-auto mb-6">
          <span class="text-xs text-[#605850] block">Poin Pembelajaran Diperoleh</span>
          <span class="font-headline text-3xl font-bold text-[#c2652a]">+${quizScore * 20 + 10} Poin</span>
        </div>
        <button onclick="closeQuizModal()" class="px-8 py-3 bg-[#c2652a] text-white font-bold rounded-lg hover:bg-[#8a4518] cursor-pointer">
          Selesai & Kembali
        </button>
      </div>
    `;
    currentUser.points += quizScore * 20 + 10;
    updateUserUI();
    return;
  }

  container.innerHTML = `
    <div class="mb-4 text-xs font-semibold text-[#605850]">
      Soal ${quizQuestionIdx + 1} dari ${quiz.questions.length}
    </div>
    <h3 class="font-headline text-2xl font-bold text-[#3a302a] mb-6">${q.question}</h3>
    <div class="space-y-3 mb-6">
      ${q.options.map((opt, i) => `
        <button onclick="selectQuizOption(${i})" class="w-full text-left p-4 rounded-xl border text-base font-body transition-all cursor-pointer ${
          quizSelectedOpt === i ? 'bg-[#fbe8d8] border-[#c2652a] text-[#c2652a] font-semibold' : 'bg-white border-[#d8d0c8] text-[#3a302a]'
        }">
          <span class="font-bold mr-2">${String.fromCharCode(65 + i)}.</span> ${opt}
        </button>
      `).join('')}
    </div>

    ${quizIsChecked ? `
      <div class="p-4 rounded-xl bg-[#f6f0e8] border border-[#d8d0c8] mb-6">
        <span class="font-bold text-xs uppercase text-[#c2652a] block mb-1">Pembahasan:</span>
        <p class="font-body text-sm text-[#3a302a]">${q.explanation}</p>
      </div>
    ` : ''}

    <div class="flex justify-end gap-3">
      ${!quizIsChecked ? `
        <button onclick="checkQuizAnswer()" ${quizSelectedOpt === null ? 'disabled' : ''} class="px-6 py-2.5 bg-[#c2652a] text-white font-bold text-sm rounded-lg hover:bg-[#8a4518] disabled:opacity-40 cursor-pointer">
          Periksa Jawaban
        </button>
      ` : `
        <button onclick="nextQuizQuestion()" class="px-6 py-2.5 bg-[#c2652a] text-white font-bold text-sm rounded-lg hover:bg-[#8a4518] cursor-pointer">
          Lanjut Soal Berikutnya →
        </button>
      `}
    </div>
  `;
}

function selectQuizOption(idx) {
  if (quizIsChecked) return;
  quizSelectedOpt = idx;
  renderQuizQuestion();
}

function checkQuizAnswer() {
  if (quizSelectedOpt === null) return;
  const quiz = QUIZ_CATEGORIES.find((q) => q.id === currentQuizKey);
  const q = quiz.questions[quizQuestionIdx];

  if (quizSelectedOpt === q.correctIndex) {
    quizScore += 1;
  }
  quizIsChecked = true;
  renderQuizQuestion();
}

function nextQuizQuestion() {
  quizQuestionIdx += 1;
  quizSelectedOpt = null;
  quizIsChecked = false;
  renderQuizQuestion();
}

// 3D AR Simulator Modal
let arRotation = 0;
let arScale = 1;
let arWireframe = false;
let arCamera = false;

function openARSimulator(arId) {
  const ar = AR_MODELS.find((m) => m.id === arId);
  if (!ar) return;

  arRotation = 0;
  arScale = 1;
  arWireframe = false;
  arCamera = false;

  document.getElementById('ar-modal-title').textContent = ar.title;
  document.getElementById('ar-modal-img').src = ar.imageSrc;
  document.getElementById('ar-modal-desc').textContent = ar.details;

  updateARTransform();
  document.getElementById('ar-modal').classList.remove('hidden');
}

function closeARSimulator() {
  document.getElementById('ar-modal').classList.add('hidden');
}

function rotateAR(deg) {
  arRotation += deg;
  updateARTransform();
}

function zoomAR(delta) {
  arScale = Math.max(0.6, Math.min(2.0, arScale + delta));
  updateARTransform();
}

function toggleWireframe() {
  arWireframe = !arWireframe;
  updateARTransform();
}

function toggleARCamera() {
  arCamera = !arCamera;
  const overlay = document.getElementById('ar-camera-overlay');
  if (overlay) {
    if (arCamera) overlay.classList.remove('hidden');
    else overlay.classList.add('hidden');
  }
}

function updateARTransform() {
  const img = document.getElementById('ar-modal-img');
  if (img) {
    img.style.transform = `rotate(${arRotation}deg) scale(${arScale})`;
    img.style.filter = arWireframe ? 'contrast(200%) grayscale(100%) invert(80%)' : 'none';
  }
}

// Video Player Modal
// Video Player Modal
function openVideoPlayer(videoId) {
  const vid = VIDEOS.find((v) => v.id === videoId);
  if (!vid) return;

  // Tambahkan pengecekan URL YouTube di sini
  if (vid.videoUrl.includes('youtube.com') || vid.videoUrl.includes('youtu.be')) {
    window.open(vid.videoUrl, '_blank');
    return; // Hentikan fungsi agar modal internal tidak terbuka
  }

  document.getElementById('video-modal-title').textContent = vid.title;
  document.getElementById('video-modal-instructor').textContent = `Instruktur: ${vid.instructor} • ${vid.views}`;
  document.getElementById('video-modal-desc').textContent = vid.description;

  const player = document.getElementById('video-element');
  if (player) {
    player.src = vid.videoUrl;
    player.play().catch(() => {});
  }
  document.getElementById('video-modal').classList.remove('hidden');
}

function closeVideoPlayer() {
  const player = document.getElementById('video-element');
  if (player) player.pause();
  document.getElementById('video-modal').classList.add('hidden');
}

// Search Modal
function openSearchModal() {
  document.getElementById('search-modal').classList.remove('hidden');
  const input = document.getElementById('modal-search-input');
  if (input) {
    input.focus();
    input.value = '';
    renderSearchResults('');
  }
}

function closeSearchModal() {
  document.getElementById('search-modal').classList.add('hidden');
}

function handleSearchInput(q) {
  renderSearchResults(q.trim().toLowerCase());
}

function renderSearchResults(query) {
  const container = document.getElementById('search-results-container');
  if (!container) return;

  if (!query) {
    container.innerHTML = `<p class="text-center py-6 text-[#605850] text-sm">Ketikkan kata kunci untuk mencari di seluruh platform EduSahara.</p>`;
    return;
  }

  const results = [];

  SUBJECTS.forEach((s) => {
    if (s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)) {
      results.push({ type: 'Materi', title: s.title, action: () => { showTab('materi'); closeSearchModal(); } });
    }
  });

  QUIZ_CATEGORIES.forEach((q) => {
    if (q.title.toLowerCase().includes(query)) {
      results.push({ type: 'Kuis', title: q.title, action: () => { showTab('soal'); closeSearchModal(); } });
    }
  });

  AR_MODELS.forEach((a) => {
    if (a.title.toLowerCase().includes(query)) {
      results.push({ type: 'Konten AR', title: a.title, action: () => { showTab('ar'); closeSearchModal(); } });
    }
  });

  if (results.length === 0) {
    container.innerHTML = `<p class="text-center py-6 text-[#605850] text-sm">Tidak ada hasil ditemukan.</p>`;
    return;
  }

  container.innerHTML = results.map((r, i) => `
    <div onclick="executeSearchResult(${i})" class="p-3 bg-white rounded-lg border border-[#d8d0c8]/50 hover:border-[#c2652a] cursor-pointer transition-colors mb-2">
      <span class="text-[10px] font-bold uppercase text-[#c2652a] block">${r.type}</span>
      <div class="font-headline font-bold text-[#3a302a]">${r.title}</div>
    </div>
  `).join('');

  window._currentResults = results;
}

function executeSearchResult(idx) {
  if (window._currentResults && window._currentResults[idx]) {
    window._currentResults[idx].action();
  }
}

// Auth Modal
function openAuthModal() {
  document.getElementById('auth-modal').classList.remove('hidden');
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.add('hidden');
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const nameVal = document.getElementById('auth-name-input').value;
  const emailVal = document.getElementById('auth-email-input').value;

  currentUser.isLoggedIn = true;
  currentUser.name = nameVal || 'Siswa Sahabat';
  currentUser.email = emailVal || 'siswa@edusahara.id';

  updateUserUI();
  closeAuthModal();
}

function handleLogout() {
  currentUser.isLoggedIn = false;
  updateUserUI();
  closeAuthModal();
}

// Contact Form Handler
function handleContactSubmit(e) {
  e.preventDefault();
  const successEl = document.getElementById('contact-success-msg');
  if (successEl) {
    successEl.classList.remove('hidden');
    setTimeout(() => {
      successEl.classList.add('hidden');
    }, 4000);
  }
  e.target.reset();
}
