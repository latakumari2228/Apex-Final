import { HERO_BRANDS, WALL_BRANDS } from '../../assets/pagesThatSell.js';
import { RESULTS } from '../../data/pagesThatSell.js';

const TICKER = RESULTS.flatMap((r) => (r.ticker || []).map((text) => ({ brand: r.brand, text })));

// 3. LOGO WALL
export default function LogoWall({ v }) {
  return (
    <>
      <section className="band mist [overflow-x:clip]">
        <div className="wrap">
          <div className="lbl [letter-spacing:.06em] [text-transform:uppercase] max480:[font-size:12px] max480:[margin-bottom:20px]">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">03</span>
            <span>— Portfolio</span>
            <span className="rule" />
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '20px 40px',
              marginBottom: '44px',
            }}
          >
            <h2 className="h2 lit [max-width:12.5em]">
              {'Brands that sell on '}
              <span className="it">sites we built.</span>
            </h2>
            <p className="note [transform:rotate(-1.2deg)] [transform-origin:left_center] max480:[font-size:20px]" style={{ maxWidth: '320px' }}>
              <span className="pin [flex:none] [transform:rotate(1.2deg)]">1</span>
              We'd show them all, but this page would need a second page.
            </p>
          </div>
          <div className="logos-hero rv">
            {HERO_BRANDS.map((b) => (
              <div className="lh max480:[height:110px]" key={b.name}>
                <span className="tag">Hero brand</span>
                <div>
                  <img src={b.src} alt={b.name} className="logo-img logo-img-hero [height:100%] [object-fit:contain] [max-height:96px] max700:[max-height:70px]" />
                </div>
              </div>
            ))}
          </div>
          <div className="logos-sm rv max480:[grid-template-columns:repeat(2,minmax(0,1fr))]">
            {WALL_BRANDS.map((b) => (
              <div className="ls [filter:none] [overflow:hidden]" key={b.name}>
                <img src={b.src} alt={b.name} loading="lazy" className="logo-img [height:100%] [object-fit:contain]" />
              </div>
            ))}
            <a className="ls empty [filter:none] [overflow:hidden]" href="#book" data-track="book" data-section="logos">
              Your brand?
            </a>
          </div>
          {TICKER.length > 0 && (
            <div className="ticker [overflow:hidden]" aria-label="Client results">
              <div className="ticker-track motionok:[animation:tick_48s_linear_infinite]">
                {[...TICKER, ...TICKER].map((t, i) => (
                  <span className="ticker-item [white-space:nowrap]" key={i} aria-hidden={i >= TICKER.length || undefined}>
                    {t.brand} <b>{t.text}</b>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
