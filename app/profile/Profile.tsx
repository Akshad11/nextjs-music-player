"use client";

import { useSearchParams } from 'next/navigation';
import React, { useState, ChangeEvent, useEffect } from "react";
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
    const [name, setName] = useState<string>("");
    const [phone, setPhone] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [currentPassword, setCurrentPassword] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const searchParams = useSearchParams();
    const from = searchParams.get("from") || "home";
    const [loading, setLoading] = useState(false);
    const { user, session } = useAuth();
    const [avatar, setAvatar] = useState<string>("https://api.dicebear.com/7.x/avataaars/svg?seed=John");
    const [avatarFile, setAvatarFile] = useState<File | null>(null);

    if (from === "signup") {
        useEffect(() => {
            if (user?.email) {
                setEmail(user.email);
            }
        }, [user]);
    } else {
        useEffect(() => {
            const fetchProfile = async () => {
                if (!user) return;

                const { data, error } = await supabase
                    .from("users")
                    .select("*")
                    .eq("id", user.id)
                    .single();

                if (error) {
                    console.error("Error fetching profile:", error);
                    return;
                }

                if (data) {
                    setName(data.full_name);
                    setEmail(data.email);
                    setPhone(data.phone);
                    setAvatar(data.avatar_url || "https://api.dicebear.com/7.x/avataaars/svg?seed=John");
                }
            };

            fetchProfile();
        }, [user]);
    };
    const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;
        const file = e.target.files[0];
        setAvatar(URL.createObjectURL(file));
        setAvatarFile(file);
    };

    const verifyCurrentPassword = async (email: string, currentPassword: string) => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password: currentPassword,
        });

        if (error) {
            alert("Current password incorrect: " + error.message);
            return false;
        }

        return true;
    };

    const handleSave = async () => {
        setLoading(true);

        if (!await verifyCurrentPassword(email, currentPassword) && from !== "signup") {
            setLoading(false);
            return;
        }
        try {
            const {
                data: { user: supabaseUser },
                error: authError,
            } = await supabase.auth.getUser();

            if (authError || !supabaseUser) {
                alert("Not logged in");
                setLoading(false);
                return;
            }
            //     console.log("User ID:", supabaseUser.id);
            let avatar_url = null;
            if (avatarFile) {
                avatar_url = await uploadAvatar(supabaseUser.id, avatarFile ?? undefined);
                // console.log("Avatar URL:", avatar_url);
            } else {
                avatar_url = avatar;
            }

            const { error: dbError } = await supabase
                .from("users")
                .upsert(
                    {
                        id: supabaseUser.id,
                        email,
                        full_name: name,
                        phone,
                        avatar_url: avatar_url || null,
                    },
                    { onConflict: "id" }
                );

            if (dbError) throw dbError;

            if (password) {
                const { error: pwError } = await supabase.auth.updateUser({
                    password,
                });
                if (pwError) throw pwError;
            }

            alert("Profile saved successfully!");

            window.location.href = "/";
            setCurrentPassword("");
            setPassword("");
            setConfirmPassword("");
        } catch (err) {
            console.error(err);
            let message = "An unknown error occurred";
            if (err instanceof Error) message = err.message;
            alert("Error saving profile: " + message);
        } finally {
            setLoading(false);
        }
    };

    const uploadAvatar = async (userId: string, file?: File) => {
        if (!file) return null;

        const fileExt = file.name.split(".").pop();
        const fileName = `${userId}.${fileExt}`; // use consistent filename if you want to overwrite
        const filePath = `User's Avatars/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from("avatars")
            .upload(filePath, file, { upsert: true }); // replaces old file if exists

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
            .from("avatars")
            .getPublicUrl(filePath);

        return data.publicUrl;
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
            <div className="bg-gray-800 rounded-2xl shadow-xl p-6 flex flex-col md:flex-row gap-8 w-full max-w-4xl">
                <div className="flex flex-col items-center md:w-1/3 border-b md:border-b-0 md:border-r border-gray-700 pb-6 md:pb-0">
                    <img
                        src={avatar}
                        alt="Profile"
                        className="w-32 h-32 rounded-full border-2 border-gray-600 object-cover shadow-md"
                    />
                    <h2 className="text-xl font-bold mt-4">{name}</h2>
                    <p className="text-gray-400">{email}</p>
                    <label className="mt-4 cursor-pointer bg-gray-700 px-4 py-1 rounded-full hover:bg-gray-600 transition">
                        Change Photo
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleAvatarChange}
                        />
                    </label>
                </div>

                <div className="flex-1">
                    {
                        from === "signup" ?
                            <p className="text-2xl font-bold mb-4">Welcome! Create your profile</p>
                            : <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>
                    }
                    <div className="mb-2">
                        <label className="block mb-1 text-gray-300">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-2">
                        <label className="block mb-1 text-gray-300">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Phone */}
                    <div className="mb-2">
                        <label className="block mb-1 text-gray-300">Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Password */}
                    {from !== "signup" && <div className="mb-2">
                        <label className="block mb-1 text-gray-300">Current Password</label>
                        <input
                            type="password"
                            placeholder="Enter current password to make changes"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>}
                    {from !== "signup" && <div className="mb-2">
                        <label className="block mb-1 text-gray-300">New Password</label>
                        <input
                            type="text"
                            placeholder="Leave blank to keep current"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>}

                    {/* Confirm Password */}
                    {(from !== "signup" && password) && <div className="mb-4">
                        <label className="block mb-1 text-gray-300">Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>}
                    {/* Save Button */}
                    <button
                        onClick={handleSave}
                        className="w-full bg-blue-600 mt-3 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg shadow-lg"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
