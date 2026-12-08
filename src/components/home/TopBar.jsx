// Top Bar
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function TopBar() {
  return (
    <span className="trkm [align-items:center] [gap:10px] [border:1px_solid_rgba(198,255,61,.3)] [white-space:nowrap] max700:[gap:6px] tw-fixed [z-index:46] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] [opacity:0] [transform:translateY(-14px)] [pointer-events:none] [transition:opacity_.4s,transform_.45s_cubic-bezier(.2,.7,.2,1),box-shadow_.3s]" id="trkPill" aria-hidden="true"><span className="tl1">Your brand</span><span className="num [letter-spacing:-.02em]" id="trkM">₹2L/mo ↑</span><svg className="tsp" viewBox="0 0 200 54" preserveAspectRatio="none"><path id="trkMP" fill="none" stroke="#C6FF3D" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" /></svg><span className="tph" id="trkMPh">Phase 1</span></span>
  );
}
