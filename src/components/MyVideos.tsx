import React, { useState } from 'react';
import { Heart, MessageCircle, Eye, ExternalLink, Plus } from 'lucide-react';
import { VIDEOS } from '../data';
import { VideoItem } from '../types';

export default function MyVideos() {
  const [visibleCount, setVisibleCount] = useState(12);

  // User's actual Douyin profile
  const douyinProfileUrl = "https://www.douyin.com/user/MS4wLjABAAAAfKydFXK1AC26Hbeq7hSksVO-I-5WSqkhnnXEtZDIH0RCAWyiLDf6OLz4HteA-qkl";

  // Real photos of the creator mapped sequentially to provide authentic, highly personalized cover overlays
  const COVER_IMAGES = [
    '/src/assets/images/mzy_avatar_1781950437481.jpg',
    '/src/assets/images/mzy_exact_real_avatar_1781951120819.jpg',
    '/src/assets/images/mzy_original_photo_1781951567576.jpg',
    '/src/assets/images/mzy_precise_real_avatar_1781950965332.jpg',
    '/src/assets/images/mzy_real_avatar_1781950772553.jpg'
  ];

  return (
    <div id="my-videos-section-wrapper" className="min-h-[calc(100vh-92px)] text-white py-8 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* Badge + Header */}
      <div className="flex flex-col items-center justify-center text-center space-y-4 mb-10">
        <div className="px-4 py-1.5 rounded-full bg-pink-950/40 border border-pink-500/30 text-pink-200 text-xs font-bold uppercase tracking-widest animate-pulse">
          REAL DOUYIN UPDATES · 抖音动态同步
        </div>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white relative">
          My Videos <span className="text-[#fe2c55]">我的视频</span>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1.5 bg-[#fe2c55] rounded-full" />
        </h2>
        <p className="text-sm text-slate-300 font-normal max-w-xl pt-2 leading-relaxed">
          分享我的日常探索、AI编程、效率成长与自媒体随想。点击卡片直达对应抖音视频原片。
        </p>
      </div>

      {/* Grid of Video Cards - Playful white card design resembling Douyin video listings */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-5 text-black">
        {VIDEOS.slice(0, visibleCount).map((video, index) => {
          const coverImage = video.coverUrl || COVER_IMAGES[index % COVER_IMAGES.length];
          const videoUrl = video.modalId 
            ? `https://www.douyin.com/user/MS4wLjABAAAAfKydFXK1AC26Hbeq7hSksVO-I-5WSqkhnnXEtZDIH0RCAWyiLDf6OLz4HteA-qkl?modal_id=${video.modalId}` 
            : `${douyinProfileUrl}?modal_id=${video.id === 'v2' ? '7578915314071555355' : ''}`;

          const isYellowBox = video.coverStyleType === 'yellow-box';
          const isChatBubble = video.coverStyleType === 'chat-bubble';
          const isFileTransfer = video.coverStyleType === 'file-transfer';

          return (
            <a 
              key={video.id}
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-white border-[2.5px] border-black rounded-[18px] sm:rounded-[24px] shadow-[4px_4px_0px_#000] hover:shadow-[7px_7px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_#000] transition-all duration-200 overflow-hidden text-left cursor-pointer"
            >
              {/* Cover Media slot with vertical Douyin aspect-ratio */}
              <div className="relative aspect-[3/4] bg-amber-50 overflow-hidden flex items-center justify-center border-b-[2.5px] border-black">
                {/* Creator Selfie cover image */}
                <img 
                  src={coverImage} 
                  alt={video.title} 
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.85] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                
                {/* Dark Vignette Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
                
                {/* Interactive custom overlays based on style type */}
                {isYellowBox && (
                  <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col items-center justify-center p-2 z-10">
                    <div className="w-full bg-[#ffe200] border-[2px] border-black rounded-lg px-2 py-2.5 shadow-[2px_2px_0px_rgba(0,0,0,1)] text-center flex flex-col justify-center gap-1">
                      {/* Optional upper subtext header */}
                      {video.coverSubtext && (
                        <div className="text-[9px] sm:text-[10px] font-black text-slate-900 uppercase tracking-tight line-clamp-1">
                          {video.coverSubtext}
                        </div>
                      )}
                      {/* Text lines */}
                      <div className="flex flex-col gap-0.5">
                        {video.coverText?.split('\n').map((line, idx) => {
                          const isHighlighted = line.includes('并不限次数') || line.includes('天塌了') || line.includes('失业') || line.includes('神器');
                          const isGreen = line.includes('Gemini 3') || line.includes('DeepSeek');
                          let colorClass = 'text-black';
                          if (isHighlighted) colorClass = 'text-red-600 font-extrabold';
                          else if (isGreen) colorClass = 'text-blue-700 font-black';

                          return (
                            <div 
                              key={idx} 
                              className={`text-[10px] sm:text-xs font-black tracking-tight leading-snug ${colorClass}`}
                            >
                              {line}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {isChatBubble && (
                  <div className="absolute inset-0 flex flex-col justify-between p-2 z-10">
                    {/* Mock user comment overlay */}
                    <div className="w-full bg-white border-[2px] border-black rounded-xl p-1.5 shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-start gap-1.5 mt-2">
                      <div className="w-5 h-5 rounded-full overflow-hidden bg-slate-200 border border-black shrink-0">
                        <img src="/src/assets/images/mzy_avatar_1781950437481.jpg" alt="user" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[8px] text-slate-500 font-bold leading-none">抖音键盘侠</div>
                        <div className="text-[9px] sm:text-[10px] text-slate-900 font-black leading-tight mt-0.5 break-words line-clamp-3">
                          {video.coverSubtext}
                        </div>
                      </div>
                      <div className="shrink-0 text-red-500 flex flex-col items-center">
                        <Heart className="w-3 h-3 fill-red-500" />
                        <span className="text-[7px] font-bold">128</span>
                      </div>
                    </div>

                    {/* Bottom black text bar */}
                    <div className="w-full bg-black/95 border-[2px] border-black rounded-lg py-1 px-1.5 text-center shadow-[1.5px_1.5px_0px_rgba(0,0,0,1)] mb-1">
                      <span className="text-white font-black text-[10px] sm:text-xs tracking-tight block">
                        {video.coverText}
                      </span>
                    </div>
                  </div>
                )}

                {isFileTransfer && (
                  <div className="absolute inset-0 flex flex-col justify-between p-2 z-10">
                    {/* WeChat Assistant badge */}
                    <div className="w-fit bg-[#07c160] border-[2px] border-black rounded-lg px-2 py-1 shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center gap-1 mt-2 self-start">
                      <div className="w-4 h-4 bg-white border border-black rounded-full flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 bg-[#07c160] rounded-xs" />
                      </div>
                      <span className="text-white font-extrabold text-[8px] sm:text-[9px] tracking-wider">
                        {video.coverSubtext}
                      </span>
                    </div>

                    {/* Bottom black text bar */}
                    <div className="w-full bg-black/95 border-[2px] border-black rounded-lg py-1 px-1.5 text-center shadow-[1.5px_1.5px_0px_rgba(0,0,0,1)] mb-1">
                      <span className="text-white font-black text-[10px] sm:text-xs tracking-tight block">
                        {video.coverText}
                      </span>
                    </div>
                  </div>
                )}

                {!isYellowBox && !isChatBubble && !isFileTransfer && (
                  <div className="absolute inset-0 flex flex-col justify-end p-2">
                    <div className="w-full bg-black/85 border-[2px] border-black rounded-lg py-1 px-1.5 text-center shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                      <span className="text-white font-black text-[10px] sm:text-xs leading-tight break-words block">
                        {video.coverText || video.title}
                      </span>
                    </div>
                  </div>
                )}

                {/* Platform Badge (DOUYIN) */}
                <span className="absolute top-2 left-2 bg-[#fe2c55] text-white font-black px-1.5 py-0.5 rounded-md text-[8px] tracking-wider border-[1.5px] border-black shadow-[1px_1px_0px_#000] z-20 select-none">
                  DOUYIN
                </span>

                {/* Duration Label */}
                <span className="absolute bottom-2 right-2 bg-black/80 text-white font-bold px-1 py-0.5 rounded text-[8px] font-mono z-20 select-none">
                  {video.duration}
                </span>
              </div>

              {/* Textual Card Content */}
              <div className="p-3 sm:p-4 flex-1 bg-white flex flex-col justify-between space-y-2">
                <div>
                  <h3 className="font-extrabold text-xs sm:text-sm text-black group-hover:text-[#fe2c55] transition-colors line-clamp-2 leading-snug tracking-tight">
                    {video.title}
                  </h3>
                </div>

                {/* Bottom stats and likes */}
                <div className="border-t border-dashed border-black/10 pt-2 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 hover:text-rose-600 transition-colors font-bold">
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
                      <span>{video.likes}</span>
                    </div>
                    <div className="flex items-center gap-1 hover:text-blue-600 transition-colors font-bold">
                      <Eye className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <span>{video.views || '0'}</span>
                    </div>
                  </div>

                  {/* Playful Yellow Comic Circular Link Button */}
                  <div className="w-6 h-6 bg-amber-400 border-[1.5px] border-black rounded-full flex items-center justify-center text-black shadow-[1.5px_1.5px_0px_#000] group-hover:bg-amber-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[2px_2px_0px_#000] active:translate-x-0 active:translate-y-0 active:shadow-[0.5px_0.5px_0px_#000] transition-all duration-150">
                    <ExternalLink className="w-3 h-3 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Button for Incremental Show More (展开更多视频) */}
      {visibleCount < VIDEOS.length && (
        <div className="flex justify-center mt-10 mb-4">
          <button 
            onClick={() => setVisibleCount(prev => prev + 4)}
            className="group inline-flex items-center gap-2 px-6 py-3 border-[2.5px] border-black rounded-xl bg-amber-400 text-black font-extrabold text-xs shadow-[3.5px_3.5px_0px_#000] hover:shadow-[5px_5px_0px_#000] hover:bg-amber-300 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-[1px_1px_0px_#000] transition-all cursor-pointer"
          >
            <span>展开更多视频 (剩余 {VIDEOS.length - visibleCount} 个)</span>
            <Plus className="w-3.5 h-3.5 stroke-[2.5] group-hover:rotate-180 transition-transform duration-350" />
          </button>
        </div>
      )}

      {/* Profile Exit Option Banner */}
      <div className="mt-12 p-5 rounded-2xl border-[2.5px] border-black bg-white text-black flex flex-col md:flex-row items-center justify-between gap-4 shadow-[4px_4px_0px_#000]">
        <div className="space-y-1 text-center md:text-left">
          <h4 className="font-extrabold text-sm sm:text-base text-black">觉得内容好玩？点击关注我的抖音官方主页</h4>
        </div>
        <a 
          href={douyinProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 border-[2.5px] border-black rounded-xl bg-[#fe2c55] text-white font-extrabold text-[11px] shadow-[2.5px_2.5px_0px_#000] hover:shadow-[4px_4px_0px_#000] hover:bg-pink-600 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-[1px_1px_0px_#000] transition-all shrink-0 inline-flex items-center gap-1"
        >
          <span>跳转我的抖音主页观摩</span>
          <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
        </a>
      </div>

    </div>
  );
}
