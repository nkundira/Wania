import {
  InstagramIcon,
  MailIcon,
  PencilIcon,
  SnapchatIcon,
  TiktokIcon,
} from "./icons.jsx";

export default function Contact({ profile, canEdit, onEdit }) {
  const { email, socials } = profile;
  const socialLinks = [
    { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: socials.tiktok, label: "TikTok", Icon: TiktokIcon },
    { href: socials.snapchat, label: "Snapchat", Icon: SnapchatIcon },
  ].filter((item) => item.href);

  return (
    <section className="section container" id="contact">
      <div className="contact-panel" data-reveal>
        <div className="contact-panel__glow" aria-hidden="true" />
        <span className="section-heading__eyebrow">Contact</span>
        <h2 className="contact-panel__title">
          Let&apos;s stay <span className="gradient-text">connected</span>.
        </h2>
        <p className="contact-panel__text">
          Follow along, say hello, or reach out — I&apos;d love to hear from you.
        </p>

        <div className="contact-panel__actions">
          {email ? (
            <a href={`mailto:${email}`} className="btn btn--primary">
              <MailIcon />
              {email}
            </a>
          ) : canEdit ? (
            <button type="button" className="btn btn--primary" onClick={onEdit}>
              <PencilIcon />
              Add your contact details
            </button>
          ) : null}
        </div>

        {socialLinks.length > 0 && (
          <div className="contact-panel__socials">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
