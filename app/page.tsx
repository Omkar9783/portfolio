import Hero from "@/app/components/Hero";
import Projects from "@/app/components/Projects";
import About from "@/app/components/About";
import HomeBlogs from "@/app/components/HomeBlogs";
import GithubActivity from "@/app/components/GithubActivity";
import OpenSource from "@/app/components/OpenSource";
import ResumeSection from "@/app/components/ResumeSection";
import RotatingQuotes from "@/app/components/RotatingQuotes";

function Divider() {
  return <hr className="my-8 border-border/50" />;
}

export default function Home() {
  return (
    <>
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Projects />
      <Divider />
      <GithubActivity />
      <Divider />
      <OpenSource />
      <Divider />
      <HomeBlogs />
      <Divider />
      <RotatingQuotes />
    </>
  );
}
