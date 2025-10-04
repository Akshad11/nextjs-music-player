import React from 'react'
import { Song } from './RecentSongsCard'

interface FeaturedSectionProps {
    song?: Song;
}

function FeaturedSection({ song }: FeaturedSectionProps) {
    return (
        <div
            className="mt-4 p-6 rounded-lg flex flex-col gap-4 bg-cover bg-center text-white"
            style={{ backgroundImage: song ? `url(${song.cover_image})` : "url('https://plus.unsplash.com/premium_photo-1755004629105-8bdc576afe39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
        >
            <h2 className="text-2xl font-bold drop-shadow-lg">New Releases</h2>
            <div className="rounded-lg flex flex-col items-start">
                <h1 className="text-xl font-semibold drop-shadow-lg">{song?.title}</h1>
                <button className="mt-2 bg-blue-500 hover:bg-blue-600 text-white py-1 px-4 rounded">
                    Play
                </button>
            </div>
        </div>
    )
}

export default FeaturedSection
