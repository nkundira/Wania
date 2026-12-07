import {
  ArrowDownIcon,
  InstagramIcon,
  MailIcon,
  PencilIcon,
  SnapchatIcon,
  TiktokIcon,
} from "./icons.jsx";

export default function Hero({ profile, canEdit, onEdit }) {
  const { name, tagline, socials, email } = profile;
  const socialLinks = [
    { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: socials.tiktok, label: "TikTok", Icon: TiktokIcon },
    { href: socials.snapchat, label: "Snapchat", Icon: SnapchatIcon },
    { href: email ? `mailto:${email}` : "", label: "Email", Icon: MailIcon },
  ].filter((item) => item.href);

  return (
    <section className="hero" id="top">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="hero__inner container">
        <p className="hero__eyebrow">
          <span className="hero__pulse" />
          Hello, I&apos;m {name || "there"}
        </p>

        <h1 className="hero__title">
          My life, in <span className="gradient-text">photos and words</span>.
        </h1>

        {tagline && <p className="hero__tagline">{tagline}</p>}

        <div className="hero__actions">
          <a href="#life" className="btn btn--primary">
            Read my story
          </a>
          {canEdit && (
            <button type="button" className="btn btn--ghost" onClick={onEdit}>
              <PencilIcon />
              Make it yours
            </button>
          )}
        </div>

        {socialLinks.length > 0 && (
          <div className="hero__socials">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        )}
      </div>

      <a href="#life" className="hero__scroll" aria-label="Scroll to my life section">
        <span>Scroll</span>
        <ArrowDownIcon />
      </a>
    </section>
  );
}
