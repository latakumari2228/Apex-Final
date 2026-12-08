// Final call to action, with your Calendly calendar right on the page
import CalendlyEmbed from './CalendlyEmbed.jsx';

export default function FinalCta() {
  return (
    <section className="band dark final" id="book-section">
      <div className="wrap">
        <div className="lab [align-items:center] [gap:12px] [margin-bottom:22px] max700:[margin-bottom:16px]" data-r=""><b><svg className="xmk [height:21px] [flex:none]" aria-hidden="true"><use href="#xmk" /></svg>12</b><i></i>Guidance for next quarter</div>
        <h2 data-r="">You've read this far. Your competitors <span className="k [letter-spacing:-.01em]">stopped at the logos.</span></h2>
        <p className="lede [margin-top:20px] [text-wrap:pretty]" data-r="">Book a free 30-minute growth audit. You'll leave with the 3 things we'd fix first, whether you hire us or not. <span className="c">We'd prefer you hire us. Obviously.</span></p>
        <div className="cta center [margin-top:44px] [flex-direction:column] [align-items:flex-start] [gap:14px]" data-r="">
          <a className="btn big book [align-items:center] [gap:12px] [text-decoration:none] [cursor:pointer] [min-height:56px] [letter-spacing:-.04em]" id="finalBtn" href="#book">Book my free growth audit <span className="ar">→</span></a>
        </div>
        <div className="cal [margin-top:44px] [text-align:left] max700:[padding:16px]" data-r="">
          <div className="ch">
            <b>Pick a slot with Aditya</b>
            <span>30 min · video call</span>
          </div>
          <CalendlyEmbed className="tw-mt-[18px]" />
        </div>
        <p className="cta center [margin-top:44px] [flex-direction:column] [align-items:flex-start] [gap:14px]" style={{ marginTop: "22px" }}><small>We take 4 new brands a quarter. That's not fake scarcity. It's just how many we can grow properly.</small></p>
      </div>
    </section>
  );
}
