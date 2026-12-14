import { useState, useMemo } from 'react';
import lightRoastImg from '../assets/Light.png';
import mediumRoastImg from '../assets/Medium.png';
import darkRoastImg from '../assets/Dark.png';

const INDIAN_COFFEE_PACKETS = [
  {
    id: 'sip-magic-classic',
    roaster: 'SIP Magic',
    url: 'https://sipmagic.in/',
    packetName: 'Rich Roasted Ground Coffee',
    tier: 'Everyday Value',
    origin: 'Chikmagalur & Coorg, Karnataka',
    packInfo: '250g Pack • Everyday Ground Blend',
    roast: 'Medium-Dark Roast',
    vector: [2.0, 8.5, 8.0],
    notes: ['Roasted Cocoa', 'Toasted Caramel', 'Warm Spice'],
    recommendedGrind: 'South Indian Filter / Channi (Strainer) / Moka Pot',
    summary:
      'An approachable, wallet-friendly daily driver built for easy home brewing—smooth, rich, and comforting with hot milk or black.',
  },
  {
    id: 'coffee-circus-everyday',
    roaster: 'Coffee Circus',
    url: 'https://www.thecoffeecircus.com/',
    packetName: 'House Roast Signature Blend',
    tier: 'Everyday Value',
    origin: 'Karnataka Estates, India',
    packInfo: '250g Bag • 100% Arabica',
    roast: 'Medium Roast',
    vector: [4.5, 8.5, 5.5],
    notes: ['Milk Chocolate', 'Roasted Hazelnut', 'Brown Sugar'],
    recommendedGrind: 'French Press / AeroPress / Moka Pot',
    summary:
      'Balanced, nutty, and effortlessly smooth—designed to help everyday instant-coffee drinkers switch to fresh ground beans without breaking the bank.',
  },
  {
    id: 'maverick-farmer-parama',
    roaster: 'Maverick & Farmer',
    url: 'https://www.maverickandfarmer.com/',
    packetName: 'Parama / Milk-Friendly Estate Roast',
    tier: 'Everyday Value',
    origin: 'Pollibetta, Coorg',
    packInfo: '250g Bag • Farmer-Owned Specialty',
    roast: 'Medium-Dark Roast',
    vector: [3.5, 9.0, 6.5],
    notes: ['Dark Chocolate', 'Toffee', 'Roasted Almond'],
    recommendedGrind: 'French Press / Espresso / Cold Brew',
    summary:
      'Grown and roasted directly by the farmers in Coorg. Velvety, sweet, and full-bodied—holds up beautifully in lattes, flat whites, and cold brews.',
  },
  {
    id: 'corridor-seven-august',
    roaster: 'Corridor Seven Coffee Roasters',
    url: 'https://corridorseven.coffee/',
    packetName: 'August / Riverdale Estate Roast',
    tier: 'Everyday Value',
    origin: 'Yercaud / Chikmagalur',
    packInfo: '250g Bag • Small-Batch Specialty',
    roast: 'Medium Roast',
    vector: [6.5, 8.0, 4.5],
    notes: ['Caramel', 'Red Apple', 'Sweet Cocoa'],
    recommendedGrind: 'Pour-Over (V60) / AeroPress / French Press',
    summary:
      'Clean, sweet, and lively without harsh bitterness—gives you genuine single-estate specialty character at an accessible everyday price.',
  },
  {
    id: 'araku-signature',
    roaster: 'ARAKU Coffee',
    url: 'https://www.arakucoffee.in/',
    packetName: 'Signature (Organic Medium)',
    tier: 'Everyday Value',
    origin: 'Araku Valley, Andhra Pradesh',
    packInfo: '250g Bag • 100% Organic Arabica',
    roast: 'Medium Roast',
    vector: [6.0, 8.0, 4.0],
    notes: ['Honey Caramel', 'Sweet Lime', 'Milk Chocolate'],
    recommendedGrind: 'Pour-Over (V60) / French Press / AeroPress',
    summary:
      'Regeneratively farmed in the Eastern Ghats. Delivers silky caramel sweetness paired with a clean, refreshing citrus lift.',
  },
  {
    id: 'greysoul-microlot',
    roaster: 'Grey Soul Coffee Roasters',
    url: 'https://greysoul.coffee/',
    packetName: 'Single-Estate Naturals / Anaerobic Micro-Lot',
    tier: 'Specialty Micro-Lot',
    origin: 'High-Elevation Indian Micro-Lots',
    packInfo: '250g Bag • Small-Batch Specialty',
    roast: 'Light-Medium Roast',
    vector: [9.5, 5.0, 2.0],
    notes: ['Ripe Stone Fruit', 'Berry Jam', 'Cacao Nibs'],
    recommendedGrind: 'V60 Pour-Over / AeroPress (Black)',
    summary:
      'Experimental, fruit-forward specialty roasting at its finest—juicy, aromatic, and complex, brewed best black to taste every layered fruit note.',
  },
  {
    id: 'korebi-reserve',
    roaster: 'Korebi Coffee Roasters',
    url: 'https://korebi.coffee/',
    packetName: 'Single-Origin Reserve Lot',
    tier: 'Specialty Micro-Lot',
    origin: 'Selected Indian Highland Estates',
    packInfo: '250g Bag • Precision-Roasted Arabica',
    roast: 'Light Roast',
    vector: [9.0, 4.0, 2.0],
    notes: ['Floral Citrus', 'Cane Sugar', 'Crisp Pear'],
    recommendedGrind: 'V60 Pour-Over / Iced Filter',
    summary:
      'Delicate, vibrant, and ultra-clean—crafted for drinkers who love bright, tea-like clarity and nuanced origin sweetness.',
  },
];

