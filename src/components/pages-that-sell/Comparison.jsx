// 11. COMPARISON
export default function Comparison({ v }) {
  return (
    <>
      <section className="band white [overflow-x:clip]" style={{ paddingTop: '24px' }}>
        <div className="wrap">
          <div className="lbl [letter-spacing:.06em] [text-transform:uppercase] max480:[font-size:12px] max480:[margin-bottom:20px]">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">11</span>
            <span>— Comparison</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit [max-width:12.5em]">
            {"You've got options. "}
            <span className="it">We've seen all of them.</span>
          </h2>
          <div className="cmp [margin-top:56px] max900:[overflow-x:auto] max900:[scroll-snap-type:x_mandatory] max900:[margin-top:32px]" role="table" aria-label="Comparison of freelancer, big agency and Pages That Sell">
            <div className="cmp-col cmp-labels max900:[scroll-snap-align:start]" role="rowgroup">
              <div className="cmp-cell cmp-head [min-height:76px] [flex-direction:column]" />
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">Price</div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">Looks like</div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">Built to sell?</div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">Understands your ads?</div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">After launch</div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">Humility</div>
            </div>
            <div className="cmp-col cmp-them max900:[scroll-snap-align:start]">
              <div className="cmp-cell cmp-head [min-height:76px] [flex-direction:column]" style={{ color: '#0B0D12' }}>
                Freelancer
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Price</span>
                <span className="mono">₹15–30K</span>
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Looks like</span>A template
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Built to sell?</span>
                It's "clean"
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Understands your ads?</span>
                No
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">After launch</span>
                Seen, not replied
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Humility</span>
                Some
              </div>
            </div>
            <div className="cmp-col cmp-them max900:[scroll-snap-align:start]">
              <div className="cmp-cell cmp-head [min-height:76px] [flex-direction:column]" style={{ color: '#0B0D12' }}>
                Big agency
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Price</span>
                <span className="mono">₹2–5 lakh+</span>
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Looks like</span>
                An award entry
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Built to sell?</span>
                It's "on-brand"
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Understands your ads?</span>
                Different department
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">After launch</span>A support ticket
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Humility</span>
                None
              </div>
            </div>
            <div className="cmp-col cmp-us [transform:translateY(-12px)] max900:[scroll-snap-align:start] max900:[order:-1] max900:[transform:none]">
              <span className="selbox sv [pointer-events:none]" aria-hidden="true" style={{ inset: '-8px', borderRadius: '22px' }}>
                <i className="hd tl" />
                <i className="hd tr" />
                <i className="hd bl" />
                <i className="hd br" />
              </span>
              <span className="cursor buyer cv not-hero [pointer-events:none] [white-space:nowrap]" aria-hidden="true" style={{ right: '-24px', bottom: '-44px' }}>
                <svg viewBox="0 0 20 22" width="20" height="22">
                  <path
                    d="M3 2l13.5 8.2-6.3 1.4L7.4 18z"
                    fill="#255DC8"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="ctag">Apex · Media buyer</span>
              </span>
              <div className="cmp-cell cmp-head [min-height:76px] [flex-direction:column]">Pages That Sell</div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Price</span>
                <span className="mono">Under ₹1 lakh, depending on scope</span>
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Looks like</span>
                <span className="mono">₹5 lakh</span>
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Built to sell?</span>
                Built on ₹78 Cr+ of ad data
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Understands your ads?</span>
                Same company, same table
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">After launch</span>
                We watch your numbers
              </div>
              <div className="cmp-cell [min-height:76px] [flex-direction:column]">
                <span className="cl [letter-spacing:.06em] [text-transform:uppercase] [margin-bottom:2px]">Humility</span>
                <span
                  style={{
                    fontFamily: "'Caveat', cursive",
                    fontWeight: '600',
                    fontSize: '24px',
                    color: '#C6FF3D',
                    transform: 'rotate(-1.2deg)',
                    display: 'inline-block',
                  }}
                >
                  Excessive, obviously
                </span>
              </div>
            </div>
          </div>
          <p className="mono muted" style={{ fontSize: '12px', marginTop: '28px' }}>
            Freelancer and big-agency prices are general market ranges, not quotes from named competitors.
          </p>
        </div>
      </section>
    </>
  );
}
