import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Cao Minh Nguyen</p>
        <a href="#intro">Back to the map</a>
      </div>
    </footer>
  );
}
