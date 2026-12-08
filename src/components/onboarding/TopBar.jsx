// Top bar: logo, autosave, brand file button, progress
// Same markup as your onboarding page. The brief itself is drawn into these by lib/initOnboarding.js.
export default function TopBar() {
  return (
    <>
      <header className="bar [top:0] [z-index:40] [backdrop-filter:blur(14px)] [-webkit-backdrop-filter:blur(14px)] [border-bottom:1px_solid_var(--line2)]">
        <div className="in">
          <a href="#" id="home" aria-label="Apex Consulting, back to cover"><svg className="apx"><use href="#apex" /></svg></a>
          {' '}
          <span className="vol">Onboarding brief · Vol. 07</span>
          {' '}
          <span className="sp"></span>
          {' '}
          <a className="bar-home [color:rgba(255,255,255,.75)] [text-decoration:none] [white-space:nowrap] [padding:8px_4px] hover:[color:#fff] max700:tw-hidden" href="/">Apex home</a>
          {' '}
          <span className="saved" id="saved"><i></i><span id="savedTxt">autosaves</span></span>
          {' '}
          <button className="fbtn" id="fbtn" type="button">Brand file <span className="num" id="fpct">0%</span></button>
        </div>
        <span className="prog" id="prog"></span>
      </header>
      <div className="strip" id="strip" aria-hidden="true">
      </div>
    </>
  );
}
