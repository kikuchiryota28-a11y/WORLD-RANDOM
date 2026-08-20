import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { destinations, type Destination } from './data/destinations';

type Phase = 'welcome' | 'revealing' | 'destination';

function App() {
  const [phase, setPhase] = useState<Phase>('welcome');
  const [destination, setDestination] = useState<Destination | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    document.title = 'WORLD RANDOM — a small journey';
    const description = 'A quiet, spontaneous journey to somewhere unexpected.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const chooseDestination = () => {
    const available = destination
      ? destinations.filter((item) => item.id !== destination.id && item.image)
      : destinations.filter((item) => item.image);
    const next = destination ? available[Math.floor(Math.random() * available.length)] : available[0];
    if (!next) {
      return;
    }
    setDestination(next);
    setPhase('revealing');
    timerRef.current = window.setTimeout(() => setPhase('destination'), 1350);
  };

  if (phase === 'revealing') {
    return (
      <main className="world-app" data-testid="screen-revealing">
        <section className="reveal-view" aria-live="polite">
          <div className="reveal-core">
            <div className="eyebrow" style={{ color: '#bc6048' }}>WORLD RANDOM / OPENING</div>
            <h1 className="reveal-title">WHERE WILL<br />YOU GO?</h1>
            <div className="reveal-line" />
            <p className="reveal-caption">one small surprise, coming into focus</p>
          </div>
        </section>
      </main>
    );
  }

  if (phase === 'destination' && destination) {
    return (
      <main className="world-app" data-testid="screen-destination">
        <section className="destination-view">
          <div className="destination-photo">
            <span className="photo-note">A VIEW FROM SOMEWHERE / 01</span>
            <img data-testid="img-destination" src={destination.image} alt={`${destination.city}, ${destination.country}`} />
              <span className="photo-index">NO. {String(destinations.findIndex((item) => item.id === destination.id) + 1).padStart(2, '0')} / {destinations.length}</span>
          </div>
          <div className="destination-info">
            <header className="info-header">
              <span className="brandmark">WORLD RANDOM</span>
              <span className="eyebrow">A SMALL JOURNEY</span>
            </header>
            <div className="destination-heading">
              <div className="destination-country">
                <span className="destination-flag" data-testid="text-destination-flag">{destination.flag}</span>
                <span className="destination-country-name" data-testid="text-destination-country">{destination.country}</span>
              </div>
              <h1 className="destination-city" data-testid="text-destination-city">{destination.city}</h1>
              <p className="destination-tagline" data-testid="text-destination-tagline">{destination.tagline}</p>
            </div>
            <div className="details-grid">
              <div className="detail-block">
                <div className="eyebrow">DID YOU KNOW?</div>
                <p data-testid="text-destination-fact">{destination.fact}</p>
              </div>
              <div className="detail-block">
                <div className="eyebrow">WHY VISIT?</div>
                <ul className="reason-list" data-testid="list-destination-reasons">
                  {destination.reasons.slice(0, 3).map((reason, index) => (
                    <li key={reason} data-testid={`text-reason-${index}`}>{reason}</li>
                  ))}
                </ul>
              </div>
            </div>
            <button className="discover-button" type="button" onClick={chooseDestination} data-testid="button-discover-another">
              <span>DISCOVER ANOTHER</span>
              <span aria-hidden="true"><ArrowRight size={18} strokeWidth={1.5} /></span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="world-app" data-testid="screen-welcome">
      <section className="welcome-view">
        <div className="welcome-orbit" aria-hidden="true"><span className="welcome-dot" /></div>
        <div className="welcome-content">
          <div className="welcome-kicker eyebrow">A QUIET TRAVEL RITUAL</div>
          <h1 className="welcome-title" data-testid="text-brand">WORLD <span>RANDOM</span></h1>
          <p className="welcome-subtitle">Your next adventure awaits.</p>
          <p className="welcome-note">Discover somewhere unexpected.<br />No plans required.</p>
          <button className="circle-button" type="button" onClick={chooseDestination} data-testid="button-explore">
            EXPLORE
          </button>
        </div>
        <div className="welcome-footer">
          <span>Curiosity, by chance</span>
          <span>{destinations.length} places to begin</span>
        </div>
      </section>
    </main>
  );
}

export default App;