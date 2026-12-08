// Your Calendly booking calendar, shown right on the page (same calendar as apex-consulting.co).
// The link is CALENDAR_URL in data.js. If it's empty, a short note shows instead.
import { CALENDAR_URL } from '../../data/home.js';

function embedSrc(url) {
  const host = typeof location !== 'undefined' ? location.hostname : '';
  return url + (url.includes('?') ? '&' : '?') + 'hide_gdpr_banner=1&embed_type=Inline&embed_domain=' + encodeURIComponent(host);
}

export default function CalendlyEmbed({ className = '', title = 'Book a strategy call with Apex Consulting' }) {
  if (!CALENDAR_URL) {
    return <p className="tw-text-sm tw-opacity-70">Add your Calendly link as CALENDAR_URL in data.js to show the calendar here.</p>;
  }
  return (
    <div className={className}>
      <div className="tw-overflow-hidden tw-rounded-2xl tw-bg-white [border:1px_solid_rgba(143,176,255,.25)]">
        <iframe
          title={title}
          src={embedSrc(CALENDAR_URL)}
          loading="lazy"
          className="tw-block tw-w-full tw-border-0 [height:700px] max700:[height:640px]"
        />
      </div>
      <p className="tw-mt-3 tw-text-center tw-text-[13px] tw-opacity-75">
        Calendar not loading?{' '}
        <a href={CALENDAR_URL} target="_blank" rel="noopener" className="tw-font-bold tw-underline">Open it in a new tab</a>
      </p>
    </div>
  );
}
