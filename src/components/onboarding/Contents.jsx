// Left rail: chapter list and progress meter
// Same markup as your onboarding page. The brief itself is drawn into these by lib/initOnboarding.js.
export default function Contents() {
  return (
    <nav className="rail [top:96px] max860:tw-hidden" aria-label="Contents">
      <h4>Contents</h4>
      <div id="toc">
      </div>
      <div className="meter">
        <i id="meter">
        </i>
      </div>
      <div className="mlab">
        <span>Brief complete</span>
        <span className="num" id="mpct">0%</span>
      </div>
    </nav>
  );
}
