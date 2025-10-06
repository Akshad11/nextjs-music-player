import React from 'react'
import SongCard from './SongCard';
import { Song } from '../types/songs';


interface SongListProps {
    filteredList?: Song[];
    onSongClick: (song: Song) => void;
}

function SongsList({ filteredList, onSongClick }: SongListProps) {

    const songs: Song[] = filteredList ? filteredList : [];
    return (
        <div>
            <h2 className="text-2xl font-bold">Songs List</h2>
            {songs.length > 0 ? (
                <div>
                    {songs.map((song, index) => (
                        <SongCard key={index} song={song} onSongClick={() => onSongClick(song)} />
                    ))}
                </div>
            ) : (
                <p>No songs found.</p>
            )}
        </div>
    )
}

export default SongsList