import "./footer.css";
import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Cao Minh Nguyen</p>
        <a className="to-top" href="#intro" aria-label="Back to top" title="Back to top"><FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
