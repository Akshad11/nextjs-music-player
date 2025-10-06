import React from 'react'
import { useAuth } from '../context/AuthContext';
import { Song } from '../types/songs';
import RecentSongsCard from './RecentSongsCard';

interface RecentSongProps {
    songs?: Song[];
}

function RecentSong({ songs = [] }: RecentSongProps) {
    const { user, session } = useAuth();

    if (!user) {
        return (
            <div className="min-w-full">
                <p className="text-gray-400">Please log in to see your recently played songs.</p>
            </div>
        );
    }

    return (
        <div className="min-w-full">
            <h2 className="text-2xl font-bold">Recently Played</h2>

            {songs.length === 0 ? (
                <p className="text-gray-400">No recent songs played.</p>
            ) : (
                <div className="p-2">
                    <div className="flex justify-start scrollView py-3 items-center gap-5 w-20 scrollbar-custom">
                        {songs.map((song, index) => (
                            <div
                                key={index}
                            >
                                <RecentSongsCard song={song} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>

    )
}

export default RecentSong