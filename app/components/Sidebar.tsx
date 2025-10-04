import { Album, Clock, Crown, FolderOpenDot, Heart, HomeIcon, Music, User } from "lucide-react";

const Sidebar = () => {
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

            <div>
                <h4 className="text-lg font-semibold mt-6 px-4">LIBRARY</h4>
                <ul className="mt-2 space-y-2 text-sm px-4">
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><Clock /> Recent</li>
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><Heart /> Liked songs</li>
                    <li className="flex items-center gap-2 hover:bg-gray-800 p-1 rounded-lg hover:translate-x-2"><FolderOpenDot /> Local</li>
                </ul>
            </div>

            <div className="mt-auto bg-gray-700 rounded-lg gap-3 flex items-center p-2 mb-4 m-2 hover:bg-gray-600 cursor-pointer">
                <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
                    alt="Avatar"
                    className="w-10 h-10 rounded-full border-2 border-white"
                />
                <div className="flex gap-1 items-center">
                    <p className="text-sm font-semibold">John Doe</p>
                    <Crown className="text-yellow-500" />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;