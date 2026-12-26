import { useCallback, useEffect, useRef, useState } from "react";
import CapabilityLedger from "./components/CapabilityLedger";
import DirectionIndex from "./components/DirectionIndex";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Install from "./components/Install";
import Lightbox from "./components/Lightbox";
import Limits from "./components/Limits";
import Manifesto from "./components/Manifesto";
import Nav from "./components/Nav";
import PromptLab from "./components/PromptLab";
import Studies from "./components/Studies";
import StudyModal from "./components/StudyModal";
import Workflow from "./components/Workflow";
import { exampleStudyById, type ExampleStudy } from "./data/examples";
import type { ShowcaseFrame } from "./data/site";
import type { IslandLook, RenderPass } from "./three/island";

const PASS_THEME_COLOR: Record<RenderPass, string> = {
  studio: "#f2f1ec",
  clay: "#e9e3d9",
  wire: "#071324",
};

export default function App() {
  const [pass, setPass] = useState<RenderPass>("studio");
  const [heroLook, setHeroLook] = useState<IslandLook>("dusk");
  const [selectedStudy, setSelectedStudy] = useState<ExampleStudy | null>(null);
  const [lightboxFrames, setLightboxFrames] = useState<ShowcaseFrame[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.dataset.pass = pass;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", PASS_THEME_COLOR[pass]);
  }, [pass]);

  const openStudy = useCallback((study: ExampleStudy, button: HTMLElement) => {
    opener.current = button;
    setSelectedStudy(study);
  }, []);

  const openStudyById = useCallback((studyId: string) => {
    const study = exampleStudyById.get(studyId);
    if (!study) return;
    opener.current = document.activeElement as HTMLElement | null;
    setSelectedStudy(study);
  }, []);

  const closeStudy = useCallback(() => {
    setSelectedStudy(null);
    opener.current?.focus();
  }, []);

  const openFrame = useCallback((frames: ShowcaseFrame[], index: number, button: HTMLElement) => {
    opener.current = button;
    setLightboxFrames(frames);
    setLightboxIndex(index);
  }, []);

  const closeFrame = useCallback(() => {
    setLightboxIndex(null);
    opener.current?.focus();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <Nav pass={pass} onPassChange={setPass} heroLook={heroLook} />
      <main id="main">
        <Hero pass={pass} onPassChange={setPass} look={heroLook} onLookChange={setHeroLook} />
        <Manifesto />
        <CapabilityLedger />
        <DirectionIndex onOpenStudy={openStudyById} />
        <Workflow />
        <Studies onOpenStudy={openStudy} onOpenFrame={openFrame} />
        <PromptLab />
        <Install />
        <Limits />
      </main>
      <Footer />
      <StudyModal study={selectedStudy} onClose={closeStudy} />
      <Lightbox
        frames={lightboxFrames}
        index={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={closeFrame}
      />
    </>
  );
}
