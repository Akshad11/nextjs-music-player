import React from "react";

export interface Song {
    title: string;
    artist: string;
    album: string;
    genre: string;
    duration: string;
    track_number: number;
    year: number;
    cover_image: string;
    file_url: string;
}

interface RecentSongsCardProps {
    song: Song;
}

const RecentSongsCard: React.FC<RecentSongsCardProps> = ({ song }) => {
    return (
        <div className="w-40">
            <div>
                <img
                    src={song.cover_image}
                    alt={song.album}
                    className="w-40 h-30 object-cover rounded-lg shadow-md hover:opacity-80 transition"
                />
            </div>
            <div className="mt-3">
                <h3 className="text-sm font-semibold truncate">{song.title}</h3>
                <p className="text-xs text-gray-400 truncate">{song.artist}</p>
            </div>
        </div>
    );
};

export default RecentSongsCard;
