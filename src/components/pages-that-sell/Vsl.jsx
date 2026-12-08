import { useState } from 'react';
import VslPlayer from './VslPlayer.jsx';

// 2. VSL
export default function Vsl({ v }) {
  const [mins, setMins] = useState(0);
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
            <span className="num">02</span>
            <span>— Watch first</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit [max-width:12.5em]" style={{ maxWidth: '16em' }}>
            {'Watch this before you pay someone ₹2 lakh '}
            <span className="it">for a template.</span>
          </h2>
          <div className="bf paint rv [overflow:hidden]" style={{ marginTop: '40px' }}>
            <div className="bf-bar">
              <span className="bf-dot [flex:none]" />
              <span className="bf-dot [flex:none]" />
              <span className="bf-dot [flex:none]" />
              <span className="bf-url [transform:translateX(-24px)] [white-space:nowrap] max480:[transform:none] max480:[font-size:11px]">pagesthatsell.in/watch-this</span>
            </div>
            <VslPlayer onMinutes={setMins} />
            <div className="skel sk [pointer-events:none] [opacity:0]" />
          </div>
          <p className="muted" style={{ marginTop: '18px', fontSize: '15px' }}>
            {mins ? `${mins} minute${mins === 1 ? '' : 's'}. ` : ''}
            Aditya explains why most websites quietly lose sales, and what we build instead.
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              marginTop: '32px',
              textAlign: 'center',
            }}
          >
            <a className="btn [min-height:56px] [letter-spacing:-.01em] [text-decoration:none]" href="#book" data-book="vsl" data-track="book" data-section="vsl">
              {'Book my free website audit '}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </a>
            <p className="muted" style={{ fontSize: '15px' }}>
              30 minutes. No pitch deck. Just your site, our data and some uncomfortable honesty.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
