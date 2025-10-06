"use client";

import { Heart, Play } from "lucide-react";
import React, { useState } from "react";
import { FaHeart, FaEllipsisH } from "react-icons/fa";
import { Song } from "../types/songs";


export interface TempSong {
    title: string;
    artist: string;
    cover_image: string;
    duration: string;
}

interface SongCardProps {
    song: Song;
    onSongClick: (song: Song) => void;
}

const SongCard: React.FC<SongCardProps> = ({ song, onSongClick }) => {
    const [liked, setLiked] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="p-2 pr-10 w-full hover:bg-gray-800 rounded-lg shadow-md hover:shadow-lg flex items-center gap-4 transition-shadow relative"
            onClick={() => onSongClick(song)}
        >
            <img
                src={song.cover_image}
                alt={song.title}
                className="w-16 h-16 object-cover rounded"
            />

            <div className="flex-1 flex flex-col justify-center overflow-hidden">
                <h3 className="text-lg font-semibold truncate">{song.title}</h3>
                <p className="text-sm text-gray-400 truncate">{song.artist}</p>
            </div>

            <span className="text-sm text-gray-400">{song.duration}</span>
            <button
                onClick={() => setLiked(!liked)}
                className="color-white"
            >
                <Play />
            </button>
            <button
                onClick={() => setLiked(!liked)}
                className="text-red-500 hover:text-red-600"
            >
                <Heart className={`transition-colors ${liked ? "fill-current" : "fill-none"}`} />
            </button>

            <div className="relative">
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-gray-400 hover:text-white"
                >
                    <FaEllipsisH />
                </button>

                {menuOpen && (
                    <div className="absolute right-0 top-6 flex flex-col bg-gray-800 rounded shadow-lg py-1 w-40 z-10">
                        <button className="w-full text-left px-3 py-2 hover:bg-gray-700">
                            Add to Playlist
                        </button>
                        <button className="w-full text-left px-3 py-2 hover:bg-gray-700">
                            Share
                        </button>
                        <button className="w-full text-left px-3 py-2 hover:bg-gray-700">
                            Remove
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SongCard;
