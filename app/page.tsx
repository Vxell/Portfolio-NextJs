import Image from "next/image";
import Hero from "./components/hero/hero";
import Sideproject from "./components/sideproject/sideproject";
import Experience from "./components/experience/experience";

export default function Home() {
  return (
    <div className="min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
       <Hero/>
       <Experience/>
       <Sideproject/>
    </div>
  );
}
