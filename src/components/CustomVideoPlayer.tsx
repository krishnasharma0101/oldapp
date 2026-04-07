"use client";

import { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw } from 'lucide-react';

export default function CustomVideoPlayer({ src }: { src: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isMuted, setIsMuted] = useState(false);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
            setProgress(p || 0);
        }
    };

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (progressRef.current && videoRef.current) {
            const rect = progressRef.current.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            videoRef.current.currentTime = pos * videoRef.current.duration;
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const toggleFullScreen = () => {
        if (videoRef.current) {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else {
                videoRef.current.requestFullscreen();
            }
        }
    };

    const rewind = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
        }
    };

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const onEnded = () => setIsPlaying(false);
        video.addEventListener('ended', onEnded);
        return () => video.removeEventListener('ended', onEnded);
    }, []);

    return (
        <div className="relative group rounded-[2rem] overflow-hidden bg-black shadow-inner border border-white/5">
            <video
                ref={videoRef}
                className="w-full aspect-video outline-none cursor-pointer"
                src={src}
                onTimeUpdate={handleTimeUpdate}
                onClick={togglePlay}
                playsInline
            >
                Your browser does not support the video tag.
            </video>

            {/* Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-6">

                {/* Progress Bar */}
                <div
                    ref={progressRef}
                    onClick={handleProgressClick}
                    className="w-full h-2 md:h-3 bg-white/20 rounded-full mb-4 md:mb-6 cursor-pointer overflow-hidden relative backdrop-blur-sm group/progress"
                >
                    <div
                        className="absolute top-0 left-0 h-full bg-primary transition-all duration-100 ease-linear rounded-full group-hover/progress:brightness-110"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 md:gap-6">
                        <button
                            onClick={togglePlay}
                            className="text-white hover:text-primary transition-all transform hover:scale-110 active:scale-95 duration-200"
                        >
                            {isPlaying ? <Pause className="w-6 h-6 md:w-8 md:h-8 fill-current" /> : <Play className="w-6 h-6 md:w-8 md:h-8 fill-current" />}
                        </button>
                        <button
                            onClick={rewind}
                            className="text-white/90 hover:text-white hover:rotate-[-15deg] transition-all transform hover:scale-110 active:scale-95 duration-200"
                        >
                            <RotateCcw className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        <button
                            onClick={toggleMute}
                            className="text-white/90 hover:text-white transition-all transform hover:scale-110 active:scale-95 duration-200"
                        >
                            {isMuted ? <VolumeX className="w-5 h-5 md:w-6 md:h-6" /> : <Volume2 className="w-5 h-5 md:w-6 md:h-6" />}
                        </button>
                    </div>

                    <div>
                        <button
                            onClick={toggleFullScreen}
                            className="text-white/90 hover:text-white transition-all transform hover:scale-110 active:scale-95 duration-200"
                        >
                            <Maximize className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Big Play Button Overlay when completely paused in the center */}
            {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/10">
                    <div className="bg-white/95 text-[#074744] rounded-full w-20 h-20 md:w-24 md:h-24 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md flex items-center justify-center transform transition-transform duration-500 hover:scale-110 hover:bg-white pointer-events-auto cursor-pointer" onClick={togglePlay}>
                        <Play className="w-10 h-10 md:w-12 md:h-12 fill-current ml-2" />
                    </div>
                </div>
            )}
        </div>
    );
}
