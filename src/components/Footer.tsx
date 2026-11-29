import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <div className="footer-bar">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} februus · Ngô Võ Công Quyến</span>
        <a className="m-link" href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
