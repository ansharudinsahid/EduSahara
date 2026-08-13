import React, { useState } from 'react';
import { VIDEOS } from '../data';
import { VideoItem } from '../types';

export const VideoSection: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const featuredVideo = VIDEOS.find((v) => v.isFeatured) || VIDEOS[0];
  const sainsVideos = VIDEOS.filter((v) => v.category === 'Eksplorasi Sains');
  const mtkVideos = VIDEOS.filter((v) => v.category === 'Matematika Terapan');

  const openVideoModal = (video: VideoItem) => {
    setSelectedVideo(video);
    setIsPlaying(true);

    // Ubah fungsi openVideoModal menjadi seperti ini:
  const openVideoModal = (video: VideoItem) => {
    // Jika itu link YouTube, buka tab baru ke youtube
    if (video.videoUrl.includes('youtube.com') || video.videoUrl.includes('youtu.be')) {
      window.open(video.videoUrl, '_blank');
      return; 
    }
    
    // Jika bukan youtube, buka modal seperti biasa
    setSelectedVideo(video);
    setIsPlaying(true);
  };
  };

  return (
    <main className="flex-grow w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 flex flex-col gap-20">
      {/* Page Header & Featured Video */}
      <section className="flex flex-col gap-10">
        <header className="max-w-2xl">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl text-[#3a302a] mb-4 leading-tight tracking-tight">
            Perpustakaan Video
          </h1>
          <p className="font-body text-lg text-[#605850] leading-relaxed">
            Jelajahi koleksi video pembelajaran yang dirancang untuk memperdalam pemahaman Anda melalui visualisasi yang jelas dan penjelasan yang hangat.
          </p>
        </header>

        {/* Featured Video Hero */}
        <div
          onClick={() => openVideoModal(featuredVideo)}
          className="group relative w-full aspect-video rounded-xl overflow-hidden shadow-sahara bg-[#f6f0e8] border border-[#d8d0c8]/40 cursor-pointer"
        >
          <img
            src={featuredVideo.imageSrc}
            alt={featuredVideo.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#3a302a]/80 via-[#3a302a]/20 to-transparent"></div>

          {/* Play Button Center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-[#faf5ee]/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#c2652a] shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#c2652a] group-hover:text-white">
              <span className="material-symbols-outlined fill text-4xl ml-1">
                play_arrow
              </span>
            </div>
          </div>

          {/* Content Bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 flex flex-col gap-2">
            <span className="inline-block bg-[#c2652a] text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full w-max mb-2">
              {featuredVideo.category}
            </span>
            <h2 className="font-headline text-2xl md:text-4xl text-[#faf5ee] leading-tight max-w-3xl">
              {featuredVideo.title}
            </h2>
            <div className="flex items-center gap-4 mt-2 text-[#ece6dc] font-body text-sm">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-lg">schedule</span>
                {featuredVideo.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-lg">visibility</span>
                {featuredVideo.views}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Video Categories Grid */}
      <section className="flex flex-col gap-16">
        {/* Category: Eksplorasi Sains */}
        <div className="flex flex-col gap-8">
          <div className="flex items-end justify-between border-b border-[#d8d0c8]/40 pb-4">
            <h3 className="font-headline text-3xl text-[#3a302a]">Eksplorasi Sains</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sainsVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => openVideoModal(video)}
                className="group flex flex-col gap-4 cursor-pointer"
              >
                <div className="relative aspect-video rounded-lg overflow-hidden bg-[#f2ece4] shadow-sahara">
                  <img
                    src={video.imageSrc}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#3a302a]/10 group-hover:bg-transparent transition-colors duration-300"></div>
                  <div className="absolute bottom-3 right-3 bg-[#3a302a]/80 text-[#faf5ee] text-xs font-medium py-1 px-2 rounded backdrop-blur-md">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-[#c2652a]/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white shadow-lg">
                      <span className="material-symbols-outlined fill text-2xl ml-1">
                        play_arrow
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <h4 className="font-headline text-xl text-[#3a302a] group-hover:text-[#c2652a] transition-colors line-clamp-2">
                    {video.title}
                  </h4>
                  <p className="font-body text-sm text-[#605850]">{video.instructor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category: Matematika Terapan */}
        <div className="flex flex-col gap-8">
          <div className="flex items-end justify-between border-b border-[#d8d0c8]/40 pb-4">
            <h3 className="font-headline text-3xl text-[#3a302a]">Matematika Terapan</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mtkVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => openVideoModal(video)}
                className="group flex flex-col gap-3 cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#f2ece4] shadow-sahara">
                  <img
                    src={video.imageSrc}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2 right-2 bg-[#3a302a]/80 text-[#faf5ee] text-[10px] font-medium py-1 px-1.5 rounded backdrop-blur-md">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 bg-[#c2652a]/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white shadow-sm">
                      <span className="material-symbols-outlined fill text-xl ml-0.5">
                        play_arrow
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-0.5">
                  <h4 className="font-headline text-lg text-[#3a302a] group-hover:text-[#c2652a] transition-colors line-clamp-2 leading-tight">
                    {video.title}
                  </h4>
                  <p className="font-body text-xs text-[#605850]">{video.instructor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-[#3a302a]/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#faf5ee] w-full max-w-4xl rounded-2xl shadow-2xl border border-[#d8d0c8] overflow-hidden flex flex-col max-h-[92vh]">
            {/* Modal Header */}
            <div className="bg-[#f6f0e8] p-4 border-b border-[#d8d0c8] flex justify-between items-center">
              <div>
                <span className="text-xs font-bold uppercase text-[#c2652a]">
                  {selectedVideo.category}
                </span>
                <h3 className="font-headline text-xl font-bold text-[#3a302a]">
                  {selectedVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-2 rounded-full hover:bg-[#d8d0c8]/50 text-[#605850]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Player */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="aspect-video bg-black rounded-xl overflow-hidden relative shadow-lg">
                <video
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay={isPlaying}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-8 space-y-3">
                  <h4 className="font-headline text-2xl font-bold text-[#3a302a]">
                    {selectedVideo.title}
                  </h4>
                  <p className="text-xs text-[#605850] font-body">
                    Instruktur: <span className="font-semibold text-[#3a302a]">{selectedVideo.instructor}</span> • {selectedVideo.views}
                  </p>
                  <p className="text-sm font-body text-[#3a302a] leading-relaxed p-4 bg-[#f6f0e8] rounded-xl border border-[#d8d0c8]/50">
                    {selectedVideo.description}
                  </p>
                </div>

                {selectedVideo.transcript && (
                  <div className="md:col-span-4 bg-[#f6f0e8] p-4 rounded-xl border border-[#d8d0c8]/50 space-y-3">
                    <h5 className="font-body text-xs font-bold uppercase text-[#8c3c3c]">
                      Transkrip & Bab Video:
                    </h5>
                    <div className="space-y-2">
                      {selectedVideo.transcript.map((item, idx) => (
                        <div key={idx} className="text-xs font-body text-[#3a302a] flex gap-2">
                          <span className="font-bold text-[#c2652a]">{item.time}</span>
                          <span>{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
