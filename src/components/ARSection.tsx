import React, { useState } from 'react';
import { AR_MODELS } from '../data';
import { ARModel } from '../types';

export const ARSection: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<ARModel | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [arCameraMode, setArCameraMode] = useState<boolean>(false);
  const [activeAnnotation, setActiveAnnotation] = useState<string | null>(null);

  const openARViewer = (model: ARModel) => {
    setSelectedModel(model);
    setRotation(0);
    setScale(1);
    setIsWireframe(false);
    setArCameraMode(false);
    setActiveAnnotation(null);
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#e08850]/20 blur-[100px] rounded-full pointer-events-none -z-10"></div>
        
        <span className="text-[#8c3c3c] font-label font-bold tracking-[0.15em] uppercase text-xs mb-6">
          Pengalaman Belajar Generasi Baru
        </span>
        
        <h1 className="font-headline text-5xl md:text-7xl text-[#3a302a] mb-8 leading-[1.1] max-w-4xl tracking-tight">
          Hadirkan Dimensi Baru dalam <span className="text-[#c2652a] italic">Pembelajaran</span>
        </h1>
        
        <p className="font-body text-lg md:text-xl text-[#605850] max-w-2xl mb-12 leading-relaxed">
          Eksplorasi konsep kompleks melalui model 3D interaktif yang hidup. Berinteraksi langsung dengan materi dari ruang belajar Anda dengan teknologi Augmented Reality kami.
        </p>
      </section>

      {/* AR Content Grid (Bento Layout) */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 auto-rows-[minmax(180px,auto)]">
          
          {/* Card 1: Anatomi Organ Manusia (Biologi) */}
          <div className="col-span-1 md:col-span-12 lg:col-span-8 bg-[#f6f0e8] rounded-[2rem] overflow-hidden flex flex-col border border-[#d8d0c8]/50 shadow-soft group">
            <div className="h-64 md:h-[22rem] w-full bg-[#ece6dc] overflow-hidden relative">
              <img
                src={AR_MODELS[0].imageSrc}
                alt="Anatomi Sistem Organ"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3a302a]/80 via-[#3a302a]/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <span className="inline-block bg-[#faf5ee]/90 backdrop-blur-md text-[#c2652a] px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider font-label mb-3">
                    Biologi
                  </span>
                  <h2 className="font-headline text-3xl md:text-4xl text-[#faf5ee] mb-2">
                    {AR_MODELS[0].title}
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-8 flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center bg-[#f6f0e8]">
              <p className="font-body text-[#605850] leading-relaxed max-w-xl text-base">
                {AR_MODELS[0].description}
              </p>
              <button
                onClick={() => openARViewer(AR_MODELS[0])}
                className="flex-shrink-0 flex items-center space-x-2 bg-[#c2652a] text-white px-6 py-3.5 rounded-xl font-label font-bold hover:bg-[#8a4518] transition-colors duration-300 shadow-md cursor-pointer"
              >
                <span className="material-symbols-outlined">view_in_ar</span>
                <span>Coba Sekarang</span>
              </button>
            </div>
          </div>

          {/* Card 2: Eksplorasi Tata Surya (Astronomi) */}
          <div className="col-span-1 md:col-span-6 lg:col-span-4 bg-[#f6f0e8] rounded-[2rem] overflow-hidden flex flex-col border border-[#d8d0c8]/50 shadow-soft group p-8 hover:bg-[#f2ece4] transition-colors duration-500">
            <div className="flex items-center justify-between mb-8">
              <span className="inline-block bg-[#c2652a]/10 text-[#c2652a] px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider font-label">
                Astronomi
              </span>
              <div className="w-12 h-12 rounded-full bg-[#ece6dc] flex items-center justify-center text-[#c2652a] group-hover:bg-[#c2652a] group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined">public</span>
              </div>
            </div>

            <h3 className="font-headline text-3xl text-[#3a302a] mb-4 group-hover:text-[#c2652a] transition-colors duration-300">
              {AR_MODELS[1].title}
            </h3>

            <p className="font-body text-[#605850] leading-relaxed text-base mb-8 flex-grow">
              {AR_MODELS[1].description}
            </p>

            <button
              onClick={() => openARViewer(AR_MODELS[1])}
              className="self-start text-[#c2652a] font-label font-bold flex items-center group-hover:underline decoration-2 underline-offset-4 decoration-[#c2652a] transition-all cursor-pointer"
            >
              Lihat Model <span className="material-symbols-outlined text-sm ml-1">arrow_outward</span>
            </button>
          </div>

          {/* Card 3: Artefak Peradaban Kuno (Sejarah) */}
          <div className="col-span-1 md:col-span-6 lg:col-span-4 bg-[#f6f0e8] rounded-[2rem] overflow-hidden flex flex-col border border-[#d8d0c8]/50 shadow-soft group">
            <div className="h-48 w-full bg-[#ece6dc] overflow-hidden relative">
              <img
                src={AR_MODELS[2].imageSrc}
                alt="Artefak Peradaban Kuno"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute top-4 left-4">
                <span className="inline-block bg-[#faf5ee]/90 backdrop-blur-md text-[#c2652a] px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider font-label">
                  Sejarah
                </span>
              </div>
            </div>

            <div className="p-8 flex flex-col flex-grow bg-[#f6f0e8]">
              <h3 className="font-headline text-2xl text-[#3a302a] mb-3 group-hover:text-[#c2652a] transition-colors duration-300">
                {AR_MODELS[2].title}
              </h3>
              <p className="font-body text-[#605850] leading-relaxed text-sm mb-6 flex-grow">
                {AR_MODELS[2].description}
              </p>
              <button
                onClick={() => openARViewer(AR_MODELS[2])}
                className="self-start flex items-center space-x-2 text-[#c2652a] border border-[#d8d0c8] hover:border-[#c2652a] px-5 py-2.5 rounded-lg font-label font-bold transition-colors duration-300 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">play_circle</span>
                <span>Coba Sekarang</span>
              </button>
            </div>
          </div>

          {/* Card 4: Struktur Molekul & Atomik (Kimia & Fisika) */}
          <div className="col-span-1 md:col-span-12 lg:col-span-8 bg-[#f6f0e8] rounded-[2rem] overflow-hidden flex flex-col md:flex-row border border-[#d8d0c8]/50 shadow-soft group">
            <div className="w-full md:w-5/12 p-8 md:p-10 flex flex-col justify-center bg-[#f6f0e8] z-10 relative">
              <span className="inline-block self-start bg-[#c2652a]/10 text-[#c2652a] px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider font-label mb-4">
                Kimia & Fisika
              </span>
              <h3 className="font-headline text-3xl text-[#3a302a] mb-4">
                {AR_MODELS[3].title}
              </h3>
              <p className="font-body text-[#605850] leading-relaxed text-base mb-8">
                {AR_MODELS[3].description}
              </p>
              <button
                onClick={() => openARViewer(AR_MODELS[3])}
                className="self-start text-[#c2652a] font-label font-bold flex items-center hover:text-[#8c3c3c] transition-colors cursor-pointer"
              >
                Coba Simulasi <span className="material-symbols-outlined text-sm ml-2">arrow_forward</span>
              </button>
            </div>

            <div className="w-full md:w-7/12 h-64 md:h-auto bg-[#ece6dc] overflow-hidden relative">
              <img
                src={AR_MODELS[3].imageSrc}
                alt="Struktur Molekul"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden bg-[#f2ece4] border-t border-[#d8d0c8]/50">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-headline text-4xl md:text-5xl text-[#3a302a] mb-6">
            Siap Merubah Cara Anda Belajar?
          </h2>
          <p className="font-body text-lg text-[#605850] mb-10 max-w-2xl mx-auto">
            Akses ratusan model AR interaktif dari berbagai mata pelajaran. Jadikan proses belajar menjadi pengalaman visual yang tak terlupakan.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => openARViewer(AR_MODELS[0])}
              className="w-full sm:w-auto bg-[#c2652a] text-white px-8 py-4 rounded-xl font-label font-bold text-base hover:bg-[#8a4518] transition-colors shadow-lg cursor-pointer"
            >
              Mulai Eksplorasi Gratis
            </button>
          </div>
        </div>
      </section>

      {/* Interactive 3D AR Simulator Modal */}
      {selectedModel && (
        <div className="fixed inset-0 z-50 bg-[#3a302a]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#faf5ee] w-full max-w-5xl rounded-2xl shadow-2xl border border-[#d8d0c8] overflow-hidden flex flex-col max-h-[95vh]">
            {/* Header */}
            <div className="bg-[#f6f0e8] p-5 border-b border-[#d8d0c8] flex justify-between items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#c2652a]">
                  Simulasi 3D / AR - {selectedModel.category}
                </span>
                <h3 className="font-headline text-2xl font-bold text-[#3a302a]">
                  {selectedModel.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedModel(null)}
                className="p-2 rounded-full hover:bg-[#d8d0c8]/50 text-[#605850]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* 3D Canvas Body */}
            <div className="p-6 flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive Viewport */}
              <div className="lg:col-span-8 bg-zinc-900 rounded-xl relative min-h-[360px] flex items-center justify-center overflow-hidden border border-[#d8d0c8]">
                {/* Simulated AR Camera Stream overlay */}
                {arCameraMode && (
                  <div className="absolute inset-0 bg-gradient-to-b from-amber-900/30 via-stone-800/20 to-black/60 pointer-events-none flex items-center justify-center">
                    <div className="border-2 border-dashed border-[#c2652a]/60 w-3/4 h-3/4 rounded-2xl animate-pulse flex items-start p-4">
                      <span className="bg-[#c2652a] text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                        AR Space Tracked
                      </span>
                    </div>
                  </div>
                )}

                {/* Simulated 3D Model Image with CSS Transformation */}
                <div
                  className="transition-all duration-200 cursor-grab active:cursor-grabbing relative flex items-center justify-center"
                  style={{
                    transform: `rotate(${rotation}deg) scale(${scale})`,
                    filter: isWireframe ? 'contrast(200%) grayscale(100%) invert(80%)' : 'none'
                  }}
                >
                  <img
                    src={selectedModel.imageSrc}
                    alt={selectedModel.title}
                    className="max-h-[300px] object-contain rounded-lg drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]"
                  />

                  {/* Hotspot Annotations */}
                  {selectedModel.annotations.map((ann, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveAnnotation(ann.label)}
                      style={{ left: `${ann.x}%`, top: `${ann.y}%` }}
                      className="absolute w-7 h-7 rounded-full bg-[#c2652a] text-white border-2 border-white flex items-center justify-center text-xs font-bold animate-bounce shadow-lg cursor-pointer"
                      title={ann.label}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                {/* Viewport Floating Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 justify-between items-center bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white text-xs">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setRotation((r) => r - 45)}
                      className="px-3 py-1.5 bg-white/10 rounded hover:bg-white/20 flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">rotate_left</span>
                      Putar Kiri
                    </button>
                    <button
                      onClick={() => setRotation((r) => r + 45)}
                      className="px-3 py-1.5 bg-white/10 rounded hover:bg-white/20 flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">rotate_right</span>
                      Putar Kanan
                    </button>
                    <button
                      onClick={() => setScale((s) => Math.min(2, s + 0.2))}
                      className="px-3 py-1.5 bg-white/10 rounded hover:bg-white/20"
                    >
                      + Zoom
                    </button>
                    <button
                      onClick={() => setScale((s) => Math.max(0.6, s - 0.2))}
                      className="px-3 py-1.5 bg-white/10 rounded hover:bg-white/20"
                    >
                      - Zoom
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsWireframe(!isWireframe)}
                      className={`px-3 py-1.5 rounded transition-colors ${
                        isWireframe ? 'bg-[#c2652a] text-white' : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      Modus Wireframe
                    </button>
                    <button
                      onClick={() => setArCameraMode(!arCameraMode)}
                      className={`px-3 py-1.5 rounded transition-colors ${
                        arCameraMode ? 'bg-[#c2652a] text-white' : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      {arCameraMode ? 'Matikan AR' : 'Simulasi Kamera AR'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Info & Annotations */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="font-headline text-xl font-bold text-[#3a302a] mb-2">
                    Deskripsi Lengkap
                  </h4>
                  <p className="font-body text-sm text-[#605850] mb-4 leading-relaxed">
                    {selectedModel.details}
                  </p>

                  <h5 className="font-body text-xs font-bold text-[#8c3c3c] uppercase tracking-wider mb-2">
                    Anotasi Titik Fokus (Klik Angka):
                  </h5>

                  <div className="space-y-2">
                    {selectedModel.annotations.map((ann, idx) => (
                      <div
                        key={idx}
                        onClick={() => setActiveAnnotation(ann.label)}
                        className={`p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                          activeAnnotation === ann.label
                            ? 'bg-[#fbe8d8] border-[#c2652a] font-semibold text-[#c2652a]'
                            : 'bg-white border-[#d8d0c8]/60 text-[#3a302a] hover:bg-[#f6f0e8]'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-[#c2652a] text-white text-[10px] flex items-center justify-center">
                            {idx + 1}
                          </span>
                          {ann.label}
                        </div>
                        <p className="mt-1 text-[#605850]">{ann.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#d8d0c8]/40">
                  <button
                    onClick={() => setSelectedModel(null)}
                    className="w-full py-2.5 bg-[#c2652a] text-white font-bold text-sm rounded-lg hover:bg-[#8a4518]"
                  >
                    Tutup Simulasi
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
