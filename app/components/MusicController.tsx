"use client";

import React, { useState, useEffect, useRef } from "react";
import {
    Heart,
    ListPlus,
    Pause,
    Play,
    Repeat,
    Shuffle,
    SkipBack,
    SkipForward,
    Volume,
} from "lucide-react";
import { Song } from "../types/songs";

interface MusicControllerProps {
    song?: Song;
    onToggleLike?: () => void;
    liked?: boolean;
    shuffle?: boolean;
    onToggleShuffle?: () => void;
    repeat?: boolean;
    onToggleRepeat?: () => void;
    onNext?: () => void;
    onPrevious?: () => void;
}

function MusicController({ song, onToggleLike, liked, shuffle, onToggleShuffle, repeat, onToggleRepeat, onNext, onPrevious }: MusicControllerProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(75);
    const [musicProgress, setMusicProgress] = useState(0);

    const audioRef = useRef<HTMLAudioElement>(null);
    const currentSong = song || {
        title: "No song selected",
        artist: "Unknown Artist",
        album: "Unknown Album",
        file_url: null,
        cover_image: null,
        duration: "0:00",
        genre: "",
        track_number: 0,
        year: 0,
        id: "",
        created_at: "",
        updated_at: "",

    };

    const formattedTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    };

    const playAudio = () => {
        if (audioRef.current) {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    const pauseAudio = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    };

    const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
        const vol = Number(e.target.value);
        setVolume(vol);
        if (audioRef.current) audioRef.current.volume = vol / 100;
    };

    useEffect(() => {
        setMusicProgress(0);
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
        }
        playAudio();
    }, [song]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (audioRef.current && isPlaying) {
                setMusicProgress(audioRef.current.currentTime);
            }
        }, 500);

        return () => clearInterval(interval);
    }, [isPlaying]);

    const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
        const bar = e.currentTarget;
        const rect = bar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const newTime =
            (clickX / rect.width) * (audioRef.current?.duration || 0);
        if (audioRef.current) audioRef.current.currentTime = newTime;
        setMusicProgress(newTime);
    };

    return (
        <div className="relative w-full h-20 border-t border-gray-800 flex items-center justify-between px-4">
            {/* Audio element */}
            {song?.file_url && (
                <audio
                    ref={audioRef}
                    src={song.file_url}
                    onEnded={onNext}
                />
            )}

            {/* Progress Bar */}
            <div
                className="absolute top-0 left-0 w-full h-1 bg-gray-700 rounded-3xl cursor-pointer"
                onClick={handleSeek}
            >
                <div
                    className="h-1 bg-red-500 rounded-3xl"
                    style={{
                        width: `${(musicProgress / (audioRef.current?.duration || 1)) * 100
                            }%`,
                    }}
                />
            </div>

            {/* Left - Song info */}
            <div className="flex items-center flex-1 space-x-3">
                {song?.cover_image && (<img
                    src={song?.cover_image}
                    alt={song?.title}
                    className="w-12 h-12 object-cover rounded"
                />)}
                <div className="max-w-64 truncate">
                    <h3 className="text-sm font-semibold max-w-46 truncate">{song?.title}</h3>
                    <p className="text-xs text-gray-400">{song?.artist}</p>
                </div>
                {song?.cover_image && <button
                    className="ml-3 text-red-500 cursor-pointer hover:text-red-600"
                    onClick={onToggleLike}
                >
                    <Heart className={liked ? "fill-current" : "fill-none"} />
                </button>}
            </div>

            {/* Center - Controls */}
            <div className="flex flex-col flex-1 items-start">
                <div>
                    <p className="text-xs text-gray-400 mb-1 w-full text-center">
                        {formattedTime(musicProgress)} / {song?.duration}
                    </p>
                    <div className="flex items-center space-x-4">
                        <button
                            className={shuffle ? "text-blue-500 cursor-pointer hover:text-red-500" : "cursor-pointer hover:text-red-500"}
                            onClick={onToggleShuffle}
                        >
                            <Shuffle />
                        </button>
                        <button onClick={onPrevious} className="cursor-pointer hover:text-red-500">
                            <SkipBack />
                        </button>
                        <button
                            className="p-2 rounded-full bg-gray-700 cursor-pointer hover:text-red-500"
                            onClick={togglePlay}
                        >
                            {isPlaying ? <Pause /> : <Play />}
                        </button>
                        <button onClick={onNext} className="cursor-pointer hover:text-red-500">
                            <SkipForward />
                        </button>
                        <button
                            className={repeat ? "text-blue-500 cursor-pointer hover:text-red-500" : "cursor-pointer hover:text-red-500"}
                            onClick={onToggleRepeat}
                        >
                            <Repeat />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right - Volume + Playlist */}
            <div className="flex items-center justify-start flex-1 space-x-2">
                <Volume />
                <input
                    type="range"
                    min="0"
                    max="100"
                    className="w-20"
                    value={volume}
                    onChange={handleVolume}
                />
                <span className="text-xs text-gray-400">{volume}%</span>
                <button className="ml-3 rounded-full">
                    <ListPlus />
                </button>
            </div>
        </div>
    );
}

export default MusicController;
