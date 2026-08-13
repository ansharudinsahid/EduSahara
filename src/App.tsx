/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BerandaSection } from './components/BerandaSection';
import { MateriSection } from './components/MateriSection';
import { SoalSection } from './components/SoalSection';
import { ARSection } from './components/ARSection';
import { VideoSection } from './components/VideoSection';
import { SearchModal } from './components/SearchModal';
import { AuthModal } from './components/AuthModal';
import { TabType, UserProfile } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('beranda');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  const [user, setUser] = useState<UserProfile>({
    isLoggedIn: true,
    name: 'Ansharudin Sahid',
    email: 'ansharudinsahid@gmail.com',
    points: 120,
    completedQuizzes: ['bilangan'],
    savedItems: []
  });

  return (
    <div className="bg-[#faf5ee] text-[#3a302a] font-body min-h-screen flex flex-col antialiased selection:bg-[#fbe8d8] selection:text-[#c2652a]">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        user={user}
      />

      {/* Main Active Screen */}
      <div className="flex-grow">
        {activeTab === 'beranda' && <BerandaSection setActiveTab={setActiveTab} />}
        {activeTab === 'materi' && <MateriSection initialSearch={searchQuery} />}
        {activeTab === 'soal' && <SoalSection user={user} setUser={setUser} />}
        {activeTab === 'ar' && <ARSection />}
        {activeTab === 'video' && <VideoSection />}
      </div>

      {/* Global Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        setActiveTab={setActiveTab}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        setUser={setUser}
      />
    </div>
  );
}
