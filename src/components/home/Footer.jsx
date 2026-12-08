import LegalModal from "../legal/LegalModal.jsx";

// Footer
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <a className="logo [align-items:baseline] [gap:6px] [text-decoration:none] [letter-spacing:-.04em]" href="#top" aria-label="Apex Consulting" style={{ color: "#fff" }}><svg className="apx [height:40px]" style={{ color: "#fff", height: "36px", width: "86px" }}><use href="#apex" /></svg></a>
          <p style={{ marginTop: "10px" }}>Performance marketing for D2C brands since 2019 · Ahmedabad, India</p>
          <p style={{ marginTop: "6px" }}>Also from Apex: <b style={{ color: "#fff" }}>Hook House</b> (UGC + influencer marketing)</p>
          <span className="c">Still scrolling? That's the kind of attention we get for our clients' ads.</span>
        </div>
        <nav aria-label="Footer">
          <a href="https://www.instagram.com/apexconsulting.co/" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.youtube.com/@ecomaditya/featured" target="_blank" rel="noopener">YouTube</a>
          <a href="https://www.linkedin.com/company/apex-consulting-com/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#refunds">Refunds</a>
        </nav>
      </div>
      <LegalModal brand="Apex" />
    </footer>
  );
}
