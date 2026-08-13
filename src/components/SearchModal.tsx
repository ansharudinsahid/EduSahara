import React from 'react';
import { AR_MODELS, QUIZ_CATEGORIES, SUBJECTS, VIDEOS } from '../data';
import { TabType } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  setActiveTab: (tab: TabType) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  searchQuery,
  setSearchQuery,
  setActiveTab
}) => {
  if (!isOpen) return null;

  const query = searchQuery.toLowerCase().trim();

  const matchedSubjects = SUBJECTS.filter(
    (s) => s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
  );

  const matchedQuizzes = QUIZ_CATEGORIES.filter(
    (q) => q.title.toLowerCase().includes(query) || q.description.toLowerCase().includes(query)
  );

  const matchedAR = AR_MODELS.filter(
    (a) => a.title.toLowerCase().includes(query) || a.description.toLowerCase().includes(query)
  );

  const matchedVideos = VIDEOS.filter(
    (v) => v.title.toLowerCase().includes(query) || v.description.toLowerCase().includes(query)
  );

  const hasResults =
    matchedSubjects.length > 0 ||
    matchedQuizzes.length > 0 ||
    matchedAR.length > 0 ||
    matchedVideos.length > 0;

  return (
    <div className="fixed inset-0 z-50 bg-[#3a302a]/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
      <div className="bg-[#faf5ee] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#d8d0c8] overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Field */}
        <div className="p-4 bg-[#f6f0e8] border-b border-[#d8d0c8] flex items-center gap-3">
          <span className="material-symbols-outlined text-[#c2652a]">search</span>
          <input
            type="text"
            placeholder="Cari materi, kuis, model AR, atau video..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent border-none text-base font-body focus:outline-none text-[#3a302a]"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-[#d8d0c8]/40 text-[#605850]"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>

        {/* Search Results */}
        <div className="p-6 overflow-y-auto space-y-6">
          {!query ? (
            <div className="text-center py-8 text-[#605850]">
              <span className="material-symbols-outlined text-4xl mb-2 text-[#c2652a]">
                manage_search
              </span>
              <p className="font-body text-sm">
                Ketikkan kata kunci untuk mencari di seluruh platform EduSahara.
              </p>
            </div>
          ) : !hasResults ? (
            <div className="text-center py-8 text-[#605850]">
              <p className="font-body text-sm">
                Tidak ada hasil ditemukan untuk "{searchQuery}".
              </p>
            </div>
          ) : (
            <>
              {/* Subjects */}
              {matchedSubjects.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#8c3c3c] tracking-wider mb-2">
                    Materi Subjek ({matchedSubjects.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedSubjects.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setActiveTab('materi');
                          onClose();
                        }}
                        className="p-3 bg-white rounded-lg border border-[#d8d0c8]/50 hover:border-[#c2652a] cursor-pointer transition-colors"
                      >
                        <div className="font-headline font-bold text-[#3a302a]">{item.title}</div>
                        <div className="text-xs text-[#605850] line-clamp-1">{item.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quizzes */}
              {matchedQuizzes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#8c3c3c] tracking-wider mb-2">
                    Kuis Soal-soal ({matchedQuizzes.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedQuizzes.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setActiveTab('soal');
                          onClose();
                        }}
                        className="p-3 bg-white rounded-lg border border-[#d8d0c8]/50 hover:border-[#c2652a] cursor-pointer transition-colors"
                      >
                        <div className="font-headline font-bold text-[#3a302a]">{item.title}</div>
                        <div className="text-xs text-[#605850] line-clamp-1">{item.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AR Models */}
              {matchedAR.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#8c3c3c] tracking-wider mb-2">
                    Konten AR ({matchedAR.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedAR.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setActiveTab('ar');
                          onClose();
                        }}
                        className="p-3 bg-white rounded-lg border border-[#d8d0c8]/50 hover:border-[#c2652a] cursor-pointer transition-colors"
                      >
                        <div className="font-headline font-bold text-[#3a302a]">{item.title}</div>
                        <div className="text-xs text-[#605850] line-clamp-1">{item.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Videos */}
              {matchedVideos.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#8c3c3c] tracking-wider mb-2">
                    Video Pembelajaran ({matchedVideos.length})
                  </h4>
                  <div className="space-y-2">
                    {matchedVideos.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setActiveTab('video');
                          onClose();
                        }}
                        className="p-3 bg-white rounded-lg border border-[#d8d0c8]/50 hover:border-[#c2652a] cursor-pointer transition-colors"
                      >
                        <div className="font-headline font-bold text-[#3a302a]">{item.title}</div>
                        <div className="text-xs text-[#605850] line-clamp-1">{item.instructor}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
