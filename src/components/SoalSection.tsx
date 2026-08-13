import React, { useState } from 'react';
import { QUIZ_CATEGORIES } from '../data';
import { QuizCategory, QuizQuestion, UserProfile } from '../types';

interface SoalSectionProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const SoalSection: React.FC<SoalSectionProps> = ({ user, setUser }) => {
  const [activeCategory, setActiveCategory] = useState<QuizCategory | null>(null);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const startQuiz = (category: QuizCategory) => {
    setActiveCategory(category);
    setQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !activeCategory) return;
    setIsAnswered(true);
    const currentQuestion = activeCategory.questions[questionIndex];
    if (selectedOption === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (!activeCategory) return;
    if (questionIndex < activeCategory.questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      // Award user points
      const earnedPoints = score * 20 + 10;
      setUser((prev) => ({
        ...prev,
        points: prev.points + earnedPoints,
        completedQuizzes: Array.from(new Set([...prev.completedQuizzes, activeCategory.id]))
      }));
    }
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-center py-16 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto w-full">
      {/* Header Section */}
      <div className="text-center max-w-3xl mb-16">
        <span className="inline-block py-1.5 px-4 rounded-full bg-[#f6f0e8] border border-[#d8d0c8]/60 text-[#605850] font-label text-sm font-medium tracking-wide mb-6">
          Latihan Mandiri
        </span>
        <h1 className="font-headline text-5xl md:text-6xl font-medium text-[#3a302a] leading-tight mb-6">
          Uji Pemahaman Anda
        </h1>
        <p className="font-body text-lg text-[#605850] leading-relaxed">
          Pilih kategori matematika di bawah ini untuk memulai latihan soal. Setiap kategori dirancang untuk menguji dan memperkuat konsep yang telah Anda pelajari.
        </p>
      </div>

      {/* Bento Grid for Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {QUIZ_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="group relative bg-[#f6f0e8] rounded-2xl p-8 sm:p-10 border border-[#d8d0c8]/40 hover:border-[#c2652a]/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(194,101,42,0.08)] flex flex-col h-full overflow-hidden"
          >
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#c2652a]/5 rounded-full blur-3xl group-hover:bg-[#c2652a]/10 transition-colors duration-500"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-xl bg-[#faf5ee] border border-[#d8d0c8]/50 flex items-center justify-center mb-6 text-[#c2652a] shadow-sm">
                <span className="material-symbols-outlined fill text-3xl">{cat.icon}</span>
              </div>
              
              <h3 className="font-headline text-3xl font-medium text-[#3a302a] mb-4">
                {cat.title}
              </h3>
              
              <p className="font-body text-[#605850] mb-8 flex-grow leading-relaxed">
                {cat.description}
              </p>

              <button
                onClick={() => startQuiz(cat)}
                className="self-start mt-auto flex items-center gap-2 px-6 py-3 bg-[#faf5ee] border border-[#c2652a]/20 text-[#c2652a] font-label font-medium rounded-lg group-hover:bg-[#c2652a] group-hover:text-white transition-all duration-300 cursor-pointer shadow-sm"
              >
                <span>Mulai Kuis</span>
                <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Quiz Runner Modal */}
      {activeCategory && (
        <div className="fixed inset-0 z-50 bg-[#3a302a]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#faf5ee] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#d8d0c8] p-6 sm:p-8 relative flex flex-col max-h-[90vh] overflow-y-auto">
            {/* Close */}
            <button
              onClick={() => setActiveCategory(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#d8d0c8]/40 text-[#605850]"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            {!quizFinished ? (
              <div>
                {/* Quiz Header */}
                <div className="mb-6 border-b border-[#d8d0c8]/40 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#c2652a]">
                    Kuis: {activeCategory.title}
                  </span>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-body text-sm font-semibold text-[#605850]">
                      Soal {questionIndex + 1} dari {activeCategory.questions.length}
                    </span>
                    <div className="w-32 bg-[#e6e0d6] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#c2652a] h-full transition-all"
                        style={{
                          width: `${((questionIndex + 1) / activeCategory.questions.length) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Question */}
                {activeCategory.questions[questionIndex] && (
                  <div>
                    <h3 className="font-headline text-2xl font-bold text-[#3a302a] mb-6">
                      {activeCategory.questions[questionIndex].question}
                    </h3>

                    {/* Options */}
                    <div className="space-y-3 mb-6">
                      {activeCategory.questions[questionIndex].options.map((opt, idx) => {
                        let btnStyle = 'bg-white border-[#d8d0c8] text-[#3a302a] hover:bg-[#f6f0e8]';

                        if (selectedOption === idx) {
                          btnStyle = 'bg-[#fbe8d8] border-[#c2652a] text-[#c2652a] font-semibold';
                        }

                        if (isAnswered) {
                          if (idx === activeCategory.questions[questionIndex].correctIndex) {
                            btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold';
                          } else if (selectedOption === idx) {
                            btnStyle = 'bg-rose-100 border-rose-500 text-rose-900 line-through';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectOption(idx)}
                            className={`w-full text-left p-4 rounded-xl border text-base font-body transition-all cursor-pointer ${btnStyle}`}
                          >
                            <span className="inline-block w-6 font-bold opacity-70">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation if Answered */}
                    {isAnswered && (
                      <div className="p-4 rounded-xl bg-[#f6f0e8] border border-[#d8d0c8] mb-6">
                        <span className="font-bold text-xs uppercase text-[#c2652a] block mb-1">
                          Pembahasan:
                        </span>
                        <p className="font-body text-sm text-[#3a302a]">
                          {activeCategory.questions[questionIndex].explanation}
                        </p>
                      </div>
                    )}

                    {/* Controls */}
                    <div className="flex justify-end gap-3">
                      {!isAnswered ? (
                        <button
                          disabled={selectedOption === null}
                          onClick={handleSubmitAnswer}
                          className="px-6 py-2.5 bg-[#c2652a] text-white font-bold text-sm rounded-lg hover:bg-[#8a4518] disabled:opacity-40 cursor-pointer"
                        >
                          Periksa Jawaban
                        </button>
                      ) : (
                        <button
                          onClick={handleNextQuestion}
                          className="px-6 py-2.5 bg-[#c2652a] text-white font-bold text-sm rounded-lg hover:bg-[#8a4518] cursor-pointer"
                        >
                          {questionIndex < activeCategory.questions.length - 1
                            ? 'Soal Selanjutnya →'
                            : 'Lihat Hasil Kuis'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Quiz Finished Summary */
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#fbe8d8] text-[#c2652a] flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-4xl">emoji_events</span>
                </div>
                <h3 className="font-headline text-3xl font-bold text-[#3a302a] mb-2">
                  Kuis Selesai!
                </h3>
                <p className="font-body text-[#605850] mb-6">
                  Anda berhasil menjawab {score} dari {activeCategory.questions.length} soal dengan benar.
                </p>
                <div className="bg-[#f6f0e8] p-4 rounded-xl max-w-xs mx-auto mb-6">
                  <span className="text-xs text-[#605850] block">Poin Pembelajaran Diperoleh</span>
                  <span className="font-headline text-3xl font-bold text-[#c2652a]">
                    +{score * 20 + 10} Poin
                  </span>
                </div>
                <button
                  onClick={() => setActiveCategory(null)}
                  className="px-8 py-3 bg-[#c2652a] text-white font-bold rounded-lg hover:bg-[#8a4518] cursor-pointer"
                >
                  Kembali ke Daftar Kuis
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
