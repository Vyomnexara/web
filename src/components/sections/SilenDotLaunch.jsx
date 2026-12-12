import logo from '../../assets/silendot/silendot-logo-card-light.svg'
import homeScreen from '../../assets/silendot/silendot-home-screen.png'
import googlePlayBadge from '../../assets/silendot/google-play-badge.png'
import appStoreBadge from '../../assets/silendot/app-store-badge.svg'
import './SilenDotLaunch.css'

const SITE = 'https://silendot.com'
const PLAY_URL = SITE
const APP_STORE_URL = SITE

const POINTS = [
  {
    title: 'Billing Counter',
    text: 'Show a barcode at checkout. The cashier scans your name, number, email, and other details without you saying them out loud.',
  },
  {
    title: 'Identity Hub',
    text: 'QR codes for your personal, social and work details. Each one shares only what you choose.',
  },
  {
    title: 'Works offline',
    text: 'Your barcodes open instantly, even with no signal at the counter.',
  },
]

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5.5c0 4.4-3 7.9-7 9.5-4-1.6-7-5.1-7-9.5V6z" />
      <circle cx="12" cy="11" r="1.8" />
      <path d="M12 12.8v2.7" />
    </g>
  </svg>
)

const BoltIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13 2.5L4.5 13.5h6.5l-1 8 8.5-11h-6.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
)

const QrIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
    </g>
    <g fill="currentColor">
      <rect x="14" y="14" width="2.6" height="2.6" rx=".5" />
      <rect x="17.4" y="17.4" width="2.6" height="2.6" rx=".5" />
      <rect x="17.4" y="14" width="2.6" height="2.6" rx=".5" />
      <rect x="14" y="17.4" width="2.6" height="2.6" rx=".5" />
    </g>
  </svg>
)

const BarcodeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="currentColor">
      <rect x="3" y="5" width="2" height="14" rx=".5" />
      <rect x="6.5" y="5" width="1" height="14" rx=".5" />
      <rect x="9" y="5" width="2.5" height="14" rx=".5" />
      <rect x="13" y="5" width="1" height="14" rx=".5" />
      <rect x="15.5" y="5" width="1.5" height="14" rx=".5" />
      <rect x="18.5" y="5" width="2.5" height="14" rx=".5" />
    </g>
  </svg>
)

const HIGHLIGHTS = [
  { title: 'Privacy in public', text: 'Nobody in the queue hears your number.', Icon: ShieldIcon },
  { title: 'Error-free billing info', text: 'No misheard digits on your bill.', Icon: BarcodeIcon },
  { title: 'Move fast', text: 'One scan replaces spelling out your details.', Icon: BoltIcon },
  { title: 'Share contacts by QR', text: 'Others scan your QR to save your details, only after you tap Allow.', Icon: QrIcon },
]

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
    </g>
  </svg>
)

const SignalIcon = () => (
  <svg viewBox="0 0 46 30" aria-hidden="true">
    <g fill="currentColor">
      <rect x="0" y="20" width="8" height="10" rx="2" />
      <rect x="12" y="14" width="8" height="16" rx="2" />
      <rect x="24" y="7" width="8" height="23" rx="2" />
      <rect x="36" y="0" width="8" height="30" rx="2" />
    </g>
  </svg>
)

const WifiIcon = () => (
  <svg viewBox="0 0 42 30" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
      <path d="M4 11a25 25 0 0 1 34 0" />
      <path d="M11 18a15 15 0 0 1 20 0" />
    </g>
    <circle cx="21" cy="25" r="4" fill="currentColor" />
  </svg>
)

const BatteryIcon = () => (
  <svg viewBox="0 0 64 30" aria-hidden="true">
    <rect x="1.5" y="1.5" width="54" height="27" rx="8" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="3" />
    <rect x="6" y="6" width="45" height="18" rx="4.5" fill="currentColor" />
    <rect x="58.5" y="10" width="4" height="10" rx="2" fill="currentColor" fillOpacity=".45" />
  </svg>
)

const SilenDotLaunch = () => (
  <section className="sdl" aria-labelledby="sdl-title">
    <p className="sdl-kicker">Our new Product</p>
    <div className="sdl-inner">
      <div className="sdl-copy">
        <h2 id="sdl-title" className="sdl-logo">
          <img src={logo} alt="SilenDot. Scan smart, move fast" />
        </h2>

        <p className="sdl-lead">Share your details by code, not out loud.</p>

        <ul className="sdl-points">
          {POINTS.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </li>
          ))}
        </ul>

        <div className="sdl-actions">
          <a href={PLAY_URL} target="_blank" rel="noreferrer" className="sdl-badge sdl-badge-play">
            <img src={googlePlayBadge} alt="Get it on Google Play" />
          </a>
          <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="sdl-badge sdl-badge-apple">
            <img src={appStoreBadge} alt="Download on the App Store" />
          </a>
          <a href={SITE} target="_blank" rel="noreferrer" className="sdl-site">
            <GlobeIcon />
            silendot.com
          </a>
        </div>
      </div>

      <div className="sdl-visual">
        <div className="sdl-phone">
          <div className="sdl-screen">
            <div className="sdl-status" aria-hidden="true">
              <span>9:41</span>
              <span className="sdl-status-icons">
                <SignalIcon />
                <WifiIcon />
                <BatteryIcon />
              </span>
            </div>
            <div className="sdl-island" aria-hidden="true" />
            <img src={homeScreen} alt="SilenDot home screen with Billing Counter and Identity Hub" />
          </div>
        </div>
      </div>

      <ul className="sdl-highlights">
        {HIGHLIGHTS.map(({ title, text, Icon }) => (
          <li key={title}>
            <span className="sdl-highlight-icon">
              <Icon />
            </span>
            <span>
              <strong>{title}</strong>
              <span>{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default SilenDotLaunch
