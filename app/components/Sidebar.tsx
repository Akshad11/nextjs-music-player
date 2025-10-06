'use client';

import { Album, Clock, Crown, FolderOpenDot, Heart, HomeIcon, LogIn, LogInIcon, LogOut, LogOutIcon, Music, PowerCircle, PowerOff, Upload, User } from "lucide-react";
import { use, useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { supabase } from "@/app/lib/supabaseClient";
import SongUploadModal from "./SongUploadModal";
import { useAuth } from "../context/AuthContext";

interface LoggedInUser {
    id: string;
    Name: string;
    avatar_url?: string;
}

const Sidebar = () => {
    const [showModal, setShowModal] = useState(false);
    const { user, session, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();
    const [userData, setUserData] = useState<LoggedInUser | null>(null);

    useEffect(() => {
        const fetchUserData = async () => {
            if (!user || !session) return;

            const { data, error } = await supabase
                .from("users")
                .select("*")
                .eq("id", user.id)
                .single();

            if (error) {
                console.error("Error fetching profile:", error);
                return;
            }
            setUserData({
                id: data.id,
                Name: data.full_name || "No Name",
                avatar_url: data.avatar_url || "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
            });
        };
        fetchUserData();
    }, [user, session]);

    const handleSongAdd = () => {
        setShowModal(false);
    };
    const handleLogout = async () => {
        await logout();
        setMenuOpen(false);
        router.push("/login");
    };
    return (
        <div className="w-52 h-screen dark:bg-black  border-gray-800 text-white flex flex-col">
            <h2 className="text-2xl font-bold p-4">Music Steamer</h2>

            <div className="mt-2 px-4">
                <h4 className="text-lg font-semibold">DISCOVER</h4>
                <ul className="mt-2 space-y-2 text-sm">
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><HomeIcon /> Home</li>
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><Music /> Genres</li>
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><Album /> Albums</li>
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><User /> Artists</li>
                </ul>
            </div>
            {user && session ? (<div>
                <h4 className="text-lg font-semibold mt-6 px-4">LIBRARY</h4>
                <ul className="mt-2 space-y-2 text-sm px-4">
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"
                        onClick={() => setShowModal(true)}
                    ><Upload /> Upload song</li>

                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><Clock /> Recent</li>
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><Heart /> Liked songs</li>
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><FolderOpenDot /> Local</li>
                </ul>
            </div>) : null}


            <div className="mt-auto bg-gray-700 relative rounded-lg gap-3 flex items-center p-2 mb-4 m-2 hover:bg-gray-600 cursor-pointer"
                onClick={() => {
                    if (!user || !session) router.push("/login");
                    else setMenuOpen(!menuOpen);
                }}
            >
                <img
                    src={userData?.avatar_url || "https://api.dicebear.com/7.x/avataaars/svg?seed=John"}
                    alt="Avatar"
                    className="w-10 h-10 rounded-full border-2 border-white"
                />
                <div className="flex gap-1 items-center">
                    <p className="text-sm font-semibold truncate flex-1">{user ? userData?.Name : "Guest"}</p>
                    <Crown className="text-yellow-500" />
                    {menuOpen && user && session && (
                        <div className="absolute bottom-full left-0 mb-2 w-40 bg-gray-800 rounded shadow-lg z-10">
                            <button
                                className="w-full text-left px-4 py-2 hover:bg-gray-700"
                                onClick={() => router.push("/profile")}
                            >
                                Profile
                            </button>
                            <button
                                className="w-full text-left px-4 py-2 hover:bg-gray-700"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>

            </div>
            {showModal && (
                <SongUploadModal
                    onClose={() => setShowModal(false)}
                />
            )}
        </div>
    );
};

export default Sidebar;