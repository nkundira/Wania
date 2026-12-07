import { defaults } from "./data.js";

const STORAGE_KEY = "shamssi-portfolio-content";

export function mergeContent(base, source) {
  if (!source) return base;
  return {
    profile: {
      ...base.profile,
      ...source.profile,
      socials: { ...base.profile.socials, ...(source.profile && source.profile.socials) },
    },
    life: { ...base.life, ...source.life },
    settings: { ...base.settings, ...source.settings },
  };
}

export function readSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

export function loadPortfolio() {
  return mergeContent(defaults, readSaved());
}

export function savePortfolio(content) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: content.profile,
        life: content.life,
        settings: content.settings,
      })
    );
    return true;
  } catch (error) {
    return false;
  }
}

export function clearPortfolio() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* ignore */
  }
}

export function readImageFile(file, maxWidth = 1000, quality = 0.72, outputType = "image/jpeg") {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please choose an image file (JPG, PNG, WebP, or GIF)."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () =>
        reject(
          new Error(
            "That image could not be opened. Try a JPG, PNG, or WebP file instead."
          )
        );
      image.onload = () => {
        const ratio = Math.min(1, maxWidth / image.width);
        const width = Math.round(image.width * ratio);
        const height = Math.round(image.height * ratio);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL(outputType, quality));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
