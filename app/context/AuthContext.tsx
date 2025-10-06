"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "../../app/lib/supabaseClient";

interface AuthContextType {
    user: User | null;
    session: Session | null;
    loginWithEmail: (email: string, password: string) => Promise<void>;
    loginWithOAuth: (provider: "google" | "github") => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);

    useEffect(() => {
        // Get initial session on mount
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session ?? null);
            setUser(data.session?.user ?? null);
        });

        // Listen for auth state changes
        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    // Email/password login
    const loginWithEmail = async (email: string, password: string) => {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
    };

    // OAuth login (Google, GitHub)
    const loginWithOAuth = async (provider: "google" | "github") => {
        const { error } = await supabase.auth.signInWithOAuth({ provider });
        if (error) throw error;
    };

    // Logout
    const logout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        setUser(null);
        setSession(null);
    };

    // Refresh user info manually if needed
    const refreshUser = async () => {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;
        setUser(data.user);
    };

    return (
        <AuthContext.Provider value={{ user, session, loginWithEmail, loginWithOAuth, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used inside AuthProvider");
    return context;
};
