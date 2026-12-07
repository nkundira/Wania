export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer container">
      <p>
        © {year} {name}. Designed &amp; built with care.
      </p>
      <a href="#top">Back to top</a>
    </footer>
  );
}
