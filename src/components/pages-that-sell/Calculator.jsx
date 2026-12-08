// 10b. CALCULATOR
export default function Calculator({ v }) {
  return (
    <>
      <section id="calculator" className="band white grid-bg [overflow-x:clip]">
        <div className="wrap">
          <div className="lbl [letter-spacing:.06em] [text-transform:uppercase] max480:[font-size:12px] max480:[margin-bottom:20px]">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">10b</span>
            <span>— Calculator</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit [max-width:12.5em]" style={{ maxWidth: '15em' }}>
            {"Your website has a price. You're just paying it "}
            <span className="it">in lost sales.</span>
          </h2>
          <div
            className="card rv"
            style={{ marginTop: '48px', padding: 'clamp(24px, 4vw, 48px)', borderRadius: '24px' }}
          >
            <div className="g2" style={{ gap: '56px' }}>
              <div className="stack [flex-direction:column]" style={{ gap: '30px' }}>
                <div className="stack [flex-direction:column]" style={{ gap: '8px' }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}
                  >
                    <label htmlFor="c-vis" style={{ fontWeight: '600' }}>
                      Monthly website visitors
                    </label>
                    <span className="mono" style={{ fontSize: '18px', color: '#255DC8' }}>
                      {v.visFmt}
                    </span>
                  </div>
                  <input
                    id="c-vis"
                    className="range"
                    type="range"
                    min="1000"
                    max="300000"
                    step="1000"
                    value={v.visitors}
                    onChange={v.onVis}
                    data-track="calculator"
                  />
                </div>
                <div className="stack [flex-direction:column]" style={{ gap: '8px' }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}
                  >
                    <label htmlFor="c-rate" style={{ fontWeight: '600' }}>
                      Current conversion rate (%)
                    </label>
                    <span className="mono" style={{ fontSize: '18px', color: '#255DC8' }}>
                      {v.rateFmt}%
                    </span>
                  </div>
                  <input
                    id="c-rate"
                    className="range"
                    type="range"
                    min="0.2"
                    max="6"
                    step="0.1"
                    value={v.rate}
                    onChange={v.onRate}
                    data-track="calculator"
                  />
                </div>
                <div className="stack [flex-direction:column]" style={{ gap: '8px' }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}
                  >
                    <label htmlFor="c-aov" style={{ fontWeight: '600' }}>
                      Average order value (₹)
                    </label>
                    <span className="mono" style={{ fontSize: '18px', color: '#255DC8' }}>
                      ₹{v.aovFmt}
                    </span>
                  </div>
                  <input
                    id="c-aov"
                    className="range"
                    type="range"
                    min="200"
                    max="15000"
                    step="100"
                    value={v.aov}
                    onChange={v.onAov}
                    data-track="calculator"
                  />
                </div>
                <span className="mono" style={{ alignSelf: 'flex-start', fontSize: '13px', color: '#5B6275' }}>
                  {`Uses a ${v.liftFmt}% conversion lift, our average across past projects.`}
                </span>
              </div>
              <div className="stack [flex-direction:column]" style={{ gap: '18px', justifyContent: 'center' }}>
                <p style={{ fontSize: '19px', lineHeight: '1.5' }}>
                  {'At '}
                  <span className="mono">{v.newRateFmt}%</span>
                  {' conversion instead of '}
                  <span className="mono">{v.rateFmt}%</span>, that's
                </p>
                <p className="calc-out [letter-spacing:-.04em] max480:[font-size:40px]" aria-live="polite">
                  ₹{v.extraMonth}
                </p>
                <p style={{ fontSize: '19px' }}>
                  {'more revenue a month. '}
                  <span className="mono hl">₹{v.extraYear}</span>
                  {' a year.'}
                </p>
                <p className="note [transform:rotate(-1.2deg)] [transform-origin:left_center] max480:[font-size:20px]">
                  <svg viewBox="0 0 36 28" aria-hidden="true">
                    <path
                      d="M3 6c7-4 15-1 13 6-1.5 5-8 4-6-1 2.5-6 13-5 22 9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M27.5 15.5l4.5 4-5.8 1.6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Our website costs less than one month of that. We checked.
                </p>
                <a
                  className="btn [min-height:56px] [letter-spacing:-.01em] [text-decoration:none]"
                  href="#book"
                  data-book="calculator"
                  data-track="book"
                  data-section="calculator"
                  style={{ alignSelf: 'flex-start' }}
                >
                  {'Book my free website audit '}
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </a>
                <p className="mono muted" style={{ fontSize: '12px', lineHeight: '1.6' }}>
                  extra revenue = visitors × (new rate − current rate) × average order value
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
