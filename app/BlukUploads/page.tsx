"use client";

import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import * as mm from "music-metadata-browser";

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
    uploaded_by: string;
}
const BulkUpload: React.FC = () => {
    const [files, setFiles] = useState<File[]>([]);
    const [uploading, setUploading] = useState(false);
    const [failedFiles, setFailedFiles] = useState<{ name: string; error: string }[]>([]);
    const [progress, setProgress] = useState({ uploaded: 0, total: 0 });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        setFiles(Array.from(e.target.files));
        setProgress({ uploaded: 0, total: e.target.files.length });
    };

    const uploadSong = async (file: File) => {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}_${file.name}`;
        const filePath = `All Songs/${fileName}`;

        const { error } = await supabase.storage
            .from("Songs")
            .upload(filePath, file, { upsert: true });

        if (error) {
            return { success: false, error: error.message };
        }

        const { data } = supabase.storage.from("Songs").getPublicUrl(filePath);
        return { success: true, publicUrl: data.publicUrl };
    };

    const handleUploadAll = async () => {
        if (files.length === 0) return alert("No files selected!");
        setUploading(true);
        setFailedFiles([]);
        setProgress({ uploaded: 0, total: files.length });

        for (const file of files) {
            try {
                // Extract metadata
                const metadata = await mm.parseBlob(file);
                const title = metadata.common.title || file.name;
                const artist = metadata.common.artist || "Unknown";
                const album = metadata.common.album || "Unknown";
                const genre = metadata.common.genre?.[0] || "Unknown";
                const track_number = metadata.common.track.no || 1;
                const year = metadata.common.year || new Date().getFullYear();
                const durationSec = metadata.format.duration || 0;
                const duration = `${Math.floor(durationSec / 60)}:${Math.floor(durationSec % 60)
                    .toString()
                    .padStart(2, "0")}`;

                // Extract cover art
                let cover_image = "";
                if (metadata.common.picture && metadata.common.picture.length > 0) {
                    const pic = metadata.common.picture[0];
                    const blob = new Blob([new Uint8Array(pic.data)], { type: pic.format });
                    const coverUpload = await supabase.storage
                        .from("Songs")
                        .upload(`Covers/${Date.now()}_${file.name}.png`, blob, { upsert: true });
                    if (!coverUpload.error) {
                        const { data } = supabase.storage.from("Songs").getPublicUrl(coverUpload.data.path);
                        cover_image = data.publicUrl;
                    }
                }

                // Upload file
                const result = await uploadSong(file);
                if (!result || !result.success) {
                    setFailedFiles((prev) => [...prev, { name: file.name, error: result?.error || "Unknown error" }]);
                    setProgress((prev) => ({ ...prev, uploaded: prev.uploaded + 1 }));
                    continue;
                }

                // Insert into DB
                const { error } = await supabase.from("songs").insert([
                    {
                        title,
                        artist,
                        album,
                        genre,
                        duration,
                        track_number,
                        year,
                        cover_image,
                        file_url: result.publicUrl,
                        uploaded_by: "d69c83cf-1183-4226-b745-7ed4b9818ee0",
                    },
                ]);

                if (error) {
                    setFailedFiles((prev) => [...prev, { name: file.name, error: error.message }]);
                }
            } catch (err: any) {
                setFailedFiles((prev) => [...prev, { name: file.name, error: err.message }]);
            }

            setProgress((prev) => ({ ...prev, uploaded: prev.uploaded + 1 }));
        }

        setUploading(false);
        alert("Upload complete!");
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="bg-gray-800 rounded-lg p-6 w-full max-w-lg flex flex-col gap-4">
                <h2 className="text-xl font-bold text-white text-center">Bulk Upload Songs</h2>
                <input type="file" multiple accept=".mp3,.wav,.flac" onChange={handleFileChange} className="text-gray-200" />
                <button
                    disabled={uploading}
                    onClick={handleUploadAll}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
                >
                    {uploading ? `Uploading ${progress.uploaded} / ${progress.total}` : "Upload All Songs"}
                </button>

                {files.length > 0 && <p className="text-gray-300">{files.length} file(s) selected</p>}
                {failedFiles.length > 0 && (
                    <div className="bg-red-800 text-red-200 p-2 rounded mt-2">
                        <h3 className="font-semibold mb-1">Failed Uploads:</h3>
                        <ul className="list-disc list-inside">
                            {failedFiles.map((f, idx) => (
                                <li key={idx}>
                                    {f.name} - {f.error}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BulkUpload;
