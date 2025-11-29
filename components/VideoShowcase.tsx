import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, Scan, Aperture } from 'lucide-react';

const MotionDiv = motion.div as any;

const VideoShowcase: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const speedOptions = [0.5, 0.75, 1, 1.25, 1.5, 2];

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.debug("Video playback interrupted:", error);
        });
      }
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Update progress state when video plays
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      setDuration(video.duration);
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  // Handle progress bar click
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const rect = (e.target as HTMLDivElement).getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * video.duration;
    video.currentTime = newTime;
    setCurrentTime(newTime);
    setProgress(pos * 100);
  };

  // Format time in MM:SS
  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Handle playback speed change
  const handleSpeedChange = (speed: number) => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = speed;
      setPlaybackRate(speed);
    }
    setShowSpeedMenu(false);
  };

  return (
    <section className="py-32 px-6 md:px-12 relative overflow-hidden">
      
      {/* Background Metaphor: Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.05),_transparent_70%)] pointer-events-none z-0"></div>

      {/* Decorative Technical Text - Left */}
      <div className="hidden md:flex flex-col gap-12 absolute left-8 top-1/3 text-[10px] font-mono text-zinc-700 text-vertical select-none">
          <span>LAT: 26.08 N</span>
          <span>LON: 119.30 E</span>
      </div>
      
      {/* Decorative Technical Text - Right */}
      <div className="hidden md:flex flex-col gap-12 absolute right-8 top-1/3 text-[10px] font-mono text-zinc-700 text-vertical select-none">
          <span>SYS: ONLINE</span>
          <span>CAM_ID: 04</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
           <MotionDiv
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
           >
             <h2 className="text-4xl md:text-5xl font-serif text-paper-50 mb-2">实录 · 视界</h2>
             <p className="text-zinc-500 font-light tracking-widest uppercase text-sm">
               System Live Demo
             </p>
           </MotionDiv>
           
           <MotionDiv 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 px-4 py-2 bg-jade-900/20 border border-jade-500/20 rounded-full text-jade-500 text-xs font-mono uppercase tracking-wide"
           >
              <div className="w-2 h-2 bg-jade-500 rounded-full animate-pulse"></div>
              Live Feed
           </MotionDiv>
        </div>

        {/* Video Container */}
        <MotionDiv 
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black shadow-[0_0_50px_rgba(0,0,0,0.5)] group"
        >
           {/* 哔哩哔哩视频嵌入 */}
           <iframe 
             src="//player.bilibili.com/player.html?isOutside=true&aid=115449643667489&bvid=BV11cyqBpEwp&cid=33457834890&p=1" 
             scrolling="no" 
             border="0" 
             frameborder="no" 
             framespacing="0" 
             allowfullscreen="true" 
             className="w-full h-full"
           ></iframe>

           {/* AI Overlay Effects (Always visible to show 'system processing') */}
           <div className="absolute inset-0 pointer-events-none">
              {/* Corner Brackets */}
              <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-jade-500/50 rounded-tl-lg"></div>
              <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-jade-500/50 rounded-tr-lg"></div>
              <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-jade-500/50 rounded-bl-lg"></div>
              <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-jade-500/50 rounded-br-lg"></div>

              {/* Scanning Line */}
              <MotionDiv 
                 className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-jade-500 to-transparent shadow-[0_0_20px_#10b981]"
                 animate={{ top: ['0%', '100%', '0%'] }}
                 transition={{ duration: 8, ease: "linear", repeat: Infinity }}
              />

              {/* Data Floating Elements */}
              <div className="absolute top-12 right-12 flex flex-col items-end gap-1 font-mono text-[10px] text-jade-500/80">
                 <span>ISO: 800</span>
                 <span>SHUTTER: 1/50</span>
                 <span>AI_CONF: 98.4%</span>
              </div>
           </div>

           {/* Play/Pause Overlay */}
           <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-all duration-500 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
              <button 
                onClick={togglePlay}
                className="relative group/btn"
              >
                <div className="absolute inset-0 bg-jade-500/20 rounded-full blur-xl group-hover/btn:blur-2xl transition-all duration-500"></div>
                <div className="relative w-24 h-24 rounded-full bg-white/5 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-110 hover:bg-jade-500 hover:text-black hover:border-jade-500 transition-all duration-300">
                  {isPlaying ? <Pause size={32} className="fill-current" /> : <Play size={32} className="fill-current ml-2" />}
                </div>
                {!isPlaying && (
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-white/50 tracking-widest uppercase whitespace-nowrap">
                     Start Demo
                  </div>
                )}
              </button>
           </div>
           
           {/* Progress Bar */}
           <div 
             className="absolute bottom-24 left-0 right-0 px-8 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300"
             onClick={handleProgressClick}
           >
             <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-jade-500 rounded-full transition-all duration-100 ease-out"
                 style={{ width: `${progress}%` }}
               ></div>
             </div>
           </div>

           {/* Bottom Controls Bar */}
           <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/60 to-transparent flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-zinc-300">
                    <Aperture size={20} />
                 </div>
                 <div className="text-xs">
                    <div className="text-white font-bold mb-0.5">YOLOv5s Object Detection</div>
                    <div className="text-zinc-500 font-mono">Running on Loongson 2K1000</div>
                 </div>
              </div>

              <div className="flex gap-4 items-center">
                 {/* Speed Control */}
                 <div className="relative">
                   <button 
                     className="p-2 hover:text-white text-zinc-400 transition-colors text-xs font-mono"
                     onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                   >
                     {playbackRate}x
                   </button>
                   {showSpeedMenu && (
                     <div className="absolute bottom-full right-0 mb-2 bg-black/90 backdrop-blur-md border border-white/20 rounded-lg py-2 min-w-[80px]">
                       {speedOptions.map((speed) => (
                         <button
                           key={speed}
                           className={`w-full text-left px-4 py-1 text-xs font-mono transition-colors ${playbackRate === speed ? 'text-jade-500 bg-white/10' : 'text-zinc-400 hover:text-white'}`}
                           onClick={() => handleSpeedChange(speed)}
                         >
                           {speed}x
                         </button>
                       ))}
                     </div>
                   )}
                 </div>
                 
                 <button onClick={toggleMute} className="p-2 hover:text-white text-zinc-400 transition-colors">
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                 </button>
                 <div className="text-xs font-mono text-zinc-500">
                    {formatTime(currentTime)} <span className="text-zinc-700">/</span> {formatTime(duration)}
                 </div>
              </div>
           </div>
        </MotionDiv>
      </div>
    </section>
  )
}

export default VideoShowcase;