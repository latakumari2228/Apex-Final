import { CALENDAR_URL } from '../../data/pagesThatSell.js';
import { toCalendarEmbed } from '../../lib/links.js';

const EMBED = toCalendarEmbed(CALENDAR_URL);
const MONTH = new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' });

// 14. FINAL CTA
export default function FinalCta({ v }) {
  return (
    <>
      <section id="book" className="band ink glow-b final-spot [overflow-x:clip]">
        <div className="wrap">
          <div className="lbl [letter-spacing:.06em] [text-transform:uppercase] max480:[font-size:12px] max480:[margin-bottom:20px]" style={{ justifyContent: 'center' }}>
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">14</span>
            <span>— Book</span>
            <span className="rule" />
          </div>
          <div className="stack [flex-direction:column]" style={{ alignItems: 'center', textAlign: 'center', gap: '24px' }}>
            <h2 className="h2 lit [max-width:12.5em]" style={{ fontSize: 'clamp(36px, 5.4vw, 72px)', maxWidth: '12em' }}>
              {"Your product's ready. "}
              <span className="it">Is your showroom?</span>
            </h2>
            <p className="lede" style={{ maxWidth: '680px' }}>
              Book a free 30-minute website audit. We'll go through your current site, show you where it's losing sales,
              and tell you what we'd build and roughly what it would cost.
            </p>
            <a className="btn [min-height:56px] [letter-spacing:-.01em] [text-decoration:none]" href="#calendar" data-book="final" data-track="book" data-section="final">
              {'Book my free website audit '}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </a>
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
              If your site's already perfect, we'll tell you. It hasn't happened yet.
            </p>
          </div>
          <div id="calendar" className="bf paint rv [overflow:hidden]" style={{ margin: '56px auto 0', maxWidth: '920px' }}>
            <div className="bf-bar">
              <span className="bf-dot [flex:none]" />
              <span className="bf-dot [flex:none]" />
              <span className="bf-dot [flex:none]" />
              <span className="bf-url [transform:translateX(-24px)] [white-space:nowrap] max480:[transform:none] max480:[font-size:11px]">pagesthatsell.in/book</span>
            </div>
            {EMBED ? (
              <iframe
                title="Book your free website audit"
                src={EMBED}
                loading="lazy"
                style={{ display: 'block', width: '100%', height: '720px', border: 0, background: '#fff' }}
              />
            ) : (
              <>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.3fr) minmax(0, .9fr)',
                    gap: '28px',
                    padding: '28px',
                    textAlign: 'left',
                  }}
                  className="cal-grid"
                >
                  <div className="stack [flex-direction:column]" style={{ gap: '10px' }}>
                    <span className="mono" style={{ fontSize: '12px', color: '#8FB0FF' }}>
                      FREE WEBSITE AUDIT
                    </span>
                    <span style={{ fontSize: '20px', fontWeight: '600', letterSpacing: '-.02em' }}>
                      30 minutes with the Pages That Sell team
                    </span>
                    <span style={{ color: '#98A1B8', fontSize: '14px' }}>
                      Your site, our data, some uncomfortable honesty.
                    </span>
                    {CALENDAR_URL && (
                      <a
                        className="btn [min-height:56px] [letter-spacing:-.01em] [text-decoration:none]"
                        href={CALENDAR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ alignSelf: 'flex-start', marginTop: '10px' }}
                        data-track="book"
                        data-section="calendar"
                      >
                        {'Open the calendar '}
                        <span className="arr" aria-hidden="true">
                          →
                        </span>
                      </a>
                    )}
                  </div>
                  <div className="stack [flex-direction:column]" style={{ gap: '12px' }}>
                    <span className="mono" style={{ fontSize: '13px', color: '#fff' }}>
                      {MONTH}
                    </span>
                    <div className="calgrid">
                      <span>M</span>
                      <span>T</span>
                      <span>W</span>
                      <span>T</span>
                      <span>F</span>
                      <span>S</span>
                      <span>S</span>
                      <span>1</span>
                      <span>2</span>
                      <span className="av">3</span>
                      <span className="av">4</span>
                      <span>5</span>
                      <span>6</span>
                      <span>7</span>
                      <span className="av">8</span>
                      <span className="pick">9</span>
                      <span className="av">10</span>
                      <span>11</span>
                      <span className="av">12</span>
                      <span>13</span>
                      <span>14</span>
                      <span className="av">15</span>
                      <span className="av">16</span>
                      <span>17</span>
                      <span className="av">18</span>
                      <span className="av">19</span>
                      <span>20</span>
                      <span>21</span>
                      <span className="av">22</span>
                      <span>23</span>
                      <span className="av">24</span>
                      <span className="av">25</span>
                      <span>26</span>
                      <span>27</span>
                      <span>28</span>
                    </div>
                  </div>
                  <div className="stack [flex-direction:column]" style={{ gap: '10px' }}>
                    <span className="mono" style={{ fontSize: '13px', color: '#fff' }}>
                      Pick a time
                    </span>
                    <span className="slot [text-align:center]">11:00</span>
                    <span className="slot pick [text-align:center]">14:30</span>
                    <span className="slot [text-align:center]">16:00</span>
                    <span className="slot [text-align:center]">18:00</span>
                  </div>
                </div>
                <div className="skel sk [pointer-events:none] [opacity:0]" />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
