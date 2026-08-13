import React from 'react';
import { TabType } from '../types';

interface BerandaSectionProps {
  setActiveTab: (tab: TabType) => void;
}

export const BerandaSection: React.FC<BerandaSectionProps> = ({ setActiveTab }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden pattern-dots">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ece6dc] border border-[#d8d0c8]/50 text-sm font-label text-[#605850] mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#c2652a] animate-pulse"></span>
            Tersedia untuk tahun ajaran baru
          </div>

          <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight mb-6 text-[#3a302a]">
            Lingkungan Belajar Literasi <span className="text-[#c2652a]">Matematika</span> & Digital
          </h1>

          <p className="font-body text-lg md:text-xl text-[#605850] mb-10 max-w-2xl mx-auto leading-relaxed">
            Menyajikan pengalaman belajar digital yang luar biasa melalui desain yang memikirkan kebutuhan siswa dan pengembangan konten interaktif. Mari wujudkan visi belajar Anda dengan presisi dan kreativitas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setActiveTab('materi');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#c2652a] text-white font-label font-medium hover:bg-[#8a4518] transition-all shadow-sm cursor-pointer"
            >
              Mulai Belajar
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('layanan-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-[#9a9088] text-[#3a302a] font-label font-medium hover:bg-[#f6f0e8] transition-colors cursor-pointer"
            >
              Jelajahi Fitur
            </button>
          </div>

          {/* Quick Look Features */}
          <div className="mt-20 pt-10 border-t border-[#d8d0c8]/40 flex justify-center flex-wrap gap-8 md:gap-16 opacity-80">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#c2652a]">menu_book</span>
              <span className="font-label text-sm font-semibold text-[#3a302a]">Ribuan Materi</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#c2652a]">view_in_ar</span>
              <span className="font-label text-sm font-semibold text-[#3a302a]">Teknologi AR</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#c2652a]">school</span>
              <span className="font-label text-sm font-semibold text-[#3a302a]">Sesuai Kurikulum</span>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan Pembelajaran Terpadu */}
      <section id="layanan-section" className="py-24 bg-[#f6f0e8] border-y border-[#d8d0c8]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#8c3c3c] font-label text-xs uppercase tracking-widest font-bold mb-3 block">
              Apa yang Kami Tawarkan
            </span>
            <h2 className="font-headline text-4xl font-bold mb-4 text-[#3a302a]">
              Layanan Pembelajaran Terpadu
            </h2>
            <p className="font-body text-[#605850]">
              Kami mengkhususkan diri dalam menciptakan pengalaman belajar digital yang menggabungkan desain indah dengan fungsionalitas yang kuat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 - Materi */}
            <div className="bg-white rounded-xl p-8 shadow-soft border border-[#d8d0c8]/40 hover:border-[#c2652a]/40 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#fbe8d8] text-[#c2652a] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined fill text-2xl">menu_book</span>
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3 text-[#3a302a]">Materi</h3>
                <p className="font-body text-sm text-[#605850] mb-6 leading-relaxed">
                  Materi pembelajaran komprehensif yang dirancang untuk menangkap esensi kurikulum dan mengedukasi secara efektif.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('materi');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center text-sm font-bold text-[#c2652a] hover:text-[#8a4518] transition-colors group-hover:underline underline-offset-4 cursor-pointer w-fit"
              >
                Selengkapnya <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </button>
            </div>

            {/* Card 2 - Soal-soal */}
            <div className="bg-white rounded-xl p-8 shadow-soft border border-[#d8d0c8]/40 hover:border-[#c2652a]/40 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#eae2da] text-[#605850] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined fill text-2xl">quiz</span>
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3 text-[#3a302a]">Soal-soal</h3>
                <p className="font-body text-sm text-[#605850] mb-6 leading-relaxed">
                  Latihan soal interaktif yang memastikan pemahaman konsep dan evaluasi kemajuan belajar yang cepat.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('soal');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center text-sm font-bold text-[#c2652a] hover:text-[#8a4518] transition-colors group-hover:underline underline-offset-4 cursor-pointer w-fit"
              >
                Selengkapnya <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </button>
            </div>

            {/* Card 3 - Konten AR */}
            <div className="bg-white rounded-xl p-8 shadow-soft border border-[#d8d0c8]/40 hover:border-[#c2652a]/40 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#fce0e0] text-[#8c3c3c] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined fill text-2xl">view_in_ar</span>
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3 text-[#3a302a]">Konten AR</h3>
                <p className="font-body text-sm text-[#605850] mb-6 leading-relaxed">
                  Pengalaman belajar imersif dengan Augmented Reality untuk visualisasi konsep abstrak yang lebih nyata.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('ar');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center text-sm font-bold text-[#c2652a] hover:text-[#8a4518] transition-colors group-hover:underline underline-offset-4 cursor-pointer w-fit"
              >
                Selengkapnya <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </button>
            </div>

            {/* Card 4 - Video */}
            <div className="bg-white rounded-xl p-8 shadow-soft border border-[#d8d0c8]/40 hover:border-[#c2652a]/40 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#ece6dc] text-[#605850] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined fill text-2xl">play_circle</span>
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3 text-[#3a302a]">Video</h3>
                <p className="font-body text-sm text-[#605850] mb-6 leading-relaxed">
                  Video pembelajaran berkualitas tinggi yang menjelaskan materi kompleks dengan cara yang sederhana dan menarik.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('video');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center text-sm font-bold text-[#c2652a] hover:text-[#8a4518] transition-colors group-hover:underline underline-offset-4 cursor-pointer w-fit"
              >
                Selengkapnya <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bagaimana Kami Bekerja */}
      <section className="py-24 pattern-dots">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-[#3a302a]">
              Bagaimana Kami Bekerja
            </h2>
            <p className="font-body text-[#605850]">
              Proses teruji yang memastikan konten disampaikan tepat waktu dan melampaui ekspektasi.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between relative">
            <div className="hidden md:block absolute top-6 left-12 right-12 h-[1px] bg-[#d8d0c8] z-0"></div>

            {/* Step 1 */}
            <div className="flex-1 text-center relative z-10 px-4 mb-8 md:mb-0">
              <div className="w-12 h-12 rounded-full bg-[#faf5ee] border border-[#9a9088] flex items-center justify-center mx-auto mb-4 text-[#c2652a] font-bold shadow-soft">
                1
              </div>
              <h4 className="font-headline font-bold text-lg mb-2 text-[#3a302a]">Eksplorasi</h4>
              <p className="text-xs font-body text-[#605850]">
                Memahami gaya belajar, target, dan kebutuhan materi.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex-1 text-center relative z-10 px-4 mb-8 md:mb-0">
              <div className="w-12 h-12 rounded-full bg-[#faf5ee] border border-[#9a9088] flex items-center justify-center mx-auto mb-4 text-[#c2652a] font-bold shadow-soft">
                2
              </div>
              <h4 className="font-headline font-bold text-lg mb-2 text-[#3a302a]">Perencanaan</h4>
              <p className="text-xs font-body text-[#605850]">
                Membuat struktur kurikulum dan timeline proyek yang jelas.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex-1 text-center relative z-10 px-4 mb-8 md:mb-0">
              <div className="w-12 h-12 rounded-full bg-[#c2652a] text-white flex items-center justify-center mx-auto mb-4 font-bold shadow-soft ring-4 ring-[#e08850]/30">
                3
              </div>
              <h4 className="font-headline font-bold text-lg mb-2 text-[#3a302a]">Pengembangan</h4>
              <p className="text-xs font-body text-[#605850]">
                Membangun konten interaktif dengan pembaruan berkala.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex-1 text-center relative z-10 px-4">
              <div className="w-12 h-12 rounded-full bg-[#faf5ee] border border-[#9a9088] flex items-center justify-center mx-auto mb-4 text-[#c2652a] font-bold shadow-soft">
                4
              </div>
              <h4 className="font-headline font-bold text-lg mb-2 text-[#3a302a]">Peluncuran</h4>
              <p className="text-xs font-body text-[#605850]">
                Pengujian komprehensif dan penyajian materi siap pakai.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
