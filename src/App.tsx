import { useCallback, useRef, useState } from "react";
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
import Workflow from "./components/Workflow";
import type { Study } from "./data/site";

export default function App() {
  const [selected, setSelected] = useState<Study | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const openStudy = useCallback((study: Study, button: HTMLButtonElement) => {
    opener.current = button;
    setSelected(study);
  }, []);

  const closeStudy = useCallback(() => {
    setSelected(null);
    opener.current?.focus();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <div className="ambient" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <Manifesto />
        <CapabilityLedger />
        <DirectionIndex />
        <Workflow />
        <Studies onOpen={openStudy} />
        <PromptLab />
        <Install />
        <Limits />
      </main>
      <Footer />
      <Lightbox study={selected} onClose={closeStudy} />
    </>
  );
}
