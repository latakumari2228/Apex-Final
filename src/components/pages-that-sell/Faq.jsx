// 12. FAQ
export default function Faq({ v }) {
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
            <span className="num">12</span>
            <span>— Questions</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit [max-width:12.5em]">
            {'Questions founders ask. '}
            <span className="it">Usually right before booking.</span>
          </h2>
          <div className="faq-grid [margin-top:56px]">
            <div style={{ position: 'sticky', top: '24px' }}>
              <label className="search [height:52px]" htmlFor="faq-q">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" fill="none" stroke="#5B6275" strokeWidth="2" />
                  <path d="M20 20l-4-4" stroke="#5B6275" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  id="faq-q"
                  type="search"
                  placeholder="Search questions"
                  value={v.query}
                  onChange={v.onQuery}
                  aria-label="Search questions"
                />
              </label>
              <div className="chips [flex-wrap:wrap] [margin-top:16px]">
                {v.chips.map((c, cIdx) => (
                  <button key={cIdx} className="chip [appearance:none] [min-height:40px] [cursor:pointer]" onClick={c.pick}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="stack [flex-direction:column]" style={{ gap: '12px' }}>
              {v.faqs.map((f, fIdx) => (
                <div key={fIdx} className={f.cls}>
                  <button aria-expanded={f.open} onClick={f.toggle}>
                    <span>{f.q}</span>
                    <span className="sign" aria-hidden="true">
                      {f.sign}
                    </span>
                  </button>
                  {f.open && (
                    <>
                      <div className="qa-body [flex-direction:column]">
                        {f.hasA && (
                          <>
                            <p className="faq-a">
                              {f.parts.map((p, pIdx) => (
                                <span key={pIdx} className={p.cls}>
                                  {p.t}
                                </span>
                              ))}
                            </p>
                          </>
                        )}
                        {f.hasNote && (
                          <>
                            <p className="note [transform:rotate(-1.2deg)] [transform-origin:left_center] max480:[font-size:20px]" style={{ fontSize: '21px' }}>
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
                              {f.note}
                            </p>
                          </>
                        )}
                        {f.hasTodo && (
                          <>
                            <span className="todo [letter-spacing:.02em]">[{f.todo}]</span>
                          </>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}
              {v.noFaq && (
                <>
                  <p className="muted">No question matches that. Ask it on the call.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
