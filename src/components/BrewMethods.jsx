import { useState } from 'react';
import BrewTimerScaler from './BrewTimerScaler';

const BREW_GUIDES = [
  {
    id: 'v60',
    category: 'Pour-Over & Drip',
    name: 'V60 Pour-Over',
    tag: 'Clean & Floral',
    gear: 'Hario V60 Cone + Paper Filter',
    ratio: '1 : 16 (15g coffee → 240ml water)',
    grind: 'Medium-Fine (Table Salt)',
    time: '2:30 – 3:00 mins',
    steps: [
      'Rinse paper filter with hot water to remove papery taste and pre-warm your mug.',
      'Add 15g ground coffee, shake flat, and pour 30ml hot water (~93°C) to bloom for 35s.',
      'Pour remaining 210ml water in slow spiral circles from center outward.',
    ],
    bestWith: 'Light to Medium single-origin roasts',
  },
  {
    id: 'chemex',
    category: 'Pour-Over & Drip',
    name: 'Chemex',
    tag: 'Ultra-Pure & Tea-Like',
    gear: 'Chemex Carafe + Thick Bonded Filter',
    ratio: '1 : 16 (30g coffee → 480ml water)',
    grind: 'Medium-Coarse',
    time: '4:00 – 4:30 mins',
    steps: [
      'Place thick folded filter with the 3-layer side facing the pouring spout and rinse thoroughly.',
      'Add 30g coffee and bloom with 60ml water (~93°C) for 45 seconds.',
      'Pour remaining water in two steady stages without letting the slurry dry out.',
    ],
    bestWith: 'Washed African & floral light roasts (great for 2–3 cups)',
  },
  {
    id: 'kalitaWave',
    category: 'Pour-Over & Drip',
    name: 'Kalita Wave (Flat-Bed)',
    tag: 'Balanced & Forgiving',
    gear: 'Flat-Bottom Dripper + Wave Filter',
    ratio: '1 : 16 (15g coffee → 240ml water)',
    grind: 'Medium',
    time: '2:45 – 3:15 mins',
    steps: [
      'Rinse wave filter gently without crushing its pleats and pre-warm your server.',
      'Add 15g coffee and bloom with 35ml water (~93°C) for 35 seconds.',
      'Pulse-pour remaining water in 3 equal pours every 30 seconds.',
    ],
    bestWith: 'Medium roasts & chocolate-caramel blends',
  },
  {
    id: 'frenchPress',
    category: 'Immersion',
    name: 'French Press',
    tag: 'Rich & Full-Bodied',
    gear: 'French Press Plunger',
    ratio: '1 : 15 (16g coffee → 240ml water)',
    grind: 'Coarse (Sea Salt)',
    time: '4:00 mins',
    steps: [
      'Add coarse grounds, pour half the hot water (~94°C), wait 30s, and stir gently.',
      'Pour remaining water, rest lid on top without pressing down, and steep 3.5 mins.',
      'Press plunger slowly and decant immediately so coffee does not over-extract.',
    ],
    bestWith: 'Medium-Dark roasts & nutty/chocolate blends',
  },
  {
    id: 'aeropress',
    category: 'Immersion',
    name: 'AeroPress',
    tag: 'Smooth & Versatile',
    gear: 'AeroPress Chamber + Micro-Filter',
    ratio: '1 : 14 (15g coffee → 210ml water)',
    grind: 'Medium-Fine',
    time: '1:45 – 2:00 mins',
    steps: [
      'Insert paper filter into cap, rinse with hot water, and place AeroPress over a sturdy mug.',
      'Add 15g coffee, pour 210ml water (~90°C), stir 10 seconds, and insert plunger slightly to create a seal.',
      'At 1:30, press down gently for 25–30 seconds until you hear a soft hiss.',
    ],
    bestWith: 'Any roast level—also makes concentrated espresso-style shots',
  },
  {
    id: 'cleverDripper',
    category: 'Immersion',
    name: 'Clever Dripper',
    tag: 'Full Body + Zero Sludge',
    gear: 'Clever Steep-and-Release Dripper',
    ratio: '1 : 16 (15g coffee → 240ml water)',
    grind: 'Medium',
    time: '3:30 mins',
    steps: [
      'Line dripper with a #4 cone filter, rinse with hot water, and pour 240ml hot water (~93°C) in FIRST.',
      'Add 15g coffee on top, stir gently to submerge grounds, and steep on counter for 2:30.',
      'Place dripper directly onto your mug to open the bottom valve and drain cleanly.',
    ],
    bestWith: 'Beginners wanting French Press ease with paper-filter clarity',
  },
  {
    id: 'mokaPot',
    category: 'Pressure & Stovetop',
    name: 'Moka Pot',
    tag: 'Bold & Espresso-Style',
    gear: 'Stovetop Moka Pot',
    ratio: '1 : 10 (14g coffee → 140ml water)',
    grind: 'Fine-Medium (Finer than drip)',
    time: '3:00 – 4:00 mins',
    steps: [
      'Fill bottom chamber with pre-boiled water just below the brass safety valve.',
      'Fill filter basket level with coffee without tamping or pressing down.',
      'Heat on low-medium with lid open; remove from stove as soon as golden foam sputters.',
    ],
    bestWith: 'Milk drinks (Cappuccino, Flat White, Iced Latte)',
  },
  {
    id: 'espresso',
    category: 'Pressure & Stovetop',
    name: 'Espresso Machine',
    tag: 'Syrupy & Intense',
    gear: '9-Bar Espresso Machine + Tamper',
    ratio: '1 : 2 (18g coffee → 36g liquid espresso)',
    grind: 'Fine (Powdered Sugar / Flour)',
    time: '25 – 30 secs',
    steps: [
      'Dose 18g finely ground coffee into a dry portafilter, distribute evenly, and tamp firmly level.',
      'Flush group head briefly, lock in portafilter, and start extraction immediately.',
      'Stop shot around 36g output in 25–30 seconds with thick tiger-striped crema.',
    ],
    bestWith: 'Cortados, Flat Whites, Americanos & straight shots',
  },
  {
    id: 'southIndian',
    category: 'Traditional & Zero-Gear',
    name: 'South Indian Filter',
    tag: 'Velvety & Traditional',
    gear: 'Brass / Steel Filter',
    ratio: '1 : 6 (20g coffee → 120ml decoction)',
    grind: 'Fine (80:20 Coffee-Chicory or 100% Arabica)',
    time: '12 – 15 mins drip',
    steps: [
      'Add 3–4 tsp fine coffee powder to upper chamber and lightly press with umbrella plunger.',
      'Pour freshly boiled water over the plunger, cover with lid, and let decoction drip.',
      'Mix 30–40ml thick decoction with frothy hot milk and jaggery or sugar to taste.',
    ],
    bestWith: 'Dark-medium roasts & traditional frothy milk coffee',
  },
  {
    id: 'turkishIbrik',
    category: 'Traditional & Zero-Gear',
    name: 'Turkish Coffee (Cezve / Ibrik)',
    tag: 'Unfiltered & Spiced',
    gear: 'Long-Handled Ibrik Pot',
    ratio: '1 : 10 (10g coffee → 100ml cold water)',
    grind: 'Extra-Fine (Talcum Powder)',
    time: '2:30 – 3:00 mins',
    steps: [
      'Combine 100ml cold water, 10g extra-fine coffee (plus optional crushed cardamom/sugar) in ibrik.',
      'Heat on very low flame without stirring once warm as dark foam rises toward the rim.',
      'Remove right before boiling over, spoon foam into cup, and let grounds settle 1 minute.',
    ],
    bestWith: 'Dark roasts, cardamom spice & slow after-meal sipping',
  },
  {
    id: 'coldBrew',
    category: 'Cold Extraction',
    name: 'Cold Brew Concentrate',
    tag: 'Low-Acid & Chocolatey',
    gear: 'Mason Jar + Mesh Strainer / Filter Bag',
    ratio: '1 : 8 concentrate (60g coffee → 480ml cold water)',
    grind: 'Extra-Coarse (Breadcrumbs)',
    time: '14 – 18 hours steep',
    steps: [
      'Combine 60g coarse coffee and 480ml room-temperature or cold filtered water in a jar.',
      'Stir thoroughly so all grounds are saturated, seal, and steep in fridge for 14–18 hours.',
      'Strain through a fine mesh + paper filter; dilute 1:1 with water or milk over ice.',
    ],
    bestWith: 'Hot summer days, iced lattes & sweet tonic spritzes',
  },
  {
    id: 'channi',
    category: 'Traditional & Zero-Gear',
    name: 'Hostel Channi Method',
    tag: 'Zero Equipment',
    gear: 'Just a Mug + Fine Tea Strainer',
    ratio: '1 : 15 (15g / ~2.5 tbsp → 225ml water)',
    grind: 'Medium-Coarse',
    time: '3:30 mins',
    steps: [
      'Add ground coffee directly into a mug or saucepan and pour hot water (~92°C) over it.',
      'Stir once at 30 seconds, cover with a plate, and let grounds steep for 3 minutes.',
      'Pour slowly through a fine steel tea strainer (channi), leaving the bottom sludge behind.',
    ],
    bestWith: 'Any freshly ground coffee—zero gear required',
  },
];

