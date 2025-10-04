"use client";

import React, { useState, useEffect } from "react";
import { Song } from "./RecentSongsCard";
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

interface MusicControllerProps {
    songs: Song[];
}

function MusicController({ songs }: MusicControllerProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [liked, setLiked] = useState(false);
    const [shuffle, setShuffle] = useState(false);
    const [repeat, setRepeat] = useState(false);
    const [volume, setVolume] = useState(75);
    const [musicProgress, setMusicProgress] = useState(0);

    const song = songs[currentIndex];

    const durationInSeconds = () => {
        const [mins, secs] = song.duration.split(":").map(Number);
        return mins * 60 + secs;
    };

    const formattedTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    useEffect(() => {
        if (!isPlaying) return;

        const interval = setInterval(() => {
            setMusicProgress((prev) => {
                if (prev >= durationInSeconds()) return prev;
                return prev + 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isPlaying, currentIndex]);

    const togglePlay = () => setIsPlaying(!isPlaying);
    const toggleLike = () => setLiked(!liked);
    const toggleShuffle = () => setShuffle(!shuffle);
    const toggleRepeat = () => setRepeat(!repeat);

    const skipNext = () => {
        if (shuffle) {
            setCurrentIndex(Math.floor(Math.random() * songs.length));
        } else {
            setCurrentIndex((prev) => (prev + 1) % songs.length);
        }
        setMusicProgress(0);
    };

    const skipBack = () => {
        if (shuffle) {
            setCurrentIndex(Math.floor(Math.random() * songs.length));
        } else {
            setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
        }
        setMusicProgress(0);
    };

    const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
        setVolume(Number(e.target.value));
    };

    return (
        <div className="relative w-full h-20 border-t border-gray-800 flex items-center justify-between px-4">
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-700 rounded-3xl"
                onClick={(e) => {
                    const bar = e.currentTarget;
                    const rect = bar.getBoundingClientRect();
                    const clickX = e.clientX - rect.left; // X position inside the bar
                    const newProgress = (clickX / rect.width) * durationInSeconds();
                    setMusicProgress(Math.floor(newProgress));
                }}
            >
                <div
                    className="h-1 bg-red-500 rounded-3xl"
                    style={{
                        width: `${(musicProgress / durationInSeconds()) * 100}%`,
                    }}
                />
            </div>

            <div className="flex items-center flex-1 space-x-3">
                <img
                    src={song.cover_image}
                    alt={song.title}
                    className="w-12 h-12 object-cover rounded"
                />
                <div>
                    <h3 className="text-sm font-semibold">{song.title}</h3>
                    <p className="text-xs text-gray-400">{song.artist}</p>
                </div>
                <button
                    className="ml-3 text-red-500 hover:text-red-600"
                    onClick={toggleLike}
                >
                    <Heart className={liked ? "fill-current" : "fill-none"} />
                </button>
            </div>

            <div className="flex flex-col flex-1 items-start">
                <div>
                    <p className="text-xs text-gray-400 mb-1 w-full text-center">
                        {formattedTime(musicProgress)} / {song.duration}
                    </p>
                    <div className="flex items-center space-x-4">
                        <button
                            className={shuffle ? "text-blue-500" : ""}
                            onClick={toggleShuffle}
                        >
                            <Shuffle />
                        </button>
                        <button onClick={skipBack}>
                            <SkipBack />
                        </button>
                        <button
                            className="p-2 rounded-full bg-gray-700"
                            onClick={togglePlay}
                        >
                            {isPlaying ? <Pause /> : <Play />}
                        </button>
                        <button onClick={skipNext}>
                            <SkipForward />
                        </button>
                        <button
                            className={repeat ? "text-blue-500" : ""}
                            onClick={toggleRepeat}
                        >
                            <Repeat />
                        </button>
                    </div>
                </div>
            </div>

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
        </div >
    );
}

export default MusicController;
