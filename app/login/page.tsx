"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabaseClient";

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!email || !password) return alert("Please fill all fields!");
        if (!isLogin && password !== confirmPassword) return alert("Passwords do not match!");
        setLoading(true);

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) alert(error.message);
                else {
                    alert("Logged in!");
                    window.location.href = "/";
                }
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${window.location.origin}/profile?from=signup`
                    }
                });
                if (error) {
                    alert(error.message);
                } else {
                    alert(
                        "Sign up successful! Check your email and confirm your account to proceed."
                    );
                }
            }
        } catch (err) {
            console.error(err);
            alert("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-700 via-pink-600 to-red-500 p-4">
            <div className="bg-gray-900 text-white p-8 rounded-xl shadow-2xl w-full max-w-md relative">
                <div className="flex justify-center mb-6">
                    <div className="flex bg-gray-800 rounded-full p-1">
                        <button
                            className={`px-4 py-1 rounded-full transition-colors ${isLogin ? "bg-purple-600 text-white" : "text-gray-400"
                                }`}
                            onClick={() => setIsLogin(true)}
                        >
                            Login
                        </button>
                        <button
                            className={`px-4 py-1 rounded-full transition-colors ${!isLogin ? "bg-purple-600 text-white" : "text-gray-400"
                                }`}
                            onClick={() => setIsLogin(false)}
                        >
                            Sign Up
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    {!isLogin && (
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    )}

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="bg-purple-600 hover:bg-purple-700 transition-colors p-3 rounded text-white font-semibold"
                    >
                        {loading ? "Loading..." : isLogin ? "Login" : "Sign Up"}
                    </button>
                </div>

                <div className="mt-4 text-center text-gray-400 text-sm">
                    {isLogin ? (
                        <p>
                            Don't have an account?{" "}
                            <span
                                className="text-purple-500 cursor-pointer hover:underline"
                                onClick={() => setIsLogin(false)}
                            >
                                Sign Up
                            </span>
                        </p>
                    ) : (
                        <p>
                            Already have an account?{" "}
                            <span
                                className="text-purple-500 cursor-pointer hover:underline"
                                onClick={() => setIsLogin(true)}
                            >
                                Login
                            </span>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
