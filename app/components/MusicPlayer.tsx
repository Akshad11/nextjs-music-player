"use client"

import React, { use, useEffect, useState } from 'react'
import SearchBar from './SearchBar'
import FeaturedSection from './FeaturedSection'
import Carousel from './Carousel'
import MusicController from './MusicController'
import { useAuth } from '../context/AuthContext'
import RecentSong from './RecentSong'
import SongsList from './SongsList'
import { Song } from '../types/songs'


function MusicPlayer() {

    const emptySong: Song = {
        id: "",
        title: "No song selected",
        artist: "",
        album: "",
        genre: "",
        duration: "0:00",
        track_number: 0,
        year: 0,
        cover_image: "",
        file_url: "",
        uploaded_by: "",
        updated_at: "",
        created_at: "",
    };

    const [songs, setSongs] = React.useState<Song[]>([]);
    const [playingSong, setPlayingSong] = React.useState<Song>(emptySong);
    const [searchQuery, setSearchQuery] = React.useState("");
    const [filteredSongs, setFilteredSongs] = React.useState<Song[]>([]);
    const [newReleases, setNewReleases] = React.useState<Song[]>([]);
    const { user, session } = useAuth();
    const [liked, setLiked] = useState(false);
    const [shuffle, setShuffle] = useState(false);
    const [repeat, setRepeat] = useState(false);
    const [queue, setQueue] = useState<Song[]>([]);
    const [previousQueue, setPreviousQueue] = useState<Song[]>([]);


    useEffect(() => {
        const fetchSongs = async () => {
            try {
                const response = await fetch("/api/songs");
                if (!response.ok) throw new Error("Failed to fetch songs");
                const data: Song[] = await response.json();
                console.log("Fetched songs");
                setSongs(data);
                setFilteredSongs(data);
                setPlayingSong(data[0] ?? null);
                handleNewReleases(data);
                setPlayingSong(emptySong);
            } catch (error) {
                console.error("Error fetching songs:", error);
            }
        };
        fetchSongs();
    }, []);

    const handleNewReleases = (AllSongs: Song[]) => {
        const sorted = [...AllSongs].sort((a, b) => {
            const dateA = new Date(a.updated_at).getTime();
            const dateB = new Date(b.updated_at).getTime();
            return dateB - dateA;
        });

        const latestSeven = sorted.slice(0, 7);

        setNewReleases(latestSeven);
    };

    const handleSearchChange = (query: string) => {
        setSearchQuery(query);
        const filtered = songs.filter(
            (song) =>
                song.title.toLowerCase().includes(query.toLowerCase()) ||
                song.artist.toLowerCase().includes(query.toLowerCase()) ||
                song.album.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredSongs(filtered);
    };

    const recentSongs = songs.slice(0, 5);

    if (songs.length === 0) {
        return <div className="flex justify-center items-center h-screen">Loading songs...</div>;
    }


    const handleSongClick = (song: Song) => {
        setPlayingSong(song);

        if (repeat) {
            setQueue([song, ...queue]);
            return;
        }

        if (shuffle) {
            const remainingSongs = songs.filter(s => s.id !== song.id);
            setQueue(remainingSongs.sort(() => Math.random() - 0.5));
        } else {
            const currentIndex = songs.findIndex(s => s.id === song.id);
            const nextSongs = songs.slice(currentIndex + 1);
            const previousSongs = songs.slice(0, currentIndex);
            setQueue(nextSongs);
            setPreviousQueue(previousSongs.reverse());
        }
    };

    const skipNext = () => {
        if (queue.length === 0) return;

        const nextSong = queue[0];
        setPlayingSong(nextSong);
        setPreviousQueue(prev => [playingSong, ...prev]);
        setQueue(prev => prev.slice(1));

    };

    const skipBack = () => {
        if (previousQueue.length === 0) return;
        const prevSong = previousQueue[0];
        setPlayingSong(prevSong);
        setQueue(prev => [playingSong, ...prev]);
        setPreviousQueue(prev => prev.slice(1));

    };



    const toggleLike = () => setLiked(!liked);
    const toggleShuffle = () => setShuffle(!shuffle);
    const toggleRepeat = () => setRepeat(!repeat);

    return (
        <div className="w-full h-full">
            <SearchBar handleChange={handleSearchChange} />
            <div className="h-[80vh] scrollViewY scrollbar-custom">
                <div className="mr-6">
                    <Carousel
                        items={newReleases.map((song, i) => (
                            <FeaturedSection key={i} song={song} />
                        ))}
                        interval={4000}
                    />
                </div>
                <div className="mt-6 w-full">
                    <RecentSong songs={recentSongs} />
                </div>
                <div className="w-full mb-10">
                    <SongsList filteredList={filteredSongs} onSongClick={handleSongClick} />
                </div>
            </div>
            <MusicController song={playingSong ?? undefined}
                liked={liked}
                onToggleLike={toggleLike}
                shuffle={shuffle}
                onToggleShuffle={toggleShuffle}
                repeat={repeat}
                onToggleRepeat={toggleRepeat}
                onNext={skipNext}
                onPrevious={skipBack}
            />
        </div>
    );
}

export default MusicPlayer