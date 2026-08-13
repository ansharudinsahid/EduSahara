import React, { useState } from 'react';
import { SUBJECTS } from '../data';
import { Subject, SubjectModule } from '../types';

interface MateriSectionProps {
  initialSearch?: string;
}

export const MateriSection: React.FC<MateriSectionProps> = ({ initialSearch = '' }) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [search, setSearch] = useState<string>(initialSearch);

  const filteredSubjects = SUBJECTS.filter((s) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
  });

  return (
    <main className="flex-grow flex flex-col items-center w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
      {/* Header Section */}
      <header className="text-center max-w-3xl mb-12 space-y-4">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-[#3a302a] leading-tight">
          Explore Educational Subjects
        </h1>
        <p className="text-lg md:text-xl text-[#605850] font-body leading-relaxed">
          Discover a world of knowledge curated for curious minds. Dive into comprehensive learning materials across various disciplines, designed with warmth and clarity.
        </p>

        {/* Filter Input */}
        <div className="pt-4 flex justify-center">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Cari subjek materi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#f6f0e8] border border-[#d8d0c8] rounded-full py-2.5 pl-5 pr-12 text-sm focus:outline-none focus:border-[#c2652a] focus:ring-1 focus:ring-[#c2652a]"
            />
            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#605850]">
              search
            </span>
          </div>
        </div>
      </header>

      {/* Subject Grid */}
      <section className="w-full bento-grid">
        {filteredSubjects.map((subject) => (
          <article
            key={subject.id}
            className="bento-item flex flex-col h-full bg-white rounded-xl p-8 border border-[#d8d0c8]/60 shadow-soft hover:-translate-y-1 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#fbe8d8] flex items-center justify-center text-[#c2652a]">
                <span className="material-symbols-outlined text-2xl">{subject.icon}</span>
              </div>
              <div>
                <h3 className="text-2xl font-headline font-semibold text-[#3a302a]">
                  {subject.title}
                </h3>
                <span className="text-xs text-[#605850] font-body">{subject.level}</span>
              </div>
            </div>

            <p className="text-[#605850] font-body mb-8 flex-grow leading-relaxed">
              {subject.description}
            </p>

            <button
              onClick={() => {
                setSelectedSubject(subject);
                setActiveModuleIndex(0);
              }}
              className="inline-flex items-center gap-2 text-[#c2652a] font-body font-medium hover:text-[#8c3c3c] transition-colors w-fit group cursor-pointer"
            >
              Explore Subject
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </article>
        ))}
      </section>

      {/* Subject Module Explorer Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 z-50 bg-[#3a302a]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#faf5ee] w-full max-w-4xl rounded-2xl shadow-2xl border border-[#d8d0c8] overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-6 bg-[#f6f0e8] border-b border-[#d8d0c8] flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#fbe8d8] flex items-center justify-center text-[#c2652a]">
                  <span className="material-symbols-outlined">{selectedSubject.icon}</span>
                </div>
                <div>
                  <h2 className="font-headline text-2xl font-bold text-[#3a302a]">{selectedSubject.title}</h2>
                  <p className="text-xs text-[#605850] font-body">{selectedSubject.modules.length} Modul Pembelajaran Interaktif</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSubject(null)}
                className="p-2 rounded-full hover:bg-[#d8d0c8]/40 text-[#605850] hover:text-[#3a302a] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Modules Sidebar */}
              <div className="md:col-span-4 flex flex-col gap-3 border-r border-[#d8d0c8]/40 pr-4">
                <h4 className="font-body text-xs uppercase font-bold text-[#8c3c3c] tracking-wider mb-2">Daftar Modul</h4>
                {selectedSubject.modules.map((mod, idx) => (
                  <button
                    key={mod.id}
                    onClick={() => setActiveModuleIndex(idx)}
                    className={`text-left p-3.5 rounded-xl transition-all cursor-pointer ${
                      activeModuleIndex === idx
                        ? 'bg-[#c2652a] text-white font-semibold shadow-sm'
                        : 'bg-white text-[#3a302a] hover:bg-[#f6f0e8] border border-[#d8d0c8]/30'
                    }`}
                  >
                    <div className="text-xs opacity-80 mb-1">{mod.duration}</div>
                    <div className="font-headline text-lg leading-snug">{mod.title}</div>
                  </button>
                ))}
              </div>

              {/* Module Content View */}
              <div className="md:col-span-8 flex flex-col justify-between">
                {selectedSubject.modules[activeModuleIndex] ? (
                  <div>
                    <div className="inline-block bg-[#fbe8d8] text-[#c2652a] text-xs font-bold px-3 py-1 rounded-full mb-4">
                      {selectedSubject.modules[activeModuleIndex].duration}
                    </div>
                    <h3 className="font-headline text-3xl font-bold text-[#3a302a] mb-4">
                      {selectedSubject.modules[activeModuleIndex].title}
                    </h3>
                    <p className="font-body text-[#605850] text-sm italic mb-6 p-4 bg-white rounded-lg border-l-4 border-[#c2652a]">
                      "{selectedSubject.modules[activeModuleIndex].summary}"
                    </p>
                    <div className="font-body text-[#3a302a] leading-relaxed space-y-4">
                      <p>{selectedSubject.modules[activeModuleIndex].content}</p>
                      <p className="text-sm text-[#605850]">
                        Rangkuman materi ini disusun secara khusus untuk membantu penguasaan literasi berpikir kritis dan logika matematis.
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-[#605850]">Pilih modul untuk membaca materi.</p>
                )}

                <div className="pt-8 border-t border-[#d8d0c8]/40 flex justify-between items-center mt-6">
                  <button
                    disabled={activeModuleIndex === 0}
                    onClick={() => setActiveModuleIndex(prev => Math.max(0, prev - 1))}
                    className="px-4 py-2 border border-[#9a9088] rounded-lg text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    ← Modul Sebelumnya
                  </button>
                  <button
                    disabled={activeModuleIndex === selectedSubject.modules.length - 1}
                    onClick={() => setActiveModuleIndex(prev => Math.min(selectedSubject.modules.length - 1, prev + 1))}
                    className="px-4 py-2 bg-[#c2652a] text-white rounded-lg text-xs font-bold hover:bg-[#8a4518] disabled:opacity-40 cursor-pointer"
                  >
                    Modul Selanjutnya →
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
