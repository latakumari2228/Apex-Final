// Creative Archive
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function CreativeArchive() {
  return (
    <>
      <section className="band dark crea" id="creatives">
        <div className="wrap">
          <div className="lab [align-items:center] [gap:12px] [margin-bottom:22px] max700:[margin-bottom:16px]" data-r=""><b><svg className="xmk [height:21px] [flex:none]" aria-hidden="true"><use href="#xmk" /></svg>03</b><i></i>Creative archive</div>
          <div className="crea-hd tw-grid [grid-template-columns:minmax(0,1.1fr)_minmax(0,.9fr)] [gap:40px] [align-items:end] max980:[grid-template-columns:minmax(0,1fr)] max980:[gap:24px]">
            <h2 data-r="">These stopped the scroll. Then they <span className="k [letter-spacing:-.01em]">paid the rent.</span></h2>
            <p className="lede [margin-top:20px] [text-wrap:pretty]" data-r="">A few of the statics and stories we've made for our brands. Every one was briefed from ad data, not a mood board.<span className="c"><span><span className="hv nohover:tw-hidden">Hover the wall to stop the scroll.</span><span className="tp tw-hidden nohover:tw-inline">Tap the wall to stop the scroll.</span> That's literally the job.</span></span></p>
          </div>
          <div className="crea-grid tw-grid [grid-template-columns:minmax(0,.85fr)_minmax(0,1.15fr)] [gap:48px] [margin-top:56px] [align-items:start] max980:[grid-template-columns:minmax(0,1fr)] max980:[gap:48px] max980:[margin-top:40px]">
            {/* Stories 9:16 */}
            <div className="stage tw-flex [flex-direction:column] [align-items:center]" data-r="">
              <p className="fmt tw-flex [align-items:center] [gap:10px] [color:#DDE3F0] [margin:0_0_16px]"><span className="fdot [width:8px] [height:8px]"></span>Stories · 9:16</p>
              <div className="deck tw-relative [width:100%] tw-flex [height:auto] [min-height:calc(min(300px,70vw)_*_16_/_9_+_18px)] max700:[min-height:calc(min(280px,68vw)_*_16_/_9_+_18px)]">
                <button className="peek prev tw-absolute [top:50%] [width:calc(min(300px,70vw)_*_.62)] [aspect-ratio:9/16] [border:0] [padding:0] [cursor:pointer] [opacity:.38] [filter:saturate(.6)] [transition:opacity_.3s,transform_.4s_cubic-bezier(.2,.7,.2,1)] hover:[opacity:.6] max700:[width:calc(min(300px,70vw)_*_.5)] [border-radius:20px]" type="button" id="stPrevPeek" aria-label="Previous story"></button>
                <div className="phone tw-relative [z-index:2] [width:min(300px,70vw)] [aspect-ratio:auto] [padding:9px] [outline:none] focus-visible:[box-shadow:0_0_0_3px_var(--lime),0_40px_80px_-30px_rgba(37,93,200,.8)] [height:auto] [border-radius:38px] max700:[width:min(280px,68vw)]" id="phone" tabIndex="0" aria-roledescription="story player" aria-label="Story ads, tap left or right to move">
                  <div className="bars tw-absolute [z-index:3] tw-flex [gap:4px]" id="bars">
                  </div>
                  <div className="shead tw-absolute [z-index:3] tw-flex [align-items:center] [gap:9px] [color:#fff] [text-shadow:0_1px_6px_rgba(0,0,0,.5)]">
                    <span className="sav [width:30px] [height:30px] tw-grid [place-items:center] [color:var(--ink)] [flex:none]" id="sAv">B</span>
                    <span><b id="sBrand">[Brand]</b><small>Sponsored</small></span>
                  </div>
                  <button className="snd tw-absolute [z-index:5] [width:38px] [height:38px] [border-radius:50%] [border:0] [background:rgba(11,13,18,.55)] [color:#fff] tw-grid [place-items:center] [cursor:pointer] [backdrop-filter:blur(6px)] [-webkit-backdrop-filter:blur(6px)]" id="sSnd" type="button" aria-label="Turn sound on" aria-pressed="false"><svg className="s-off" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="m23 9-6 6M17 9l6 6" /></svg><svg className="s-on" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg></button>
                  <div className="slides tw-relative [inset:auto] [width:100%] [aspect-ratio:9/16] [border-radius:29px]" id="slides">
                  </div>
                  <button className="tap l tw-absolute [width:40%] [z-index:4] [border:0] [cursor:pointer]" type="button" aria-label="Previous story"></button>
                  {' '}
                  <button className="tap r tw-absolute [width:40%] [z-index:4] [border:0] [cursor:pointer]" type="button" aria-label="Next story"></button>
                  {' '}
                  <span className="scta tw-absolute [transform:translateX(-50%)] [z-index:3] [color:var(--ink)] [padding:9px_18px] [pointer-events:none]">Shop now</span>
                </div>
                <button className="peek next tw-absolute [top:50%] [width:calc(min(300px,70vw)_*_.62)] [aspect-ratio:9/16] [border:0] [padding:0] [cursor:pointer] [opacity:.38] [filter:saturate(.6)] [transition:opacity_.3s,transform_.4s_cubic-bezier(.2,.7,.2,1)] hover:[opacity:.6] max700:[width:calc(min(300px,70vw)_*_.5)] [border-radius:20px]" type="button" id="stNextPeek" aria-label="Next story"></button>
              </div>
              <div className="scap [margin-top:22px] tw-flex [gap:14px] [align-items:baseline] [font-size:15px] [color:#C9D1E4]">
                <span className="num [letter-spacing:-.02em]" id="sCount">01 / 10</span>
                <span id="sNote">[What it did]</span>
              </div>
            </div>
            {/* Feed 1:1 */}
            <div className="wallbox [min-width:0]" data-r="2">
              <p className="fmt tw-flex [align-items:center] [gap:10px] [color:#DDE3F0] [margin:0_0_16px]"><span className="fdot [width:8px] [height:8px]"></span>Feed posts · 1:1</p>
              <div className="wall tw-relative [height:clamp(520px,46vw,640px)] tw-grid [grid-template-columns:repeat(3,minmax(0,1fr))] [gap:14px] [-webkit-mask-image:linear-gradient(transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(transparent,#000_12%,#000_88%,transparent)] max700:[height:auto] max700:tw-flex max700:[flex-direction:column] max700:[gap:10px] max700:[-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] max700:[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] max700:[border-radius:0] max700:[margin:0_-18px] reducemotion:[-webkit-mask-image:none] reducemotion:[mask-image:none] reducemotion:[height:auto]" id="wall" aria-label="Feed post ads">
                <div className="wcol tw-flex [flex-direction:column] [gap:14px] [will-change:transform] max700:[flex-direction:row] max700:[width:max-content] max700:[gap:10px]" style={{ "--d": "46s" }}>
                </div>
                <div className="wcol rev tw-flex [flex-direction:column] [gap:14px] [will-change:transform] max700:[flex-direction:row] max700:[width:max-content] max700:[gap:10px]" style={{ "--d": "54s" }}>
                </div>
                <div className="wcol tw-flex [flex-direction:column] [gap:14px] [will-change:transform] max700:[flex-direction:row] max700:[width:max-content] max700:[gap:10px]" style={{ "--d": "50s" }}>
                </div>
                <span className="stopped tw-absolute [transform:translate(-50%,-50%)_rotate(-3deg)_scale(.8)] [z-index:5] [color:var(--ink)] [padding:6px_18px] [opacity:0] [pointer-events:none] [transition:opacity_.25s,transform_.35s_cubic-bezier(.3,1.6,.5,1)]" aria-hidden="true">Scroll stopped. That's the job.</span>
              </div>
            </div>
          </div>
          <div className="cta center [margin-top:44px] [flex-direction:column] [align-items:flex-start] [gap:14px]" data-r="">
            <a className="btn book [align-items:center] [gap:12px] [text-decoration:none] [cursor:pointer] [min-height:56px]" href="#book">I want ads like these <span className="ar">→</span></a>
          </div>
        </div>
      </section>
      <div className="lbx tw-fixed [inset:0] [z-index:120] [backdrop-filter:blur(10px)] tw-hidden [padding:24px]" id="lbx" role="dialog" aria-modal="true" aria-label="Creative preview">
        <button className="lx-c tw-absolute [border:0] [background:rgba(255,255,255,.1)] [color:#fff] [border-radius:50%] [width:48px] [height:48px] [font-size:26px] [cursor:pointer] tw-grid [place-items:center] hover:[background:var(--blue)]" type="button" id="lxClose" aria-label="Close">×</button>
        {' '}
        <button className="lx-n p tw-absolute [border:0] [background:rgba(255,255,255,.1)] [color:#fff] [border-radius:50%] [width:48px] [height:48px] [font-size:26px] [cursor:pointer] tw-grid [place-items:center] hover:[background:var(--blue)] max700:[width:42px] max700:[height:42px]" type="button" id="lxPrev" aria-label="Previous">‹</button>
        <figure className="lx-f [margin:0] tw-flex [flex-direction:column] [align-items:center] [gap:14px] [max-width:min(640px,88vw)]">
          <div className="lx-m" id="lxMedia">
          </div>
          <figcaption id="lxCap"></figcaption>
        </figure>
        <button className="lx-n n tw-absolute [border:0] [background:rgba(255,255,255,.1)] [color:#fff] [border-radius:50%] [width:48px] [height:48px] [font-size:26px] [cursor:pointer] tw-grid [place-items:center] hover:[background:var(--blue)] max700:[width:42px] max700:[height:42px]" type="button" id="lxNext" aria-label="Next">›</button>
      </div>
    </>
  );
}
