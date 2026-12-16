import Programming from "@/components/home/Programming";
import Background from "@/components/home/Background";
import Introduction from "@/components/home/Introduction";
import ProjectGallery from "@/components/home/ProjectGallery";
import Contact from "@/components/home/Contact";

export default function Home() {
  return <>
    <Introduction />
    <ProjectGallery />
    <Background />
    <Programming />
    <Contact />
  </>;
}
