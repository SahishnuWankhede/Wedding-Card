import React, { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import coverImage from '../images/01-cover.jpg';
import familyInviteImage from '../images/02-family-invite.jpg';
import haldiImage from '../images/03-haldi.jpg';
import mehendiImage from '../images/04-mehendi.jpg';
import sangeetImage from '../images/05-engagement-sangeet.jpg';
import weddingImage from '../images/06-wedding.jpg';

const events = [
  {
    title: 'Mehendi Ceremony',
    time: '11 AM onwards',
    venue: 'Plot No. 113, Block B, Gadge Nagar, Nagpur',
    image: mehendiImage,
    alt: 'Mehendi Ceremony invitation',
    map: 'https://maps.app.goo.gl/SCspFTKHjjBuoQbq8',
    cropBottom: true,
  },
  {
    title: 'Haldi Ceremony',
    time: '7:30 PM onwards',
    venue: 'Plot No. 113, Block B, Gadge Nagar, Nagpur',
    image: haldiImage,
    alt: 'Haldi Ceremony invitation',
    map: 'https://maps.app.goo.gl/SCspFTKHjjBuoQbq8',
    cropBottom: true,
  },
  {
    title: 'Engagement & Sangeet',
    time: '7 PM onwards',
    venue: 'Nakshatra Banquet, Times Square Building, besides Empress Mall, Nagpur – 440018',
    image: sangeetImage,
    alt: 'Engagement and Sangeet invitation',
    map: 'https://www.google.com/maps/search/?api=1&query=Nakshatra%20Banquet%2C%20Times%20Square%20Building%2C%20besides%20Empress%20Mall%2C%20Nagpur%20440018',
    cropBottom: true,
  },
  {
    title: 'Wedding Ceremony',
    time: '9:02 AM onwards',
    venue: 'Nakshatra Banquet, Times Square Building, besides Empress Mall, Nagpur – 440018',
    image: weddingImage,
    alt: 'Wedding Ceremony invitation',
    map: 'https://www.google.com/maps/search/?api=1&query=Nakshatra%20Banquet%2C%20Times%20Square%20Building%2C%20besides%20Empress%20Mall%2C%20Nagpur%20440018',
    cropBottom: true,
  },
];

function FloralDivider({ small = false }) {
  return (
    <div className={`floral-divider${small ? ' floral-divider--small' : ''}`} aria-hidden="true">
      <span />
      <svg viewBox="0 0 50 38" role="presentation">
        <path d="M25 31C17 21 19 9 25 4c6 5 8 17 0 27Zm0-1C16 18 8 18 5 22c4 8 12 11 20 8Zm0 0c9-12 17-12 20-8-4 8-12 11-20 8ZM25 13c-7-8-15-7-17-2 4 6 10 8 17 8Zm0 0c7-8 15-7 17-2-4 6-10 8-17 8Z" />
        <path d="M25 10v25" />
      </svg>
      <span />
    </div>
  );
}

const weddingTimestamp = new Date('2026-12-15T09:02:00+05:30').getTime();

function getCountdown() {
  const secondsLeft = Math.max(0, Math.floor((weddingTimestamp - Date.now()) / 1000));
  return {
    days: Math.floor(secondsLeft / 86400),
    hours: Math.floor((secondsLeft % 86400) / 3600),
    minutes: Math.floor((secondsLeft % 3600) / 60),
    seconds: secondsLeft % 60,
  };
}

function Countdown() {
  const [time, setTime] = useState(getCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    ['days', 'Days'],
    ['hours', 'Hours'],
    ['minutes', 'Mins'],
    ['seconds', 'Secs'],
  ];

  return (
    <section className="countdown" aria-label="Countdown to the wedding ceremony">
      <div className="countdown-heading">
        <span>15 · Dec · 2026 · 9:02 AM</span>
        <span className="countdown-separator" aria-hidden="true">|</span>
        <span>Nakshatra Banquet, Nagpur</span>
      </div>
      <div className="countdown-units" aria-live="off">
        {units.map(([key, label]) => (
          <div className="countdown-unit" key={key}>
            <span className="countdown-value">{String(time[key]).padStart(2, '0')}</span>
            <span className="countdown-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function MonogramArch() {
  return (
    <svg className="gateway-art monogram-arch" viewBox="0 0 600 700" role="img" aria-label="Gold Mughal arch with Rashmi and Rupam monogram">
      <defs>
        <path id="minimalArch" d="M76 650V250H108C100 220 111 198 139 188 142 154 165 131 199 125 210 92 239 72 276 68 281 49 291 38 300 38s19 11 24 30c37 4 66 24 77 57 34 6 57 29 60 63 28 10 39 32 31 62h32V650" />
        <path id="minimalArchInner" d="M98 650V254H127C120 230 129 211 153 202c4-31 24-51 54-57 9-27 32-46 70-50 6-14 14-22 23-22s17 8 23 22c38 4 61 23 70 50 30 6 50 26 54 57 24 9 33 28 26 52h29V650" />
      </defs>
      <use href="#minimalArch" className="monogram-arch-outline" />
      <use href="#minimalArchInner" className="monogram-arch-outline monogram-arch-outline--inner" />
      <text className="monogram-r" x="260" y="394">R</text>
      <text className="monogram-ampersand" x="300" y="387">&amp;</text>
      <text className="monogram-r" x="340" y="394">R</text>
      <g className="lotus-mark" transform="translate(300 450)">
        <path d="M0 11C-13 4-15-8-8-17-3-10-1-1 0 11Zm0 0C-12 4-24 7-27 14-18 20-8 18 0 11Zm0 0c12-7 24-4 27 3-9 6-19 4-27-3Zm0 0c-1-13 4-22 0-29-5 8-7 18 0 29Z" />
        <path d="M-31 21H31" />
      </g>
      <path className="monogram-arch-base" d="M76 650H524" />
    </svg>
  );
}

function Welcome({ onOpen }) {
  const [opening, setOpening] = useState(false);

  function openInvitation() {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 1200);
  }

  return (
    <div className={`welcome${opening ? ' welcome--opening' : ''}`} role="dialog" aria-modal="true" aria-label="Wedding invitation welcome">
      <div className="welcome-grain" aria-hidden="true" />
      <div className="welcome-frame">
        <div className="welcome-copy">
          <span className="eyebrow">With the love and blessings of our families</span>
          <h1>Rashmi <span>&amp;</span> Rupam</h1>
          <FloralDivider />
          <p className="welcome-invite">Joyfully invite you to celebrate<br />their wedding</p>
        </div>
        <div className="welcome-countdown-wrap">
          <Countdown />
        </div>
        <button className="open-button" type="button" onClick={openInvitation} disabled={opening}>
          <span className="button-seal" aria-hidden="true">✦</span>
          <span>{opening ? 'Your invitation awaits' : 'Enter the celebration'}</span>
          <span className="button-arrow" aria-hidden="true">↓</span>
        </button>
        <span className="welcome-footnote">A celebration of love, family &amp; forever</span>
      </div>
    </div>
  );
}

function EventCard({ event, index }) {
  return (
    <article data-reveal className={`event-card event-card--animated${index % 2 ? ' event-card--reverse' : ''}`}>
      <span className="event-bg-motion" aria-hidden="true" />
      <div className="event-art-wrap">
      <div className={`event-art-frame${event.cropBottom ? ' event-art-frame--crop-bottom' : ''}`}>
          <img src={event.image} alt={event.alt} loading="lazy" />
        </div>
        <span className="corner corner--tl" aria-hidden="true" />
        <span className="corner corner--tr" aria-hidden="true" />
        <span className="corner corner--bl" aria-hidden="true" />
        <span className="corner corner--br" aria-hidden="true" />
      </div>
      <div className="event-details">
        <p className="event-kicker">The celebration continues</p>
        <h3>{event.title}</h3>
        <FloralDivider small />
        <p className="event-time">{event.time}</p>
        <p className="event-venue">{event.venue}</p>
        <a className="map-link" href={event.map} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" /><circle cx="12" cy="9" r="2.3" /></svg>
          <span>View location</span>
          <span className="map-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function Invitation({ visible }) {
  useEffect(() => {
    const root = document.documentElement;
    const palette = ['#f5f1e6', '#b7d8cf', '#f0e5d1', '#e2e8d3', '#f4edc9', '#d1dfeb', '#e6caca', '#f5eee3'];
    const anchors = [
      document.querySelector('.page-header'),
      document.querySelector('.invitation-art'),
      document.querySelector('.family-art'),
      ...document.querySelectorAll('.event-card'),
      document.querySelector('.page-footer'),
    ].filter(Boolean).map((element, index) => ({ element, color: palette[index] }));
    let frame = 0;
    const toRgb = (hex) => hex.match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16));
    const mix = (first, second, amount) => {
      const a = toRgb(first);
      const b = toRgb(second);
      return `rgb(${a.map((channel, index) => Math.round(channel + (b[index] - channel) * amount)).join(' ')})`;
    };
    const updateBackground = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + window.innerHeight * .42;
        const stops = anchors.map(({ element, color }) => ({
          y: element.getBoundingClientRect().top + window.scrollY,
          color,
        }));
        let index = stops.findIndex((stop) => stop.y > marker);
        if (index < 0) index = stops.length - 1;
        const previous = stops[Math.max(0, index - 1)];
        const next = stops[index] || previous;
        const span = next.y - previous.y;
        const amount = span > 0 ? Math.min(1, Math.max(0, (marker - previous.y) / span)) : 0;
        root.style.setProperty('--page-bg', mix(previous.color, next.color, amount));
      });
    };
    updateBackground();
    window.addEventListener('scroll', updateBackground, { passive: true });
    window.addEventListener('resize', updateBackground);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateBackground);
      window.removeEventListener('resize', updateBackground);
      root.style.removeProperty('--page-bg');
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => {
        section.classList.add('is-visible');
        if (section.classList.contains('event-card')) section.classList.add('is-in-view');
      });
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (entry.target.classList.contains('event-card')) {
            entry.target.classList.add('is-in-view');
          } else {
            observer.unobserve(entry.target);
          }
        } else if (entry.target.classList.contains('event-card')) {
          entry.target.classList.remove('is-in-view');
        }
      });
    }, { threshold: 0.14 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="invitation" aria-hidden={!visible} inert={!visible}>
      <header className="page-header">
        <div className="header-ornament" aria-hidden="true"><span>R</span><i>&amp;</i><span>R</span></div>
        <p className="eyebrow">Together with their families</p>
        <h1>Rashmi <span>&amp;</span> Rupam</h1>
        <FloralDivider />
        <p className="header-note">Invite you to share in the joy<br />of their wedding celebration</p>
      </header>

      <section className="invitation-art" aria-label="Wedding invitation" data-reveal>
        <div className="cover-frame cover-frame--hero">
          <img src={coverImage} alt="Wedding invitation cover for Rashmi and Rupam, framed by flowers and an ornamental arch" fetchPriority="high" />
          {[0, 1, 2, 3].map((corner) => (
            <span className={`cover-corner cover-corner--${corner}`} aria-hidden="true" key={corner}>
              <svg viewBox="0 0 40 40"><path d="M4 36V18C4 10 10 4 18 4h18M5 27c6 0 10-4 10-10M13 9c0 5 3 8 8 8M20 5c0 4 3 7 7 7M8 31c5-1 8-4 9-9M12 23c-4-1-6-4-6-7 4 0 7 2 8 6M22 8c-1-4 1-7 4-9 2 4 1 7-2 10M24 16c4-1 7 1 9 4-4 2-7 1-10-2" /></svg>
            </span>
          ))}
        </div>
      </section>
      <section className="family-art" aria-label="Family invitation" data-reveal>
        <div className="family-label"><span>With the blessings of our loved ones</span></div>
        <div className="cover-frame cover-frame--family"><img src={familyInviteImage} alt="Family invitation for the wedding of Rashmi and Rupam" loading="lazy" /></div>
      </section>

      <section className="celebrations" aria-labelledby="celebrations-heading">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Save a place in your heart</p>
          <h2 id="celebrations-heading">The Celebrations</h2>
          <FloralDivider />
          <p>We would be delighted to celebrate these special moments with you.</p>
        </div>
        <div className="event-list">
          {events.map((event, index) => <EventCard key={event.title} event={event} index={index} />)}
        </div>
      </section>

      <footer className="page-footer" data-reveal>
        <FloralDivider />
        <p className="footer-script">With love,</p>
        <p className="footer-names">Rashmi <span>&amp;</span> Rupam</p>
        <p className="footer-thanks">We cannot wait to celebrate with you.</p>
      </footer>
    </main>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    window.history.replaceState(null, '', window.location.href);

    const returnToTop = () => window.scrollTo(0, 0);
    const handlePopState = (event) => {
      setOpened(Boolean(event.state?.weddingInvitationOpen));
      returnToTop();
    };

    returnToTop();
    window.addEventListener('pageshow', returnToTop);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.history.scrollRestoration = previousRestoration;
      window.removeEventListener('pageshow', returnToTop);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('invitation-open', opened);
    return () => document.body.classList.remove('invitation-open');
  }, [opened]);

  function openInvitation() {
    window.history.pushState({ weddingInvitationOpen: true }, '', window.location.href);
    window.scrollTo(0, 0);
    setOpened(true);
  }

  return (
    <>
      <Invitation visible={opened} />
      {!opened && <Welcome onOpen={openInvitation} />}
      <Analytics />
    </>
  );
}
