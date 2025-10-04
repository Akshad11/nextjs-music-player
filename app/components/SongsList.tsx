import React from 'react'
import SongCard from './SongCard'
import { Song } from './RecentSongsCard';

interface SongListProps {
    filteredList?: Song[];
}

function SongsList({ filteredList }: SongListProps) {

    const songs: Song[] = filteredList ? filteredList : [];
    return (
        <div>
            <h2 className="text-2xl font-bold">Songs List</h2>
            {songs.length > 0 ? (
                <div>
                    {songs.map((song, index) => (
                        <SongCard key={index} song={song} />
                    ))}
                </div>
            ) : (
                <p>No songs found.</p>
            )}
        </div>
    )
}

export default SongsList