const CATEGORIES = [
  'All (12)',
  'Pour-Over & Drip',
  'Immersion',
  'Pressure & Stovetop',
  'Traditional & Zero-Gear',
  'Cold Extraction',
];

const DIAGNOSES = {
  bitter: {
    symptom: 'Too Bitter / Burnt',
    badge: 'Over-Extracted',
    why: 'Hot water pulled too many heavy, astringent compounds out of the coffee grounds.',
    fixes: [
      'Use a slightly coarser grind size (like sea salt instead of table salt).',
      'Let boiled water cool for 45–60 seconds before pouring (aim for ~92°C, not rolling boil).',
      'Cut your steep or brew time down by 30–45 seconds.',
    ],
    proTip: 'If you are using a dark roast, switch to a medium roast—dark roasts naturally taste smokier and sharper.',
  },
  sour: {
    symptom: 'Too Sour / Sharp',
    badge: 'Under-Extracted',
    why: 'Water passed through too fast or wasn’t hot enough to extract the natural sugars that balance acidity.',
    fixes: [
      'Grind your beans slightly finer so water meets more surface area.',
      'Steep or brew for 45–60 seconds longer before pressing or filtering.',
      'Use hotter water (right off the boil for light/medium roasts).',
    ],
    proTip: 'Give the coffee slurry a gentle stir 30 seconds after pouring water to make sure all grounds get evenly wet.',
  },
  muddy: {
    symptom: 'Muddy / Chalky',
    badge: 'Fines in the Cup',
    why: 'Tiny coffee dust particles ("fines") slipped through your filter into the bottom of your mug.',
    fixes: [
      'Use a coarser grind—especially for French Press or a kitchen channi (tea strainer).',
      'Wait 1 extra minute after brewing so fine particles settle to the bottom before pouring.',
      'Stop pouring before the last 10% of sludge at the bottom of the pot.',
    ],
    proTip: 'Want zero sludge every single time? Try a paper-filtered Pour-Over (V60) or AeroPress.',
  },
  watery: {
    symptom: 'Weak / Watery',
    badge: 'Low Ratio',
    why: 'Too much water relative to the amount of ground coffee used.',
    fixes: [
      'Stick to the golden ratio: 15g coffee (about 2.5 level tablespoons) per 250ml water.',
      'If brewing iced coffee, brew double-strength hot coffee directly over ice so melting ice doesn’t dilute it.',
      'Check bean freshness—pre-ground coffee older than 4–6 weeks loses body fast.',
    ],
    proTip: 'Keep beans in an airtight container away from sunlight and stove heat.',
  },
};

