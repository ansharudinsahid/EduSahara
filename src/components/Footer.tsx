import React from 'react';
import { TabType } from '../types';

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#f6f0e8] w-full py-12 mt-20 border-t border-[#d8d0c8]/40">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto gap-6 opacity-90 hover:opacity-100 transition-opacity">
        <button
          onClick={() => {
            setActiveTab('beranda');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-headline text-xl text-[#c2652a] font-bold text-left cursor-pointer"
        >
          EduSahara
        </button>

        <div className="flex flex-wrap justify-center gap-6 font-body text-sm text-[#605850]">
          <button
            onClick={() => {
              setActiveTab('materi');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-[#8c3c3c] transition-colors hover:underline decoration-[#8c3c3c] underline-offset-4 cursor-pointer"
          >
            Materi
          </button>
          <button
            onClick={() => {
              setActiveTab('soal');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-[#8c3c3c] transition-colors hover:underline decoration-[#8c3c3c] underline-offset-4 cursor-pointer"
          >
            Soal-soal
          </button>
          <button
            onClick={() => {
              setActiveTab('ar');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-[#8c3c3c] transition-colors hover:underline decoration-[#8c3c3c] underline-offset-4 cursor-pointer"
          >
            Konten AR
          </button>
          <button
            onClick={() => {
              setActiveTab('video');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-[#8c3c3c] transition-colors hover:underline decoration-[#8c3c3c] underline-offset-4 cursor-pointer"
          >
            Video
          </button>
        </div>

        <div className="font-body text-sm text-[#605850] text-center md:text-right">
          © 2026 EduSahara. Sun-baked learning for curious minds.
        </div>
      </div>
    </footer>
  );
};
