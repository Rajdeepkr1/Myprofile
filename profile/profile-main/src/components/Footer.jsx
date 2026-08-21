export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="wrap footer" role="contentinfo" style={{ marginTop: 12, textAlign: 'center' }}>
      <div>© <span id="year">{year}</span> Rajdeep Kumar</div>
    </footer>
  );
}
