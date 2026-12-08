// mobile sticky booking bar
export default function MobileStickyBookingBar({ v }) {
  return (
    <>
      <div className={v.barCls} aria-hidden={v.hideBar}>
        <span>Free website audit</span>
        <a className="btn [min-height:56px] [letter-spacing:-.01em] [text-decoration:none]" href="#book" data-track="book" data-section="sticky-bar">
          {'Book '}
          <span className="arr" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </>
  );
}
