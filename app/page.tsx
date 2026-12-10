import { SiteHeader } from "@/components/SiteHeader";
import { StatusBar } from "@/components/StatusBar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 pt-6 sm:gap-8 sm:px-12 sm:pt-10"
      >
        <div id="top">
          <Hero />
        </div>
        <Journey />
        <div className="flex flex-wrap items-start gap-6 sm:gap-8">
          <Experience className="min-w-0 flex-[999_1_560px]" />
          <About className="min-w-0 flex-[1_1_320px]" />
        </div>
        <Projects />
        <Skills />
        <Contact />
      </main>
      <StatusBar />
    </>
  );
}
