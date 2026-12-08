// Brand file panel (summary of answers)
// Same markup as your onboarding page. The brief itself is drawn into these by lib/initOnboarding.js.
export default function BrandFile() {
  return (
    <aside className="file" id="file" aria-label="Your brand file">
      <div className="lh">
        <svg className="apx" style={{ "--ape": "#1C5DC9", "--xm": "#0B0D12" }}><use href="#apex" /></svg>
        <span>Brand file · Vol. 07<br /><span id="fdate"></span></span>
        <button className="fx" id="fx" type="button" aria-label="Close brand file">×</button>
      </div>
      <div id="fbody">
      </div>
    </aside>
  );
}
