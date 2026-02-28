import Image from "next/image";
import Hero from "./Components/Hero";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full ml-60  flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
      <Hero/> 
      </main>
    </div>
  );
}
