// Shark Tank
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function SharkTank() {
  return (
    <section className="band tank ![background:radial-gradient(900px_480px_at_15%_0%,rgba(110,160,255,.55),transparent_65%),linear-gradient(180deg,#2D69DC_0%,#2259C9_45%,#1B4AAE_100%)] [color:#fff] [overflow:hidden] [padding-top:clamp(110px,12vw,160px)] max700:[padding-top:110px]" id="sharks">
      <div className="sea tw-absolute [height:130px] [pointer-events:none] [overflow:hidden]" aria-hidden="true">
        <svg className="wl w1 tw-absolute [width:200%] [height:40px] [fill:none] [animation:drift_22s_linear_infinite] reducemotion:[animation:none]" viewBox="0 0 2400 40" preserveAspectRatio="none"><path d="M0 20 Q 75 15 150 20 Q 225 25 300 20 Q 375 15 450 20 Q 525 25 600 20 Q 675 15 750 20 Q 825 25 900 20 Q 975 15 1050 20 Q 1125 25 1200 20 Q 1275 15 1350 20 Q 1425 25 1500 20 Q 1575 15 1650 20 Q 1725 25 1800 20 Q 1875 15 1950 20 Q 2025 25 2100 20 Q 2175 15 2250 20 Q 2325 25 2400 20" /></svg>
        {' '}
        <svg className="wl w2 tw-absolute [width:200%] [height:40px] [fill:none] [animation:drift_34s_linear_infinite_reverse] reducemotion:[animation:none]" viewBox="0 0 2400 40" preserveAspectRatio="none"><path d="M0 20 Q 100 17 200 20 Q 300 23 400 20 Q 500 17 600 20 Q 700 23 800 20 Q 900 17 1000 20 Q 1100 23 1200 20 Q 1300 17 1400 20 Q 1500 23 1600 20 Q 1700 17 1800 20 Q 1900 23 2000 20 Q 2100 17 2200 20 Q 2300 23 2400 20" /></svg>
        {' '}
        <svg className="wl w3 tw-absolute [width:200%] [height:40px] [fill:none] [animation:drift_46s_linear_infinite] reducemotion:[animation:none]" viewBox="0 0 2400 40" preserveAspectRatio="none">
          <path d="M0 20 Q 60 18 120 20 Q 180 22 240 20 Q 300 18 360 20 Q 420 22 480 20 Q 540 18 600 20 Q 660 22 720 20 Q 780 18 840 20 Q 900 22 960 20 Q 1020 18 1080 20 Q 1140 22 1200 20 Q 1260 18 1320 20 Q 1380 22 1440 20 Q 1500 18 1560 20 Q 1620 22 1680 20 Q 1740 18 1800 20 Q 1860 22 1920 20 Q 1980 18 2040 20 Q 2100 22 2160 20 Q 2220 18 2280 20 Q 2340 22 2400 20" />
        </svg>
        <div className="swimmer tw-absolute [width:120px] [height:62px] [animation:cruise_30s_cubic-bezier(.45,.05,.55,.95)_infinite] [will-change:transform] max700:[transform-origin:left] max700:[height:48px] reducemotion:[animation:none] reducemotion:[transform:translateX(65vw)]">
          <svg className="wake tw-absolute [width:220px] [height:28px] [animation:wakeA_10s_ease-in-out_infinite] max700:[width:160px] reducemotion:[animation:none] reducemotion:[opacity:1]" viewBox="0 0 260 30" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wk" x1="1" x2="0">
                <stop offset="0" stopColor="#CFE0FF" stopOpacity=".85" />
                <stop offset="1" stopColor="#CFE0FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M250 15 Q 150 13 0 4" fill="none" stroke="url(#wk)" strokeWidth="1.4" />
            <path d="M250 15 Q 150 17 0 26" fill="none" stroke="url(#wk)" strokeWidth="1.4" />
            <path d="M252 15 Q 160 15 30 15" fill="none" stroke="url(#wk)" strokeWidth=".8" opacity=".6" />
          </svg>
          <div className="finclip tw-absolute [width:74px] [height:62px] [overflow:hidden] max700:[width:56px] max700:[height:48px]">
            <svg className="finsvg tw-absolute [width:74px] [height:52px] [transform-origin:50%_100%] [animation:surf_10s_ease-in-out_infinite] max700:[width:56px] max700:[height:40px] reducemotion:[animation:none]" viewBox="0 0 92 64"><defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A3B63" /><stop offset="1" stopColor="#0A1126" /></linearGradient></defs><path d="M90 64 C 72 52 50 30 30 0 C 40 24 38 46 18 64 Z" fill="url(#fg)" /><path d="M90 64 C 72 52 50 30 30 0" fill="none" stroke="rgba(170,200,255,.75)" strokeWidth="1.2" /></svg>
          </div>
          <span className="bow tw-absolute [width:16px] [height:6px] [border-radius:50%] [border-top:1.4px_solid_rgba(220,232,255,.8)] [animation:wakeA_10s_ease-in-out_infinite] reducemotion:[animation:none] reducemotion:[opacity:1]"></span>
        </div>
      </div>
      <div className="wrap">
        <div className="lab [align-items:center] [gap:12px] [margin-bottom:22px] max700:[margin-bottom:16px]" data-r=""><b><svg className="xmk [height:21px] [flex:none]" aria-hidden="true"><use href="#xmk" /></svg>02</b><i></i>Shark Tank India</div>
        <div className="tank-hd tw-grid [grid-template-columns:minmax(0,1.1fr)_minmax(0,.9fr)] [gap:40px] [align-items:end] max980:[grid-template-columns:minmax(0,1fr)] max980:[gap:24px]">
          <h2 data-r="">We marketed. They pitched. <span className="k [letter-spacing:-.01em]">The sharks bit.</span></h2>
          <p className="lede [margin-top:20px] [text-wrap:pretty]" data-r="">Two Apex brands, Burger Bay and Sneakare, walked into the Tank and walked out with deals.<span className="c">We'd say it was the ads. The sharks would say it was the founders. Everyone's right.</span></p>
        </div>
        <div className="tank-grid tw-grid [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:24px] [margin-top:56px] max980:[grid-template-columns:minmax(0,1fr)] max980:[gap:24px] max980:[margin-top:36px]">
          <article className="tank-card [background:rgba(255,255,255,.1)] [border-radius:26px] [padding:22px] tw-flex [flex-direction:column] [gap:22px] max700:[padding:16px] max700:[border-radius:22px] [box-shadow:0_30px_60px_-36px_rgba(7,20,60,.7)]" data-r="">
            <div className="collage tw-relative [height:clamp(300px,30vw,380px)] max700:[height:300px]">
              {/* Shark Tank photo: change the file in public/images/shark-tank/ or the src below */}
              <figure className="pol tw-absolute [margin:0] [background:#fff] [padding:10px_10px_36px] [border-radius:6px] [box-shadow:0_20px_40px_-18px_rgba(0,0,0,.75)] [transition:transform_.45s_cubic-bezier(.2,.7,.2,1)] [left:8%] [top:4%] [width:84%] [height:88%] [transform:rotate(-3deg)] [z-index:1] hover:[transform:rotate(0)_scale(1.03)] max700:[left:4%] max700:[width:92%] max700:[padding:6px_6px_28px]">
                <span className="tape tw-absolute [left:50%] [top:-10px] [width:70px] [height:20px] [margin-left:-35px] [background:rgba(198,255,61,.75)] [transform:rotate(-4deg)] [z-index:2] [box-shadow:0_2px_4px_rgba(0,0,0,.15)] max700:[width:52px] max700:[margin-left:-26px] max700:[height:16px]"></span>
                <img src="/images/shark-tank/market-img1.webp" alt="Burger Bay founders with the sharks on Shark Tank India" loading="lazy" className="tw-block [width:100%] [height:100%] [object-fit:cover] [border-radius:3px] [background:#EEF2FB]" />
                <figcaption>The deal</figcaption>
              </figure>
              <svg className="dstamp tw-absolute ![left:auto] [right:-2%] [bottom:-4%] [width:104px] [height:104px] [color:var(--red)] [z-index:4] [opacity:0] [transform:rotate(-16deg)_scale(1.8)] [transition:opacity_.3s_ease_.5s,transform_.5s_cubic-bezier(.3,1.6,.5,1)_.5s] [filter:drop-shadow(0_2px_0_rgba(255,255,255,.6))] max700:[width:82px] max700:[height:82px] reducemotion:[opacity:.95] reducemotion:[transform:rotate(-16deg)]" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="ds0" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                </defs>
                <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <text fontFamily="Inter Tight, sans-serif" fontSize="11" fontWeight="800" letterSpacing="2" fill="currentColor">
                  <textPath href="#ds0">SHARK TANK INDIA · DEAL CLOSED ·</textPath>
                </text>
                <text x="60" y="68" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" fill="currentColor">DEAL</text>
              </svg>
            </div>
            <div className="tank-meta tw-flex [gap:18px] [align-items:center]">
              <div className="tlogo [flex:none] [width:112px] [height:88px] [border-radius:16px] [background:#fff] tw-grid [place-items:center] [padding:12px] max700:[width:88px] max700:[height:70px]">
                <img src="/images/brands/burger-bay.webp" alt="Burger Bay" />
              </div>
              <div className="tinfo">
                <h3>Burger Bay</h3>
                <p className="tdeal [color:#E6EEFF] [font-size:15px] [margin-top:2px]"><span className="ok [color:var(--lime)] [font-weight:700]">✓ Deal closed</span> on Shark Tank India</p>
                <dl>
                  <div>
                    <dt>Season</dt>
                    <dd><span className="ph">[X]</span></dd>
                  </div>
                  <div>
                    <dt>The deal</dt>
                    <dd><span className="ph">[₹X for X% equity]</span></dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
          <article className="tank-card [background:rgba(255,255,255,.1)] [border-radius:26px] [padding:22px] tw-flex [flex-direction:column] [gap:22px] max700:[padding:16px] max700:[border-radius:22px] [box-shadow:0_30px_60px_-36px_rgba(7,20,60,.7)]" data-r="2">
            <div className="collage tw-relative [height:clamp(300px,30vw,380px)] max700:[height:300px]">
              {/* Shark Tank photo: change the file in public/images/shark-tank/ or the src below */}
              <figure className="pol tw-absolute [margin:0] [background:#fff] [padding:10px_10px_36px] [border-radius:6px] [box-shadow:0_20px_40px_-18px_rgba(0,0,0,.75)] [transition:transform_.45s_cubic-bezier(.2,.7,.2,1)] [left:8%] [top:4%] [width:84%] [height:88%] [transform:rotate(-2deg)] [z-index:1] hover:[transform:rotate(0)_scale(1.03)] max700:[left:4%] max700:[width:92%] max700:[padding:6px_6px_28px]">
                <span className="tape tw-absolute [left:50%] [top:-10px] [width:70px] [height:20px] [margin-left:-35px] [background:rgba(198,255,61,.75)] [transform:rotate(-4deg)] [z-index:2] [box-shadow:0_2px_4px_rgba(0,0,0,.15)] max700:[width:52px] max700:[margin-left:-26px] max700:[height:16px]"></span>
                <img src="/images/shark-tank/sneakare-shark-tank.webp" alt="Sneakare founder pitching on Shark Tank India" loading="lazy" className="tw-block [width:100%] [height:100%] [object-fit:cover] [border-radius:3px] [background:#EEF2FB]" />
                <figcaption>Deal closed</figcaption>
              </figure>
              <svg className="dstamp tw-absolute ![left:auto] [right:-2%] [bottom:-4%] [width:104px] [height:104px] [color:var(--red)] [z-index:4] [opacity:0] [transform:rotate(-16deg)_scale(1.8)] [transition:opacity_.3s_ease_.5s,transform_.5s_cubic-bezier(.3,1.6,.5,1)_.5s] [filter:drop-shadow(0_2px_0_rgba(255,255,255,.6))] max700:[width:82px] max700:[height:82px] reducemotion:[opacity:.95] reducemotion:[transform:rotate(-16deg)]" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="ds1" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                </defs>
                <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <text fontFamily="Inter Tight, sans-serif" fontSize="11" fontWeight="800" letterSpacing="2" fill="currentColor">
                  <textPath href="#ds1">SHARK TANK INDIA · DEAL CLOSED ·</textPath>
                </text>
                <text x="60" y="68" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" fill="currentColor">DEAL</text>
              </svg>
            </div>
            <div className="tank-meta tw-flex [gap:18px] [align-items:center]">
              <div className="tlogo [flex:none] [width:112px] [height:88px] [border-radius:16px] [background:#fff] tw-grid [place-items:center] [padding:12px] max700:[width:88px] max700:[height:70px]">
                <img src="/images/brands/sneakare.webp" alt="Sneakare" />
              </div>
              <div className="tinfo">
                <h3>Sneakare</h3>
                <p className="tdeal [color:#E6EEFF] [font-size:15px] [margin-top:2px]"><span className="ok [color:var(--lime)] [font-weight:700]">✓ Deal closed</span> on Shark Tank India</p>
                <dl>
                  <div>
                    <dt>Season</dt>
                    <dd><span className="ph">[X]</span></dd>
                  </div>
                  <div>
                    <dt>The deal</dt>
                    <dd><span className="ph">[₹X for X% equity]</span></dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        </div>
        <p className="tank-foot [margin-top:40px] [letter-spacing:-.015em] [color:#fff]" data-r=""><span className="bite">2 for 2.</span> Every Apex brand that went into the Tank came out with a deal. <span className="hn [white-space:nowrap] [padding:0_.1em] tw-inline-block [transform:rotate(-1.5deg)] max700:[white-space:normal]">No pressure, next one.</span></p>
      </div>
    </section>
  );
}