const ROAST_LEVELS = [
  {
    id: 'light',
    name: 'Light Roast',
    image: lightRoastImg,
    beanLook: 'Light tan, dry matte surface (no oil)',
    flavor: 'Fruity, floral, citrusy & tea-like',
    acidity: 'High',
    body: 'Light & crisp',
    caffeineNote: 'Slightly higher caffeine per scoop (denser beans)',
  },
  {
    id: 'medium',
    name: 'Medium Roast',
    image: mediumRoastImg,
    beanLook: 'Rich chestnut brown, mostly dry surface',
    flavor: 'Caramel, toasted nuts, milk chocolate & balanced sweetness',
    acidity: 'Balanced',
    body: 'Smooth & rounded',
    caffeineNote: 'The sweet spot for 90% of beginners',
  },
  {
    id: 'dark',
    name: 'Dark Roast',
    image: darkRoastImg,
    beanLook: 'Deep espresso brown/black with shiny surface oils',
    flavor: 'Smoky, bittersweet dark chocolate, bold & earthy',
    acidity: 'Very Low',
    body: 'Heavy & syrupy',
    caffeineNote: 'Boldest roast taste, slightly lower caffeine by weight',
  },
];

function calculateCosineMatch(userVec, packetVec) {
  const dot = userVec.reduce((sum, val, i) => sum + val * packetVec[i], 0);
  const magUser = Math.sqrt(userVec.reduce((sum, val) => sum + val * val, 0));
  const magPacket = Math.sqrt(packetVec.reduce((sum, val) => sum + val * val, 0));
  if (magUser === 0 || magPacket === 0) return 0;
  return Math.round((dot / (magUser * magPacket)) * 100);
}

function getSliderDescriptor(type, val) {
  if (type === 'acidity') {
    if (val <= 3) return 'Low Acidity • Smooth';
    if (val <= 6) return 'Balanced Lift';
    if (val <= 8) return 'Bright & Citrusy';
    return 'Juicy & Berry-Forward';
  }
  if (type === 'chocolate') {
    if (val <= 3) return 'Light & Tea-Like';
    if (val <= 6) return 'Subtle Caramel';
    if (val <= 8) return 'Nutty & Chocolatey';
    return 'Rich Dark Cacao';
  }
  if (type === 'roast') {
    if (val <= 3) return 'Gentle & Mellow';
    if (val <= 6) return 'Medium & Rounded';
    if (val <= 8) return 'Bold & Full-Bodied';
    return 'Heavy & Smoky Punch';
  }
  return '';
}

