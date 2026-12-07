import { useCallback, useEffect, useState } from "react";
import { defaults } from "./data.js";
import { loadPortfolio, mergeContent, readSaved, savePortfolio } from "./storage.js";
import { useRevealOnScroll } from "./useRevealOnScroll.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Life from "./components/Life.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Editor from "./components/Editor.jsx";

export default function App() {
  const [forceEdit] = useState(
    () => new URLSearchParams(window.location.search).has("edit")
  );
  const [content, setContent] = useState(loadPortfolio);
  const [editorOpen, setEditorOpen] = useState(false);
  const canEdit = forceEdit || content.settings.readOnly === false;

  useRevealOnScroll();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}content.json`, {
          cache: "no-store",
        });
        if (!response.ok) return;
        const shared = await response.json();
        if (!cancelled) {
          setContent(mergeContent(mergeContent(defaults, shared), readSaved()));
        }
      } catch (error) {
        /* no published content yet */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const logo = content.profile.logo;
    const existing = document.querySelector('link[rel="icon"]');
    if (!logo) {
      if (existing) existing.remove();
      return;
    }
    const link = existing || document.createElement("link");
    link.rel = "icon";
    link.href = logo;
    if (!existing) document.head.appendChild(link);
  }, [content.profile.logo]);

  const openEditor = useCallback(() => setEditorOpen(true), []);
  const closeEditor = useCallback(() => setEditorOpen(false), []);

  const handleSave = (next) => {
    const ok = savePortfolio(next);
    if (ok) {
      setContent(next);
      setEditorOpen(false);
    }
    return ok;
  };

  return (
    <div className="app">
      <Navbar
        name={content.profile.name}
        logo={content.profile.logo}
        canEdit={canEdit}
        onEdit={openEditor}
      />
      <main>
        <Hero profile={content.profile} canEdit={canEdit} onEdit={openEditor} />
        <Life life={content.life} name={content.profile.name} canEdit={canEdit} onEdit={openEditor} />
        <Contact profile={content.profile} canEdit={canEdit} onEdit={openEditor} />
      </main>
      <Footer name={content.profile.name} />
      {canEdit && (
        <Editor
          open={editorOpen}
          content={content}
          onClose={closeEditor}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
