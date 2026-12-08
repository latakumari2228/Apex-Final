// Revenue tracker that follows the scroll
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function RevenueTracker() {
  return (
    <aside className="trk" id="trk" aria-hidden="true">
      <div className="trk-h">
        <span>Your brand's revenue</span>
        <em>illustrative</em>
      </div>
      <div className="trk-r [align-items:baseline] [gap:6px] [margin-top:4px]">
        <span className="trk-v num [letter-spacing:-.03em]" id="trkV">₹2L</span>
        <span className="trk-u">/ month</span>
        <span className="trk-ph [margin-left:auto] [align-self:center]" id="trkPh">Phase 1</span>
      </div>
      <svg className="trk-s [width:100%] [height:54px] [margin-top:6px]" id="trkS" viewBox="0 0 200 54" preserveAspectRatio="none">
        <path id="trkA" fill="url(#tg)" />
        <path id="trkP" fill="none" stroke="#C6FF3D" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <defs>
          <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C6FF3D" stopOpacity=".28" />
            <stop offset="1" stopColor="#C6FF3D" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="trk-c [margin-top:6px] [min-height:1.3em]" id="trkC">Day 0. Same ads as everyone.</div>
    </aside>
  );
}
