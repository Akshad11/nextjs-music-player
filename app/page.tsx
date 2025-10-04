import Image from "next/image";
import Sidebar from "./components/Sidebar";
import MusicPlayer from "./components/MusicPlayer";

export default function Home() {
  return (
    <div className="min-h-screen dark:bg-black dark:text-white flex">
      <div className="">
        <Sidebar />
      </div>
      <div className="flex-1 h-full p-5 pb-0">
        <MusicPlayer />
      </div>
    </div>
  );
}