function BrewMethods({ setActiveTab }) {
  const [selectedCategory, setSelectedCategory] = useState('All (12)');
  const [selectedMethod, setSelectedMethod] = useState('v60');
  const [selectedIssue, setSelectedIssue] = useState('bitter');

  const filteredGuides =
    selectedCategory === 'All (12)'
      ? BREW_GUIDES
      : BREW_GUIDES.filter((guide) => guide.category === selectedCategory);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const nextList =
      category === 'All (12)'
        ? BREW_GUIDES
        : BREW_GUIDES.filter((guide) => guide.category === category);
    if (nextList.length > 0 && !nextList.some((g) => g.id === selectedMethod)) {
      setSelectedMethod(nextList[0].id);
    }
  };

  const activeGuide =
    BREW_GUIDES.find((guide) => guide.id === selectedMethod) || BREW_GUIDES[0];
  const currentDiagnosis = DIAGNOSES[selectedIssue];

  return (
    <div className="d-flex flex-column gap-4">
      <BrewTimerScaler />

      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel border border-coffee shadow-sm">
        <div className="mb-4">
          <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
            HOME BREWING • 12 COMPLETE METHODS
          </span>
          <h2 className="h3 fw-bold mb-1">Brew Methods</h2>
          <p className="text-body-secondary mb-0">
            Explore every major brewing style—from V60, Chemex, and Espresso to Turkish Ibrik, Cold Brew, and a zero-gear hostel channi.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-1 gap-sm-2 pb-3 mb-3 border-bottom">
          {CATEGORIES.map((category) => {
            const isCatActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`btn btn-sm rounded-pill px-3 py-1 font-monospace ${
                  isCatActive
                    ? 'bg-coffee-tint text-coffee border border-coffee fw-bold'
                    : 'btn-link text-decoration-none text-body-secondary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {filteredGuides.map((guide) => {
            const isSelected = guide.id === selectedMethod;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedMethod(guide.id)}
                className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold ${
                  isSelected ? 'btn-coffee shadow-sm' : 'btn-outline-secondary'
                }`}
              >
                {guide.name}
              </button>
            );
          })}
        </div>

        <div className="p-3 p-md-4 rounded-4 bg-body border border-coffee">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div>
              <span className="small font-monospace text-coffee text-uppercase fw-bold d-block">
                {activeGuide.category}
              </span>
              <h3 className="h4 fw-bold mb-0">{activeGuide.name}</h3>
              <span className="small text-body-secondary">{activeGuide.gear}</span>
            </div>
            <span className="badge rounded-pill px-3 py-2 font-monospace bg-coffee-tint text-coffee border border-coffee">
              {activeGuide.tag}
            </span>
          </div>

          <div className="row g-2 mb-4">
            <div className="col-12 col-md-4">
              <div className="p-3 rounded-3 bg-coffee-tint border border-coffee h-100">
                <div className="small font-monospace text-body-secondary">GOLDEN RATIO</div>
                <div className="fw-bold small mt-1">{activeGuide.ratio}</div>
              </div>
            </div>
            <div className="col-6 col-md-4">
              <div className="p-3 rounded-3 bg-coffee-tint border border-coffee h-100">
                <div className="small font-monospace text-body-secondary">GRIND SIZE</div>
                <div className="fw-bold small mt-1">{activeGuide.grind}</div>
              </div>
            </div>
            <div className="col-6 col-md-4">
              <div className="p-3 rounded-3 bg-coffee-tint border border-coffee h-100">
                <div className="small font-monospace text-body-secondary">BREW TIME</div>
                <div className="fw-bold small mt-1">{activeGuide.time}</div>
              </div>
            </div>
          </div>

          <h6 className="font-monospace text-coffee text-uppercase fw-bold small mb-2">
            Step-by-Step Brew:
          </h6>
          <ol className="ps-3 mb-3">
            {activeGuide.steps.map((step, idx) => (
              <li key={idx} className="mb-2 fw-medium">
                {step}
              </li>
            ))}
          </ol>

          <div className="pt-2 border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
            <span className="small text-body-secondary">
              <strong className="text-body">Best With:</strong> {activeGuide.bestWith}
            </span>
            {setActiveTab && (
              <button
                type="button"
                onClick={() => setActiveTab('recipes')}
                className="btn btn-sm btn-coffee rounded-pill px-3"
              >
                Explore Drink Recipes &rarr;
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel border border-coffee shadow-sm">
        <div className="mb-4">
          <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
            INSTANT TROUBLESHOOTER
          </span>
          <h2 className="h3 fw-bold mb-1">Fix My Cup</h2>
          <p className="text-body-secondary mb-0">
            Brewed a bad cup at home? Tap what went wrong to fix your next brew in 30 seconds.
          </p>
        </div>

        <div className="row g-2 mb-4">
          {Object.entries(DIAGNOSES).map(([key, item]) => {
            const isSelected = selectedIssue === key;
            return (
              <div className="col-6 col-md-3" key={key}>
                <button
                  type="button"
                  onClick={() => setSelectedIssue(key)}
                  className={`btn w-100 py-2 px-3 rounded-3 fw-semibold border ${
                    isSelected
                      ? 'btn-coffee shadow-sm'
                      : 'bg-body-secondary text-body border-secondary border-opacity-25'
                  }`}
                >
                  {item.symptom}
                </button>
              </div>
            );
          })}
        </div>

        <div className="p-3 p-md-4 rounded-4 bg-coffee-tint border border-coffee">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
            <h4 className="fw-bold mb-0">{currentDiagnosis.symptom}</h4>
            <span
              className="badge rounded-pill px-3 py-2 font-monospace"
              style={{ backgroundColor: 'var(--coffee-accent)', color: '#fff' }}
            >
              Diagnosis: {currentDiagnosis.badge}
            </span>
          </div>

          <p className="text-body-secondary small mb-3">{currentDiagnosis.why}</p>

          <h6 className="font-monospace text-coffee text-uppercase fw-bold small mb-2">
            How to Fix Your Next Cup:
          </h6>
          <ul className="mb-3 ps-3">
            {currentDiagnosis.fixes.map((fix, index) => (
              <li key={index} className="mb-2 fw-medium">
                {fix}
              </li>
            ))}
          </ul>

          <div className="p-3 rounded-3 bg-body border border-coffee d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
            <p className="small mb-0">
              <strong className="text-coffee">Barista Tip:</strong> {currentDiagnosis.proTip}
            </p>
            {setActiveTab && (
              <button
                type="button"
                onClick={() => setActiveTab('recipes')}
                className="btn btn-sm btn-coffee rounded-pill px-3 flex-shrink-0"
              >
                Try a Recipe &rarr;
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BrewMethods;