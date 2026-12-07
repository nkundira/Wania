import { useEffect, useState } from "react";
import { defaults } from "../data.js";
import { readImageFile } from "../storage.js";
import { CloseIcon, ImageIcon, PlusIcon, TrashIcon, UploadIcon } from "./icons.jsx";

const MAX_GALLERY = 9;

function splitParagraphs(text) {
  return text
    .split(/\n\s*\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function Editor({ open, content, onClose, onSave }) {
  const [draft, setDraft] = useState(content);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (open) {
      setDraft(content);
      setError("");
      setNotice("");
      setBusy(false);
    }
  }, [open, content]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const setProfile = (key, value) =>
    setDraft((current) => ({ ...current, profile: { ...current.profile, [key]: value } }));

  const setSocial = (key, value) =>
    setDraft((current) => ({
      ...current,
      profile: { ...current.profile, socials: { ...current.profile.socials, [key]: value } },
    }));

  const setLife = (key, value) =>
    setDraft((current) => ({ ...current, life: { ...current.life, [key]: value } }));

  const setStory = (value) => setLife("story", splitParagraphs(value));

  const setSetting = (key, value) =>
    setDraft((current) => ({
      ...current,
      settings: { ...current.settings, [key]: value },
    }));

  const handleLogo = async (event) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const dataUrl = await readImageFile(file, 320, 0.9, "image/png");
      setProfile("logo", dataUrl);
      setNotice("Logo added. Click Save changes to keep it.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handlePortrait = async (event) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const dataUrl = await readImageFile(file, 800, 0.7);
      setLife("portrait", dataUrl);
      setNotice("Photo added. Click Save changes to keep it.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleGallery = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (files.length === 0) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const room = MAX_GALLERY - draft.life.gallery.length;
      const picked = files.slice(0, Math.max(0, room));
      const processed = [];
      for (const file of picked) {
        const dataUrl = await readImageFile(file, 900, 0.68);
        processed.push({ src: dataUrl, caption: "" });
      }
      setDraft((current) => ({
        ...current,
        life: {
          ...current.life,
          gallery: [...current.life.gallery, ...processed].slice(0, MAX_GALLERY),
        },
      }));
      setNotice(
        `${processed.length} photo${processed.length === 1 ? "" : "s"} added. Click Save changes to keep them.`
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const updateCaption = (index, value) =>
    setDraft((current) => ({
      ...current,
      life: {
        ...current.life,
        gallery: current.life.gallery.map((item, i) =>
          i === index ? { ...item, caption: value } : item
        ),
      },
    }));

  const removePhoto = (index) =>
    setDraft((current) => ({
      ...current,
      life: {
        ...current.life,
        gallery: current.life.gallery.filter((_, i) => i !== index),
      },
    }));

  const handleSave = () => {
    const ok = onSave(draft);
    if (!ok) {
      setError("Could not save. Your photos may be too large — try fewer or smaller images.");
    }
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Clear all custom photos and words? This cannot be undone."
    );
    if (!confirmed) return;
    const ok = onSave(defaults);
    if (!ok) {
      setError("Could not reset. Please try again.");
    }
  };

  const handleExport = () => {
    const payload = JSON.stringify(
      { profile: draft.profile, life: draft.life, settings: draft.settings },
      null,
      2
    );
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "content.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setNotice(
      "Downloaded content.json. Place it in the public folder to publish it for visitors."
    );
  };

  if (!open) return null;

  return (
    <div className="editor" role="dialog" aria-modal="true" aria-label="Customize portfolio">
      <button type="button" className="editor__backdrop" aria-label="Close editor" onClick={onClose} />

      <aside className="editor__panel">
        <header className="editor__header">
          <div>
            <h2>Customize</h2>
            <p>Make this page yours. Everything saves in this browser.</p>
          </div>
          <button type="button" className="editor__close" onClick={onClose} aria-label="Close editor">
            <CloseIcon />
          </button>
        </header>

        <div className="editor__body">
          {notice && <div className="editor__notice">{notice}</div>}
          {error && <div className="editor__error">{error}</div>}

          <section className="editor__section">
            <h3>Your details</h3>
            <label className="field">
              <span>Name</span>
              <input
                type="text"
                value={draft.profile.name}
                onChange={(event) => setProfile("name", event.target.value)}
                placeholder="Your name"
              />
            </label>
            <label className="field">
              <span>Tagline</span>
              <textarea
                rows={2}
                value={draft.profile.tagline}
                onChange={(event) => setProfile("tagline", event.target.value)}
                placeholder="A short line about you"
              />
            </label>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={draft.profile.email}
                onChange={(event) => setProfile("email", event.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <div className="field-row">
              <label className="field">
                <span>Instagram</span>
                <input
                  type="url"
                  value={draft.profile.socials.instagram}
                  onChange={(event) => setSocial("instagram", event.target.value)}
                  placeholder="https://instagram.com/..."
                />
              </label>
              <label className="field">
                <span>TikTok</span>
                <input
                  type="url"
                  value={draft.profile.socials.tiktok}
                  onChange={(event) => setSocial("tiktok", event.target.value)}
                  placeholder="https://tiktok.com/@..."
                />
              </label>
            </div>
            <label className="field">
              <span>Snapchat</span>
              <input
                type="url"
                value={draft.profile.socials.snapchat}
                onChange={(event) => setSocial("snapchat", event.target.value)}
                placeholder="https://snapchat.com/add/..."
              />
            </label>
          </section>

          <section className="editor__section">
            <h3>Page access</h3>
            <button
              type="button"
              className="access-toggle"
              aria-pressed={draft.settings.readOnly === false}
              onClick={() => setSetting("readOnly", draft.settings.readOnly === false)}
            >
              <span className="access-toggle__info">
                <strong>
                  {draft.settings.readOnly === false ? "Anyone can edit" : "Read only"}
                </strong>
                <span>
                  {draft.settings.readOnly === false
                    ? "Visitors can customize their own copy in this browser."
                    : "Visitors can look at the photos and words, but nothing else."}
                </span>
              </span>
              <span
                className={`switch ${draft.settings.readOnly === false ? "switch--on" : ""}`}
                aria-hidden="true"
              >
                <span className="switch__knob" />
              </span>
            </button>
            <p className="editor__hint">
              Read only is recommended. Export content.json after saving to apply this for
              visitors.
            </p>
          </section>

          <section className="editor__section">
            <h3>Logo</h3>
            <div className="photo-editor">
              <div className="photo-editor__preview photo-editor__preview--logo">
                {draft.profile.logo ? (
                  <img src={draft.profile.logo} alt="" />
                ) : (
                  <span className="photo-editor__monogram">
                    {(draft.profile.name || "S").charAt(0)}
                  </span>
                )}
              </div>
              <div className="photo-editor__actions">
                <label className="file-btn btn btn--ghost btn--sm">
                  <UploadIcon />
                  {draft.profile.logo ? "Change logo" : "Upload logo"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                    className="file-btn__input"
                    onChange={handleLogo}
                    disabled={busy}
                  />
                </label>
                {draft.profile.logo && (
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setProfile("logo", "")}
                  >
                    <TrashIcon />
                    Remove
                  </button>
                )}
              </div>
            </div>
            <p className="editor__hint">Shown in the top corner and as the browser tab icon.</p>
          </section>

          <section className="editor__section">
            <h3>Photo</h3>
            <div className="photo-editor">
              <div className="photo-editor__preview">
                {draft.life.portrait ? (
                  <img src={draft.life.portrait} alt="" />
                ) : (
                  <ImageIcon />
                )}
              </div>
              <div className="photo-editor__actions">
                <label className="file-btn btn btn--ghost btn--sm">
                  <UploadIcon />
                  {draft.life.portrait ? "Change photo" : "Upload photo"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="file-btn__input"
                    onChange={handlePortrait}
                    disabled={busy}
                  />
                </label>
                {draft.life.portrait && (
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setLife("portrait", "")}
                  >
                    <TrashIcon />
                    Remove
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className="editor__section">
            <h3>Your life &amp; story</h3>
            <label className="field">
              <span>Intro</span>
              <textarea
                rows={2}
                value={draft.life.intro}
                onChange={(event) => setLife("intro", event.target.value)}
                placeholder="One line that introduces you"
              />
            </label>
            <label className="field">
              <span>Your story (separate paragraphs with a blank line)</span>
              <textarea
                rows={7}
                value={draft.life.story.join("\n\n")}
                onChange={(event) => setStory(event.target.value)}
                placeholder="Tell your story in your own words..."
              />
            </label>
            <label className="field">
              <span>Favourite quote</span>
              <input
                type="text"
                value={draft.life.quote}
                onChange={(event) => setLife("quote", event.target.value)}
                placeholder="Something you live by"
              />
            </label>
          </section>

          <section className="editor__section">
            <h3>Photo gallery</h3>
            <div className="gallery-editor">
              {draft.life.gallery.map((item, index) => (
                <div className="gallery-editor__item" key={index}>
                  <div className="gallery-editor__image">
                    <img src={item.src} alt="" />
                    <button
                      type="button"
                      className="gallery-editor__remove"
                      onClick={() => removePhoto(index)}
                      aria-label="Remove photo"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.caption}
                    onChange={(event) => updateCaption(index, event.target.value)}
                    placeholder="Caption"
                  />
                </div>
              ))}
              {draft.life.gallery.length < MAX_GALLERY && (
                <label className="gallery-editor__add">
                  <PlusIcon />
                  <span>Add photos</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    multiple
                    className="file-btn__input"
                    onChange={handleGallery}
                    disabled={busy}
                  />
                </label>
              )}
            </div>
            <p className="editor__hint">
              Up to {MAX_GALLERY} photos. They are stored only in this browser.
            </p>
          </section>
        </div>

        <footer className="editor__footer">
          <div className="editor__footer-left">
            <button type="button" className="editor__reset" onClick={handleReset}>
              Reset
            </button>
            <button type="button" className="editor__export" onClick={handleExport}>
              Export
            </button>
          </div>
          <div className="editor__footer-actions">
            <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={handleSave}
              disabled={busy}
            >
              {busy ? "Working..." : "Save changes"}
            </button>
          </div>
        </footer>

        {busy && <div className="editor__busy">Processing photos...</div>}
      </aside>
    </div>
  );
}
