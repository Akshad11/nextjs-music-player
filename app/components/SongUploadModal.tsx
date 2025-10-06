"use client";

import React, { useState } from "react";
import * as mm from "music-metadata-browser";
import { supabase } from "../lib/supabaseClient";
import { Song } from "../types/songs";

export default function SongUploadModal({ onClose }: { onClose: () => void }) {
    const [song, setSong] = useState<Song | null>(null);
    const [file, setFile] = useState<File | null>(null);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            const metadata = await mm.parseBlob(file);

            const duration = metadata.format.duration
                ? `${Math.floor(metadata.format.duration / 60)}:${Math.floor(metadata.format.duration % 60)
                    .toString()
                    .padStart(2, "0")}`
                : "Unknown";

            const cover = metadata.common.picture?.[0];
            const coverUrl = cover
                ? URL.createObjectURL(new Blob([new Uint8Array(cover.data)], { type: cover.format }))
                : "";

            const songData: Song = {
                title: metadata.common.title || file.name,
                artist: metadata.common.artist || "Unknown Artist",
                album: metadata.common.album || "Unknown Album",
                genre: metadata.common.genre?.[0] || "Unknown",
                duration,
                track_number: metadata.common.track.no || 0,
                year: metadata.common.year || 0,
                cover_image: coverUrl,
                file_url: URL.createObjectURL(file),
                id: '0',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                uploaded_by: 'user',
            };
            console.log("Extracted Metadata:", songData);
            setSong(songData);
            setFile(file);
        } catch (error) {
            console.error("Error reading metadata:", error);
        }
    };

    const handleSaveToDatabase = async (song: Song) => {
        if (!song) return;
        const fileUrl = file ? await uploadSong(file) : null;
        if (!fileUrl) return;

        const { data, error } = await supabase.from("songs").insert([
            {
                title: song.title,
                artist: song.artist,
                album: song.album,
                genre: song.genre,
                duration: song.duration,
                track_number: song.track_number,
                year: song.year,
                cover_image: song.cover_image,
                file_url: fileUrl,
            },
        ]);

        if (error) {
            console.error("Error saving to database:", error);
            alert("Failed to save song to database");
        } else {
            alert("Song uploaded successfully!");
            onClose();
        }
    };

    const uploadSong = async (file: File) => {
        if (!file) return;
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}.${fileExt}`;
        const filePath = `All Songs/${fileName}`;

        const { error } = await supabase.storage
            .from('Songs')
            .upload(filePath, file, { upsert: true });

        if (error) {
            console.error('Upload error:', error.message);
            alert('Failed to upload file');
            return;
        }
        const { data } = await supabase.storage.from('Songs').getPublicUrl(filePath);
        return data.publicUrl;
    }

    return (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                w-[400px] bg-gray-900 flex items-center justify-center z-50 rounded-lg">
            <div className="  p-6 shadow-lg w-8/9">
                <h2 className="text-xl font-bold mb-4">Upload Song</h2>
                <input
                    type="file"
                    accept="audio/*"
                    onChange={handleFileUpload}
                    className="mb-4"
                />

                {song && (
                    <div className="space-y-2">
                        {song.cover_image && <img src={song.cover_image} alt="cover" className="w-50 h-30 rounded-md" />}
                        <p><b>Title:</b> {song.title}</p>
                        <p><b>Artist:</b> {song.artist}</p>
                        <p><b>Album:</b> {song.album}</p>
                        <p><b>Genre:</b> {song.genre}</p>
                        <p><b>Duration:</b> {song.duration}</p>
                        <p><b>Track:</b> {song.track_number}</p>
                        <p><b>Year:</b> {song.year}</p>
                    </div>
                )}

                <div className="flex justify-between mt-4 gap-2">
                    <button
                        onClick={() => handleSaveToDatabase(song!)}
                        className="px-4 py-2 bg-blue-600 rounded-md hover:bg-gray-400"
                    >
                        Upload
                    </button>
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