function getTrackBackground(val, min = 1, max = 10) {
  const pct = ((val - min) / (max - min)) * 100;
  return `linear-gradient(to right, var(--coffee-accent, #6f4e37) 0%, var(--coffee-accent, #6f4e37) ${pct}%, rgba(111, 78, 55, 0.18) ${pct}%, rgba(111, 78, 55, 0.18) 100%)`;
}

function BeansAndRoasts({ setActiveTab }) {
  const [acidity, setAcidity] = useState(4);
  const [chocolate, setChocolate] = useState(8);
  const [roastPunch, setRoastPunch] = useState(6);
  const [tierFilter, setTierFilter] = useState('All');
  const [selectedRoast, setSelectedRoast] = useState('medium');

  const topMatch = useMemo(() => {
    const userVector = [acidity, chocolate, roastPunch];
    const ranked = INDIAN_COFFEE_PACKETS.filter(
      (packet) => tierFilter === 'All' || packet.tier === tierFilter
    )
      .map((packet) => ({
        ...packet,
        matchScore: calculateCosineMatch(userVector, packet.vector),
      }))
      .sort((a, b) => b.matchScore - a.matchScore);

    return ranked[0];
  }, [acidity, chocolate, roastPunch, tierFilter]);

  const activeRoast = ROAST_LEVELS.find((r) => r.id === selectedRoast);
  const totalPalate = acidity + chocolate + roastPunch;

  const applyPreset = (a, c, r) => {
    setAcidity(a);
    setChocolate(c);
    setRoastPunch(r);
  };

  return (
    <div className="py-1 py-md-2">
      <div className="p-3 p-sm-4 rounded-4 surface-panel mb-4">
        <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
          CURATED INDIAN ROASTERS • PACKET MATCHER
        </span>
        <h1 className="h2 fw-bold mb-1">Beans &amp; Roasts</h1>
        <p className="text-body-secondary mb-0">
          Dial in your taste preferences to find the exact coffee packet to buy next—from everyday value bags to specialty micro-lots.
        </p>
      </div>

      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel mb-4 mb-md-5">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
          <div>
            <span className="font-monospace text-coffee small text-uppercase fw-bold">
              Packet Recommender
            </span>
            <h2 className="h3 fw-bold mt-1 mb-1">Find Your Next Coffee Packet</h2>
            <p className="text-body-secondary small mb-0">
              Adjust your flavor sliders or filter by budget tier to match your ideal Indian roaster packet.
            </p>
          </div>

          <div className="surface-inset rounded-pill p-1 d-inline-flex flex-wrap gap-1 align-self-start">
            {['All', 'Everyday Value', 'Specialty Micro-Lot'].map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold border-0 ${
                  tierFilter === tier ? 'btn-coffee shadow-sm' : 'text-body-secondary bg-transparent'
                }`}
                style={{ fontSize: '0.78rem' }}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2 mb-4 pb-3 border-bottom">
          <span className="small font-monospace text-body-secondary fw-bold">Quick Presets:</span>
          <button
            type="button"
            onClick={() => applyPreset(3, 9, 6)}
            className="btn btn-sm btn-outline-secondary rounded-pill px-3"
          >
            Chocolate &amp; Nutty
          </button>
          <button
            type="button"
            onClick={() => applyPreset(9, 4, 2)}
            className="btn btn-sm btn-outline-secondary rounded-pill px-3"
          >
            Fruity &amp; Floral
          </button>
          <button
            type="button"
            onClick={() => applyPreset(2, 8, 9)}
            className="btn btn-sm btn-outline-secondary rounded-pill px-3"
          >
            Bold &amp; Milk-Friendly
          </button>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="p-3 p-md-4 rounded-4 surface-inset h-100 d-flex flex-column justify-content-between gap-3">
              <div className="d-flex justify-content-between align-items-center pb-2 border-bottom">
                <span className="font-monospace small fw-bold text-coffee text-uppercase">
                  Your Palate Profile
                </span>
                <button
                  type="button"
                  onClick={() => applyPreset(4, 8, 6)}
                  className="btn btn-sm btn-link text-decoration-none text-body-secondary p-0 font-monospace"
                  style={{ fontSize: '0.75rem' }}
                >
                  &#8634; Reset
                </button>
              </div>

              <div>
                <div className="d-flex justify-content-between align-items-center mb-1 gap-2">
                  <label htmlFor="acidityRange" className="fw-bold small mb-0">
                    Fruity &amp; Bright
                  </label>
                  <span className="badge bg-coffee-tint text-coffee border border-coffee font-monospace">
                    {getSliderDescriptor('acidity', acidity)} ({acidity}/10)
                  </span>
                </div>

                <div className="d-flex align-items-center gap-2 my-2">
                  <button
                    type="button"
                    aria-label="Decrease acidity"
                    onClick={() => setAcidity((v) => Math.max(1, v - 1))}
                    className="btn btn-sm btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '24px', height: '24px', lineHeight: 1 }}
                  >
                    &minus;
                  </button>

                  <input
                    id="acidityRange"
                    type="range"
                    className="coffee-range"
                    min="1"
                    max="10"
                    value={acidity}
                    onChange={(e) => setAcidity(Number(e.target.value))}
                    style={{ background: getTrackBackground(acidity) }}
                  />

                  <button
                    type="button"
                    aria-label="Increase acidity"
                    onClick={() => setAcidity((v) => Math.min(10, v + 1))}
                    className="btn btn-sm btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '24px', height: '24px', lineHeight: 1 }}
                  >
                    +
                  </button>
                </div>

                <div
                  className="d-flex justify-content-between text-body-secondary"
                  style={{ fontSize: '0.7rem' }}
                >
                  <span>1 • Mellow</span>
                  <span>5 • Balanced</span>
                  <span>10 • Citrus/Berry</span>
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between align-items-center mb-1 gap-2">
                  <label htmlFor="chocolateRange" className="fw-bold small mb-0">
                    Chocolatey &amp; Nutty
                  </label>
                  <span className="badge bg-coffee-tint text-coffee border border-coffee font-monospace">
                    {getSliderDescriptor('chocolate', chocolate)} ({chocolate}/10)
                  </span>
                </div>

                <div className="d-flex align-items-center gap-2 my-2">
                  <button
                    type="button"
                    aria-label="Decrease chocolate sweetness"
                    onClick={() => setChocolate((v) => Math.max(1, v - 1))}
                    className="btn btn-sm btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '24px', height: '24px', lineHeight: 1 }}
                  >
                    &minus;
                  </button>

                  <input
                    id="chocolateRange"
                    type="range"
                    className="coffee-range"
                    min="1"
                    max="10"
                    value={chocolate}
                    onChange={(e) => setChocolate(Number(e.target.value))}
                    style={{ background: getTrackBackground(chocolate) }}
                  />

                  <button
                    type="button"
                    aria-label="Increase chocolate sweetness"
                    onClick={() => setChocolate((v) => Math.min(10, v + 1))}
                    className="btn btn-sm btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '24px', height: '24px', lineHeight: 1 }}
                  >
                    +
                  </button>
                </div>

                <div
                  className="d-flex justify-content-between text-body-secondary"
                  style={{ fontSize: '0.7rem' }}
                >
                  <span>1 • Clean/Light</span>
                  <span>5 • Caramel</span>
                  <span>10 • Rich Cacao</span>
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between align-items-center mb-1 gap-2">
                  <label htmlFor="roastRange" className="fw-bold small mb-0">
                    Bold &amp; Roasty Punch
                  </label>
                  <span className="badge bg-coffee-tint text-coffee border border-coffee font-monospace">
                    {getSliderDescriptor('roast', roastPunch)} ({roastPunch}/10)
                  </span>
                </div>

                <div className="d-flex align-items-center gap-2 my-2">
                  <button
                    type="button"
                    aria-label="Decrease roast punch"
                    onClick={() => setRoastPunch((v) => Math.max(1, v - 1))}
                    className="btn btn-sm btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '24px', height: '24px', lineHeight: 1 }}
                  >
                    &minus;
                  </button>

                  <input
                    id="roastRange"
                    type="range"
                    className="coffee-range"
                    min="1"
                    max="10"
                    value={roastPunch}
                    onChange={(e) => setRoastPunch(Number(e.target.value))}
                    style={{ background: getTrackBackground(roastPunch) }}
                  />

                  <button
                    type="button"
                    aria-label="Increase roast punch"
                    onClick={() => setRoastPunch((v) => Math.min(10, v + 1))}
                    className="btn btn-sm btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '24px', height: '24px', lineHeight: 1 }}
                  >
                    +
                  </button>
                </div>

                <div
                  className="d-flex justify-content-between text-body-secondary"
                  style={{ fontSize: '0.7rem' }}
                >
                  <span>1 • Gentle</span>
                  <span>5 • Medium</span>
                  <span>10 • Smoky/Heavy</span>
                </div>
              </div>

              <div className="pt-2 border-top">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="text-body-secondary" style={{ fontSize: '0.72rem' }}>
                    Flavor Balance Mix:
                  </span>
                  <span className="font-monospace text-coffee" style={{ fontSize: '0.72rem' }}>
                    [{acidity}, {chocolate}, {roastPunch}]
                  </span>
                </div>
                <div className="progress rounded-pill" style={{ height: '7px' }}>
                  <div
                    className="progress-bar"
                    style={{
                      width: `${(acidity / totalPalate) * 100}%`,
                      backgroundColor: '#d97706',
                    }}
                    title="Fruity & Bright"
                  />
                  <div
                    className="progress-bar"
                    style={{
                      width: `${(chocolate / totalPalate) * 100}%`,
                      backgroundColor: '#78350f',
                    }}
                    title="Chocolatey & Nutty"
                  />
                  <div
                    className="progress-bar"
                    style={{
                      width: `${(roastPunch / totalPalate) * 100}%`,
                      backgroundColor: '#29170d',
                    }}
                    title="Bold & Roasty"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="p-3 p-md-4 rounded-4 bg-coffee-tint border border-coffee h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <span
                      className="badge rounded-pill px-3 py-2 font-monospace"
                      style={{ backgroundColor: 'var(--coffee-accent)', color: '#fff' }}
                    >
                      {topMatch.matchScore}% PALATE MATCH
                    </span>
                    <span className="badge surface-inset text-coffee rounded-pill font-monospace">
                      {topMatch.tier}
                    </span>
                  </div>
                  <span className="small font-monospace text-body-secondary">
                    {topMatch.packInfo}
                  </span>
                </div>

                <div className="small font-monospace text-coffee fw-bold text-uppercase">
                  {topMatch.roaster}
                </div>
                <h3 className="fw-bold mb-1">{topMatch.packetName}</h3>
                <p className="small text-body-secondary mb-3">{topMatch.origin}</p>
                <p className="text-body mb-4">{topMatch.summary}</p>

                <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                  <span className="small fw-bold text-body-secondary">On the Bag:</span>
                  {topMatch.notes.map((note, idx) => (
                    <span
                      key={idx}
                      className="badge rounded-pill surface-inset text-body fw-medium"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-3 surface-inset d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
                <span className="small">
                  <strong className="text-coffee">Select Grind:</strong> {topMatch.recommendedGrind}
                </span>

                <div className="d-flex flex-wrap gap-2 flex-shrink-0">
                  <a
                    href={topMatch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-coffee rounded-pill px-3 fw-semibold"
                  >
                    Visit Roaster &#8599;
                  </a>
                  {setActiveTab && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('brewing')}
                      className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                    >
                      Brew Guide
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel mb-4 mb-md-5">
        <div className="mb-4">
          <span className="font-monospace text-coffee small text-uppercase fw-bold">
            The Heat Transformation
          </span>
          <h2 className="h3 fw-bold mt-1 mb-1">Light vs. Medium vs. Dark Roast</h2>
          <p className="text-body-secondary small mb-0">
            All coffee starts as a green seed. Tap each roast photo to see how roasting time transforms bean color, oils, and flavor.
          </p>
        </div>

        <div className="row g-2 g-md-3 mb-4">
          {ROAST_LEVELS.map((roast) => {
            const isSelected = selectedRoast === roast.id;
            return (
              <div className="col-4" key={roast.id}>
                <button
                  type="button"
                  onClick={() => setSelectedRoast(roast.id)}
                  className={`btn w-100 p-0 rounded-4 overflow-hidden text-center transition ${
                    isSelected
                      ? 'border border-coffee border-2 shadow-sm bg-coffee-tint'
                      : 'surface-inset'
                  }`}
                >
                  <img
                    src={roast.image}
                    alt={roast.name}
                    className="w-100"
                    style={{
                      height: '115px',
                      objectFit: 'cover',
                    }}
                  />
                  <div className="py-2 px-1 px-sm-2">
                    <span className={`fw-bold small ${isSelected ? 'text-coffee' : 'text-body'}`}>
                      {roast.name}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        <div className="p-3 p-md-4 rounded-4 bg-coffee-tint border border-coffee">
          <div className="row g-3 align-items-center">
            <div className="col-md-6">
              <h4 className="fw-bold mb-1">{activeRoast.name}</h4>
              <p className="small text-coffee font-monospace mb-2">{activeRoast.beanLook}</p>
              <p className="mb-0 fw-medium">{activeRoast.flavor}</p>
            </div>

            <div className="col-md-6">
              <ul className="list-unstyled mb-0 small p-3 rounded-3 surface-inset">
                <li className="d-flex justify-content-between py-1 border-bottom">
                  <span className="text-body-secondary">Acidity / Brightness:</span>
                  <strong className="text-coffee">{activeRoast.acidity}</strong>
                </li>
                <li className="d-flex justify-content-between py-1 border-bottom">
                  <span className="text-body-secondary">Mouthfeel / Body:</span>
                  <strong className="text-coffee">{activeRoast.body}</strong>
                </li>
                <li className="pt-2 text-body-secondary">{activeRoast.caffeineNote}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="row g-3 g-md-4">
        <div className="col-md-6">
          <div className="p-4 rounded-4 surface-panel h-100">
            <span className="badge bg-coffee-tint text-coffee border border-coffee rounded-pill mb-2 font-monospace">
              60% OF WORLD PRODUCTION
            </span>
            <h4 className="fw-bold mb-2">Coffea Arabica</h4>
            <p className="small text-body-secondary mb-3">
              Grown at high altitudes in cooler mountain climates. Contains nearly twice the natural sugars and aromatic oils of Robusta.
            </p>
            <ul className="list-unstyled small mb-0">
              <li className="py-1 border-top">
                <strong className="text-coffee">Taste:</strong> Smooth, sweet, chocolatey, nutty, or fruity
              </li>
              <li className="py-1 border-top">
                <strong className="text-coffee">Caffeine:</strong> ~1.5% (gentle, steady energy)
              </li>
              <li className="pt-1 border-top">
                <strong className="text-coffee">Best for:</strong> Pour-over, French Press, Lattes &amp; Flat Whites
              </li>
            </ul>
          </div>
        </div>

        <div className="col-md-6">
          <div className="p-4 rounded-4 surface-panel h-100">
            <span className="badge bg-secondary rounded-pill mb-2 font-monospace">
              40% OF WORLD PRODUCTION
            </span>
            <h4 className="fw-bold mb-2">Coffea Canephora (Robusta)</h4>
            <p className="small text-body-secondary mb-3">
              Hardy lowland bean used in almost all cheap instant coffee—though specialty washed Robusta shines in traditional blends.
            </p>
            <ul className="list-unstyled small mb-0">
              <li className="py-1 border-top">
                <strong className="text-body">Taste:</strong> Earthy, woody, heavy &amp; intensely bitter
              </li>
              <li className="py-1 border-top">
                <strong className="text-body">Caffeine:</strong> ~2.7% (nearly double the caffeine punch)
              </li>
              <li className="pt-1 border-top">
                <strong className="text-body">Best for:</strong> Espresso crema blends, South Indian Kaapi &amp; Vietnamese Iced
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BeansAndRoasts;