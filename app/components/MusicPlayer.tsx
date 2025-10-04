"use client"

import React from 'react'
import SearchBar from './SearchBar'
import FeaturedSection from './FeaturedSection'
import RecentSong from './RecentSong'
import SongsList from './SongsList'
import { Song } from './RecentSongsCard'
import Carousel from './Carousel'
import MusicController from './MusicController'


function MusicPlayer() {
    const songs = [
        {
            title: "Lost in the Night",
            artist: "Ava Smith",
            album: "Midnight Dreams",
            genre: "Pop",
            duration: "3:42",
            track_number: 1,
            year: 2023,
            cover_image: "https://i.pravatar.cc/300?img=11",
            file_url: "https://example.com/songs/lost-in-the-night.mp3"
        },
        {
            title: "Echoes of You",
            artist: "Liam Carter",
            album: "Fading Lights",
            genre: "Rock",
            duration: "4:15",
            track_number: 2,
            year: 2022,
            cover_image: "https://i.pravatar.cc/300?img=12",
            file_url: "https://example.com/songs/echoes-of-you.mp3"
        },
        {
            title: "Chasing Horizons",
            artist: "Sophia Lee",
            album: "Sky High",
            genre: "Electronic",
            duration: "3:58",
            track_number: 3,
            year: 2023,
            cover_image: "https://i.pravatar.cc/300?img=13",
            file_url: "https://example.com/songs/chasing-horizons.mp3"
        },
        {
            title: "Waves of Time",
            artist: "Noah Evans",
            album: "Ocean Drive",
            genre: "Jazz",
            duration: "5:03",
            track_number: 4,
            year: 2021,
            cover_image: "https://i.pravatar.cc/300?img=14",
            file_url: "https://example.com/songs/waves-of-time.mp3"
        },
        {
            title: "Golden Hour",
            artist: "Mia Johnson",
            album: "Sunset Stories",
            genre: "Acoustic",
            duration: "3:26",
            track_number: 5,
            year: 2023,
            cover_image: "https://i.pravatar.cc/300?img=15",
            file_url: "https://example.com/songs/golden-hour.mp3"
        },
        {
            title: "City Lights",
            artist: "Ethan Brown",
            album: "Urban Vibes",
            genre: "Hip-Hop",
            duration: "4:01",
            track_number: 6,
            year: 2022,
            cover_image: "https://i.pravatar.cc/300?img=16",
            file_url: "https://example.com/songs/city-lights.mp3"
        },
        {
            title: "Falling Stars",
            artist: "Olivia Wilson",
            album: "Night Sky",
            genre: "Pop",
            duration: "3:47",
            track_number: 7,
            year: 2023,
            cover_image: "https://i.pravatar.cc/300?img=17",
            file_url: "https://example.com/songs/falling-stars.mp3"
        },
        {
            title: "Desert Winds",
            artist: "James Taylor",
            album: "Sahara",
            genre: "World",
            duration: "4:28",
            track_number: 8,
            year: 2021,
            cover_image: "https://i.pravatar.cc/300?img=18",
            file_url: "https://example.com/songs/desert-winds.mp3"
        },
        {
            title: "Gravity",
            artist: "Ella Davis",
            album: "Beyond Earth",
            genre: "Electronic",
            duration: "3:55",
            track_number: 9,
            year: 2023,
            cover_image: "https://i.pravatar.cc/300?img=19",
            file_url: "https://example.com/songs/gravity.mp3"
        },
        {
            title: "The Journey",
            artist: "William Harris",
            album: "Road Ahead",
            genre: "Indie",
            duration: "4:12",
            track_number: 10,
            year: 2022,
            cover_image: "https://i.pravatar.cc/300?img=20",
            file_url: "https://example.com/songs/the-journey.mp3"
        }
    ];

    const recentSongs = songs.slice(0, 5);
    const [playingSong, setPlayingSong] = React.useState(songs[0]);

    const handleSongClick = (song: Song) => {
        setPlayingSong(song);
    };

    const [searchQuery, setSearchQuery] = React.useState("");

    const [filteredSongs, setFilteredSongs] = React.useState<Song[]>(songs);

    const handleSearchChange = (query: string) => {
        setSearchQuery(query);
        const filteredSongs = songs.filter((song) =>
            song.title.toLowerCase().includes(query.toLowerCase()) ||
            song.artist.toLowerCase().includes(query.toLowerCase()) ||
            song.album.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredSongs(filteredSongs);
    };

    return (
        <div className='w-full h-full'>
            <div><SearchBar handleChange={handleSearchChange} /></div>
            <div className='h-[80vh] scrollViewY scrollbar-custom'>
                <div className="mt-6 mr-6">
                    <Carousel
                        items={songs.map((song, i) => (
                            <FeaturedSection key={i} song={song} />
                        ))}
                        interval={4000} // 4 seconds
                    />
                </div>
                <div className='mt-6 w-full'>
                    <RecentSong songs={recentSongs} />
                </div>
                <div className=' w-full mb-10'>
                    <SongsList filteredList={filteredSongs} />
                </div>
            </div>
            <div>
                <MusicController songs={songs} />
            </div>
        </div>
    )
}

export default MusicPlayer