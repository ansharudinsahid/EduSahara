import React, { useState } from 'react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, user, setUser }) => {
  const [nameInput, setNameInput] = useState(user.name);
  const [emailInput, setEmailInput] = useState(user.email);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      ...user,
      isLoggedIn: true,
      name: nameInput || 'Siswa Sahabat',
      email: emailInput || 'siswa@edusahara.id'
    });
    onClose();
  };

  const handleLogout = () => {
    setUser({
      isLoggedIn: false,
      name: 'Tamu',
      email: '',
      points: 0,
      completedQuizzes: [],
      savedItems: []
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#3a302a]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#faf5ee] w-full max-w-md rounded-2xl shadow-2xl border border-[#d8d0c8] p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#d8d0c8]/40 text-[#605850]"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {!user.isLoggedIn ? (
          <div>
            <div className="w-12 h-12 rounded-full bg-[#fbe8d8] text-[#c2652a] flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-2xl">account_circle</span>
            </div>
            <h3 className="font-headline text-3xl font-bold text-[#3a302a] mb-2">
              Masuk ke EduSahara
            </h3>
            <p className="font-body text-xs text-[#605850] mb-6">
              Simpan poin latihan soal, jejak kuis, dan riwayat eksplorasi AR Anda.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#3a302a] mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ansharudin Sahid"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full p-3 bg-white border border-[#d8d0c8] rounded-lg text-sm focus:outline-none focus:border-[#c2652a]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3a302a] mb-1">Alamat Email</label>
                <input
                  type="email"
                  required
                  placeholder="email@contoh.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full p-3 bg-white border border-[#d8d0c8] rounded-lg text-sm focus:outline-none focus:border-[#c2652a]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#c2652a] text-white font-bold text-sm rounded-lg hover:bg-[#8a4518] cursor-pointer shadow-sm transition-colors"
              >
                Masuk Sekarang
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-[#fbe8d8] text-[#c2652a] font-bold text-2xl flex items-center justify-center mx-auto mb-3">
              {user.name.charAt(0)}
            </div>
            <h3 className="font-headline text-2xl font-bold text-[#3a302a]">{user.name}</h3>
            <p className="text-xs text-[#605850] mb-6">{user.email}</p>

            <div className="bg-[#f6f0e8] p-4 rounded-xl border border-[#d8d0c8] mb-6 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#605850]">Poin Belajar:</span>
                <span className="font-bold text-[#c2652a]">{user.points} Poin</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#605850]">Kuis Diselesaikan:</span>
                <span className="font-bold text-[#3a302a]">{user.completedQuizzes.length} Kategori</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-2.5 border border-[#8c3c3c] text-[#8c3c3c] hover:bg-[#8c3c3c] hover:text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Keluar Akun
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
