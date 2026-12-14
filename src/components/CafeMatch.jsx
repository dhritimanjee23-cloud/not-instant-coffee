import { useState } from 'react';
import CupAnatomy from './CupAnatomy';

const DRINKS = {
  flatWhite: {
    id: 'flatWhite',
    name: 'Flat White',
    category: 'Hot & Milky',
    tagline: 'Velvety, rich & warm — like a cozy hug in a mug.',
    why: 'A double shot of espresso folded into silky micro-steamed milk. Stronger and creamier than a latte, with zero dry foam.',
    orderKeys: [
      { term: '"Flat White"', effect: 'Gets you a double shot with velvety microfoam instead of frothy bubbles' },
      { term: '"Medium roast"', effect: 'Keeps the flavor nutty and chocolatey rather than smoky' },
      { term: '"No sugar"', effect: 'Steamed milk already brings out natural sweetness' },
    ],
    avoid: 'Skip the Americano — black espresso + water will feel too thin and sharp for this mood.',
    layers: [
      { label: 'Microfoam', pct: 12, color: '#faf3eb', textDark: true },
      { label: 'Silky Milk', pct: 53, color: '#ebd5b3', textDark: true },
      { label: 'Double Espresso', pct: 30, color: '#3b2314', textDark: false },
    ],
  },
  cortado: {
    id: 'cortado',
    name: 'Cortado',
    category: 'Hot & Balanced',
    tagline: 'Short, punchy & balanced — equal parts espresso and warm milk.',
    why: 'Warm milk cuts the sharp acidity of a double espresso without drowning out the roasted chocolate notes.',
    orderKeys: [
      { term: '"Cortado"', effect: 'Locks in a strict 1:1 ratio of espresso to warm milk (around 120ml)' },
      { term: '"Double shot"', effect: 'Ensures strong coffee punch in a compact cup' },
      { term: '"Warm, not extra hot"', effect: 'Preserves the natural sweetness of the milk' },
    ],
    avoid: 'Skip a large flavoured Latte — too much milk will mute the coffee kick you want.',
    layers: [
      { label: 'Light Foam', pct: 10, color: '#faf3eb', textDark: true },
      { label: 'Warm Milk', pct: 40, color: '#ebd5b3', textDark: true },
      { label: 'Double Espresso', pct: 40, color: '#3b2314', textDark: false },
    ],
  },
  latte: {
    id: 'latte',
    name: 'Oat / Steamed Milk Latte',
    category: 'Hot & Milky',
    tagline: 'Creamy, gentle & comforting — zero harsh bitterness.',
    why: 'Generous steamed milk softens the espresso into a smooth, dessert-like sip that is super beginner-friendly.',
    orderKeys: [
      { term: '"Caffè Latte"', effect: 'Gets you ~75% steamed milk for the mildest, creamiest espresso drink' },
      { term: '"Oat milk"', effect: 'Adds natural cereal-like sweetness and extra creaminess' },
      { term: '"Single shot"', effect: 'Keeps the caffeine and roast flavor gentle' },
    ],
    avoid: 'Skip straight Espresso or Doppio — way too intense if you want something mellow.',
    layers: [
      { label: 'Foam', pct: 15, color: '#faf3eb', textDark: true },
      { label: 'Steamed Milk', pct: 60, color: '#ebd5b3', textDark: true },
      { label: 'Espresso', pct: 20, color: '#3b2314', textDark: false },
    ],
  },
  cappuccino: {
    id: 'cappuccino',
    name: 'Classic Cappuccino',
    category: 'Hot & Classic',
    tagline: 'Airy, frothy & timeless — bold espresso under thick cloud foam.',
    why: 'Equal thirds espresso, steamed milk, and airy foam let the rich roasted coffee taste shine right through the froth.',
    orderKeys: [
      { term: '"Cappuccino"', effect: 'Gets you thick, airy milk foam on top instead of flat liquid milk' },
      { term: '"Wet" vs. "Dry"', effect: 'Ask for "wet" for more liquid milk, or "dry" for maximum foam' },
      { term: '"Cocoa dust"', effect: 'Adds subtle chocolate aroma without adding sugar' },
    ],
    avoid: 'Skip Iced Americano — you want warm, comforting texture right now.',
    layers: [
      { label: 'Thick Foam', pct: 32, color: '#faf3eb', textDark: true },
      { label: 'Steamed Milk', pct: 32, color: '#ebd5b3', textDark: true },
      { label: 'Espresso', pct: 31, color: '#3b2314', textDark: false },
    ],
  },
  mocha: {
    id: 'mocha',
    name: 'Caffè Mocha',
    category: 'Sweet & Decadent',
    tagline: 'Rich dark chocolate meets espresso and velvety steamed milk.',
    why: 'Real cocoa ganache melts into hot espresso, giving you a cozy hot-chocolate feel with a genuine caffeine lift.',
    orderKeys: [
      { term: '"Caffè Mocha"', effect: 'Combines espresso, steamed milk, and chocolate/cocoa' },
      { term: '"Dark chocolate / less sweet"', effect: 'Prevents the drink from tasting like overly sugary hot cocoa' },
      { term: '"Double shot"', effect: 'Keeps the roasted coffee taste noticeable through the chocolate' },
    ],
    avoid: 'Skip straight Pour-Over — bright fruity acidity is the opposite of cozy chocolate comfort.',
    layers: [
      { label: 'Light Foam', pct: 12, color: '#faf3eb', textDark: true },
      { label: 'Steamed Milk', pct: 50, color: '#ebd5b3', textDark: true },
      { label: 'Dark Chocolate', pct: 13, color: '#5c3a21', textDark: false },
      { label: 'Espresso', pct: 20, color: '#3b2314', textDark: false },
    ],
  },
  macchiato: {
    id: 'macchiato',
    name: 'Espresso Macchiato',
    category: 'Hot & Bold',
    tagline: 'Bold double espresso "stained" with just a dollop of milk foam.',
    why: '90% pure, syrupy espresso with just enough microfoam on top to tame the sharpest edge without diluting the punch.',
    orderKeys: [
      { term: '"Traditional Espresso Macchiato"', effect: 'Gets you a small 60ml espresso with a spoonful of foam (not a tall caramel latte)' },
      { term: '"Double shot"', effect: 'Delivers maximum syrupy body and caffeine kick' },
    ],
    avoid: 'Clarify "traditional macchiato" so you do not get a large sweet caramel latte.',
    layers: [
      { label: 'Foam Dollop', pct: 15, color: '#faf3eb', textDark: true },
      { label: 'Double Espresso', pct: 75, color: '#3b2314', textDark: false },
    ],
  },
  southIndianFilter: {
    id: 'southIndianFilter',
    name: 'South Indian Filter Kaapi',
    category: 'Hot & Classic',
    tagline: 'Strong Chicory-Arabica decoction frothed with boiling hot milk.',
    why: 'Slow-dripped metal filter decoction mixed with frothy boiled milk delivers nostalgic caramel-roast warmth and serious body.',
    orderKeys: [
      { term: '"Filter Coffee / Kaapi"', effect: 'Uses slow-dripped Chicory-coffee decoction instead of espresso' },
      { term: '"Strong decoction"', effect: 'Increases the coffee-to-milk ratio for deeper caramelized flavor' },
      { term: '"Less sugar / No sugar"', effect: 'Usually pre-sweetened—specify early if you want it less sweet' },
    ],
    avoid: 'Skip light-roast black coffee — you want rich, caramelized body right now.',
    layers: [
      { label: 'Natural Froth', pct: 15, color: '#faf3eb', textDark: true },
      { label: 'Hot Boiled Milk', pct: 55, color: '#ebd5b3', textDark: true },
      { label: 'Filter Decoction', pct: 25, color: '#3b2314', textDark: false },
    ],
  },
  dirtyChai: {
    id: 'dirtyChai',
    name: 'Dirty Chai Latte',
    category: 'Spiced & Cozy',
    tagline: 'Spiced masala chai upgraded with a bold shot of espresso.',
    why: 'Cardamom, ginger, and cinnamon wrap around rich espresso and steamed milk—comforting, aromatic, and doubly energizing.',
    orderKeys: [
      { term: '"Dirty Chai"', effect: 'Tells the barista to pour an espresso shot into a spiced Chai Latte' },
      { term: '"Single shot"', effect: 'Balances espresso bitterness so warm cardamom & ginger still shine' },
      { term: '"Less sweet"', effect: 'Chai concentrates are often sweet—ask for less syrup if available' },
    ],
    avoid: 'Skip Iced Black Americano — too stark when you want warm spice and sweetness.',
    layers: [
      { label: 'Spiced Foam', pct: 12, color: '#faf3eb', textDark: true },
      { label: 'Steamed Milk & Chai', pct: 63, color: '#d4a373', textDark: true },
      { label: 'Espresso Shot', pct: 20, color: '#3b2314', textDark: false },
    ],
  },
  americano: {
    id: 'americano',
    name: 'Hot Americano',
    category: 'Hot & Black',
    tagline: 'Clean, bold & zero-nonsense wake-up fuel.',
    why: 'Double espresso topped with hot water gives you pure roasted coffee aroma and steady focus without heavy milk.',
    orderKeys: [
      { term: '"Hot Americano"', effect: 'Dilutes a double espresso with hot water for a full-sized black coffee' },
      { term: '"Splash of milk on the side"', effect: 'Lets you soften the bitterness yourself without turning it into a latte' },
      { term: '"Medium roast"', effect: 'Gives smoother chocolate/nutty notes instead of burnt ashiness' },
    ],
    avoid: 'Skip sugary Frappes or Mochas — they cause a heavy sugar crash 45 minutes later.',
    layers: [
      { label: 'Crema', pct: 8, color: '#9c6644', textDark: false },
      { label: 'Hot Water', pct: 62, color: '#d8edf5', textDark: true },
      { label: 'Double Espresso', pct: 25, color: '#3b2314', textDark: false },
    ],
  },
  pourOver: {
    id: 'pourOver',
    name: 'Hand-Poured Pour-Over (V60)',
    category: 'Hot & Black',
    tagline: 'Tea-like, aromatic & crisp — taste the true single-origin bean.',
    why: 'Brewed slowly through paper filtration so all heavy oils and grit stay out, revealing bright berry, floral, or caramel notes.',
    orderKeys: [
      { term: '"V60 / Manual Pour-Over"', effect: 'Gets you a freshly hand-brewed, paper-filtered black coffee' },
      { term: '"Light or Medium-Light roast"', effect: 'Highlights fruity, floral, or citrusy origin flavors' },
      { term: '"Black (no milk/sugar)"', effect: 'Keeps the delicate tea-like clarity intact' },
    ],
    avoid: 'Never add milk or sugar to a Pour-Over — it completely hides the delicate single-origin flavor notes.',
    layers: [
      { label: 'Single-Origin Filter Brew', pct: 92, color: '#6f4e37', textDark: false },
    ],
  },
  doppio: {
    id: 'doppio',
    name: 'Double Espresso (Doppio)',
    category: 'Hot & Bold',
    tagline: 'Pure, syrupy, maximum-focus coffee essence in 60ml.',
    why: 'Zero water, zero milk—just 18g of finely ground specialty coffee extracted under 9 bars of pressure for instant clarity.',
    orderKeys: [
      { term: '"Doppio" or "Double Espresso"', effect: 'Gets you a full 60ml double shot instead of a tiny 30ml single' },
      { term: '"Water on the side"', effect: 'Cleanses your palate before sipping so you taste sweetness, not just acid' },
    ],
    avoid: 'Drink the side water first to cleanse your palate, and sip slowly—do not shoot it like medicine.',
    layers: [
      { label: 'Golden Crema', pct: 18, color: '#9c6644', textDark: false },
      { label: 'Pure Espresso', pct: 72, color: '#3b2314', textDark: false },
    ],
  },
  vietnameseIced: {
    id: 'vietnameseIced',
    name: 'Vietnamese Iced Coffee',
    category: 'Iced & Sweet',
    tagline: 'Sweet, bold & chilled — rich dark roast meets condensed milk.',
    why: 'Strong dark-roast brew poured over ice and sweet condensed milk gives you a caramel-like treat with serious caffeine.',
    orderKeys: [
      { term: '"Iced Vietnamese Coffee"', effect: 'Pairs strong dark-roast brew with thick, sweet condensed milk over ice' },
      { term: '"Less condensed milk"', effect: 'Cuts the sweetness by ~30% while keeping the creamy caramel texture' },
    ],
    avoid: 'Skip Iced Black Pour-Over — it will taste too light and citrusy if you want rich sweetness.',
    layers: [
      { label: 'Dark Roast Brew', pct: 50, color: '#3b2314', textDark: false },
      { label: 'Ice Cubes', pct: 25, color: '#e0f2fe', textDark: true },
      { label: 'Condensed Milk', pct: 20, color: '#f3e5ab', textDark: true },
    ],
  },
  icedLatte: {
    id: 'icedLatte',
    name: 'Iced Latte',
    category: 'Iced & Milky',
    tagline: 'Cool, smooth & effortlessly refreshing.',
    why: 'Chilled milk poured over ice and fresh espresso — easy to sip, zero bitterness, and super refreshing.',
    orderKeys: [
      { term: '"Iced Latte"', effect: 'Pours fresh espresso over cold milk and ice—no blender or whipped cream' },
      { term: '"Light ice"', effect: 'Stops melting ice from watering down the second half of your drink' },
      { term: '"Oat milk"', effect: 'Gives a naturally sweeter, richer body in cold drinks' },
    ],
    avoid: 'Skip Cold Brew Black if you dislike sharp, earthy coffee flavors without milk.',
    layers: [
      { label: 'Espresso Pour', pct: 22, color: '#3b2314', textDark: false },
      { label: 'Chilled Milk', pct: 50, color: '#ebd5b3', textDark: true },
      { label: 'Ice Cubes', pct: 23, color: '#e0f2fe', textDark: true },
    ],
  },
  coldBrew: {
    id: 'coldBrew',
    name: 'Classic Cold Brew',
    category: 'Iced & Black',
    tagline: 'Crisp, ultra-smooth & high-caffeine without heat bitterness.',
    why: 'Steeped in cold water for 16+ hours so it has 60% less acidity than hot coffee while packing clean, long-lasting energy.',
    orderKeys: [
      { term: '"Cold Brew"', effect: '16-hour cold-steeped coffee—much smoother and less acidic than Iced Americano' },
      { term: '"Black" or "Splash of milk"', effect: 'Keep it black for crisp refreshment, or add milk for a nutty finish' },
    ],
    avoid: 'Skip Hot Cappuccino — heavy steamed milk feels sluggish when you want crisp refreshment.',
    layers: [
      { label: 'Cold Brew Concentrate', pct: 60, color: '#3b2314', textDark: false },
      { label: 'Ice & Chilled Water', pct: 35, color: '#e0f2fe', textDark: true },
    ],
  },
  espressoTonic: {
    id: 'espressoTonic',
    name: 'Espresso Tonic / Ginger Cold Brew',
    category: 'Iced & Sparkling',
    tagline: 'Bubbly, citrusy & ultra-refreshing — like a craft café mocktail.',
    why: 'Chilled tonic water or ginger ale over ice topped with bright espresso creates a crisp, bittersweet, sparkling wake-up.',
    orderKeys: [
      { term: '"Espresso Tonic" / "Cold Brew Tonic"', effect: 'Floats bright espresso or cold brew over bubbly tonic water and ice' },
      { term: '"Ginger Ale instead of Tonic"', effect: 'Swaps bitter quinine for sweet, spicy ginger fizz' },
    ],
    avoid: 'Skip heavy creamy lattes — sparkling citrus + coffee is the ultimate hot-weather refresher.',
    layers: [
      { label: 'Espresso Float', pct: 22, color: '#3b2314', textDark: false },
      { label: 'Chilled Tonic / Ginger Ale', pct: 53, color: '#e0f7fa', textDark: true },
      { label: 'Ice & Citrus', pct: 20, color: '#d8edf5', textDark: true },
    ],
  },
  icedMocha: {
    id: 'icedMocha',
    name: 'Iced Mocha / Cold Coffee',
    category: 'Iced & Sweet',
    tagline: 'Chilled chocolate-espresso indulgence — creamy & crowd-pleasing.',
    why: 'Rich cocoa blended with cold milk and espresso over ice gives you a café-grade cold coffee without artificial syrups.',
    orderKeys: [
      { term: '"Iced Mocha"', effect: 'Gets you real chocolate + espresso + cold milk over ice (not ice-cream slush)' },
      { term: '"Less ice"', effect: 'Keeps the chocolate and espresso rich until the last sip' },
    ],
    avoid: 'Skip straight Doppio — you want a cold, sweet, slow-sipping treat right now.',
    layers: [
      { label: 'Cocoa & Milk Blend', pct: 55, color: '#8d6e63', textDark: false },
      { label: 'Espresso Shot', pct: 20, color: '#3b2314', textDark: false },
      { label: 'Ice Cubes', pct: 20, color: '#e0f2fe', textDark: true },
    ],
  },
};

const QUESTIONS = [
  {
    key: 'vibe',
    title: 'What kind of mood are you in right now?',
    subtitle: 'Pick the feeling you want from your cup—no coffee jargon needed.',
    options: [
      { value: 'cozy', label: 'Warm & hugging', desc: 'Cozy, velvety & comforting' },
      { value: 'awake', label: 'Sharp & awake', desc: 'Serious focus & clean energy' },
      { value: 'refreshing', label: 'Crisp & refreshing', desc: 'Light, cool & not heavy' },
      { value: 'classic', label: 'Smooth & classic', desc: 'Balanced, reliable & timeless' },
    ],
  },
  {
    key: 'milk',
    title: 'How friendly should the milk & sweetness be?',
    subtitle: 'Tell us how much you want to mask or highlight the roasted bean.',
    options: [
      { value: 'creamy', label: 'Creamy & milky', desc: 'Smooth out any bitterness' },
      { value: 'splash', label: 'Balanced milk & coffee', desc: 'Equal harmony, not too milky' },
      { value: 'sweet', label: 'Sweet & decadent', desc: 'Feels like a café treat' },
      { value: 'black', label: 'Straight black', desc: 'Pure coffee, zero milk' },
    ],
  },
  {
    key: 'temp',
    title: 'What is the weather (or your mood) saying?',
    subtitle: 'Steaming mug or chilled glass?',
    options: [
      { value: 'hot', label: 'Steaming hot', desc: 'Warm hands, slow sips' },
      { value: 'iced', label: 'Over ice', desc: 'Chilled, crisp & cooling' },
    ],
  },
  {
    key: 'strength',
    title: 'How strong do you want the coffee kick?',
    subtitle: 'From gentle afternoon sip to exam-night fuel.',
    options: [
      { value: 'gentle', label: 'Gentle & mellow', desc: 'Smooth single-shot feel' },
      { value: 'standard', label: 'Standard café strength', desc: 'Just right for daily focus' },
      { value: 'strong', label: 'Extra strong punch', desc: 'Double shot / bold extraction' },
    ],
  },
];

function getMatchedDrink(answers) {
  const { vibe, milk, temp, strength } = answers;

  if (temp === 'iced') {
    if (milk === 'sweet') {
      return strength === 'gentle' ? DRINKS.icedMocha : DRINKS.vietnameseIced;
    }
    if (milk === 'black') {
      return vibe === 'refreshing' ? DRINKS.espressoTonic : DRINKS.coldBrew;
    }
    if (vibe === 'refreshing' && milk === 'splash') {
      return DRINKS.espressoTonic;
    }
    if (strength === 'strong') {
      return DRINKS.vietnameseIced;
    }
    return DRINKS.icedLatte;
  }

  if (milk === 'black') {
    if (strength === 'strong' && vibe === 'awake') {
      return DRINKS.doppio;
    }
    if (vibe === 'refreshing' || strength === 'gentle') {
      return DRINKS.pourOver;
    }
    return DRINKS.americano;
  }

  if (milk === 'sweet') {
    if (vibe === 'classic' || strength === 'gentle') {
      return DRINKS.dirtyChai;
    }
    return DRINKS.mocha;
  }

  if (milk === 'splash') {
    if (strength === 'strong' && vibe === 'awake') {
      return DRINKS.macchiato;
    }
    return DRINKS.cortado;
  }

  if (vibe === 'classic') {
    return strength === 'strong' ? DRINKS.southIndianFilter : DRINKS.cappuccino;
  }
  if (strength === 'gentle') {
    return DRINKS.latte;
  }
  return DRINKS.flatWhite;
}

function CafeMatch() {
  const [mode, setMode] = useState('quiz');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [decoderDrinkId, setDecoderDrinkId] = useState('flatWhite');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const isComplete = step >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[step];
  const progressPct = Math.round((step / QUESTIONS.length) * 100);

  const handleSelectOption = (value) => {
    const updated = { ...answers, [currentQuestion.key]: value };
    setAnswers(updated);
    setStep((prev) => prev + 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(0);
  };

  const matchedDrink = isComplete ? getMatchedDrink(answers) : null;
  const activeDecoderDrink = DRINKS[decoderDrinkId];

  const categories = ['All', 'Hot & Milky', 'Hot & Black', 'Hot & Bold', 'Iced & Cold'];

  const filteredDrinks = Object.values(DRINKS).filter((drink) => {
    if (categoryFilter === 'All') return true;
    if (categoryFilter === 'Iced & Cold') return drink.category.startsWith('Iced');
    if (categoryFilter === 'Hot & Milky') {
      return ['Hot & Milky', 'Hot & Classic', 'Sweet & Decadent', 'Spiced & Cozy'].includes(
        drink.category
      );
    }
    if (categoryFilter === 'Hot & Bold') {
      return ['Hot & Bold', 'Hot & Balanced'].includes(drink.category);
    }
    return drink.category === categoryFilter;
  });

  return (
    <div className="py-1 py-md-2">
      <div className="p-3 p-sm-4 rounded-4 surface-panel mb-4">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
              16 CAFÉ DRINKS • ZERO BARISTA INTIMIDATION
            </span>
            <h1 className="h2 fw-bold mb-1">Cafe Match &amp; Menu Decoder</h1>
            <p className="text-body-secondary mb-0">
              Find your exact café drink by mood—or learn which keywords get you the exact cup you want.
            </p>
          </div>

          <div className="surface-inset rounded-pill p-1 d-inline-flex align-self-start">
            <button
              type="button"
              onClick={() => setMode('quiz')}
              className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold border-0 ${
                mode === 'quiz' ? 'btn-coffee shadow-sm' : 'text-body-secondary bg-transparent'
              }`}
            >
              4-Step Vibe Quiz
            </button>
            <button
              type="button"
              onClick={() => setMode('decoder')}
              className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold border-0 ${
                mode === 'decoder' ? 'btn-coffee shadow-sm' : 'text-body-secondary bg-transparent'
              }`}
            >
              Menu Decoder (16)
            </button>
          </div>
        </div>
      </div>

      {mode === 'quiz' && (
        <div className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel">
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="font-monospace small text-coffee fw-bold">
                {isComplete ? 'MATCH READY' : `QUESTION ${step + 1} OF ${QUESTIONS.length}`}
              </span>
              <span className="font-monospace small text-body-secondary">{progressPct}%</span>
            </div>
            <div className="progress rounded-pill" style={{ height: '8px' }}>
              <div
                className="progress-bar rounded-pill"
                role="progressbar"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: 'var(--coffee-accent)',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>

          {!isComplete ? (
            <div>
              <h3 className="fw-bold mb-1">{currentQuestion.title}</h3>
              <p className="text-body-secondary mb-4">{currentQuestion.subtitle}</p>

              <div className="row g-3 mb-4">
                {currentQuestion.options.map((opt) => {
                  const isPicked = answers[currentQuestion.key] === opt.value;
                  return (
                    <div className="col-sm-6" key={opt.value}>
                      <button
                        type="button"
                        onClick={() => handleSelectOption(opt.value)}
                        className={`btn w-100 h-100 text-start p-3 p-md-4 rounded-4 transition ${
                          isPicked ? 'bg-coffee-tint border border-coffee shadow-sm' : 'surface-inset'
                        }`}
                      >
                        <div className="fw-bold fs-5 text-body mb-1">{opt.label}</div>
                        <div className="small text-body-secondary">{opt.desc}</div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((prev) => prev - 1)}
                  className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                >
                  &larr; Previous Question
                </button>
              )}
            </div>
          ) : (
            <div>
              <div className="row align-items-center g-4">
                <div className="col-md-4 text-center">
                  <CupAnatomy drinkName={matchedDrink.name} layers={matchedDrink.layers} />
                </div>

                <div className="col-md-8">
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                    <span className="badge bg-coffee-tint border border-coffee rounded-pill font-monospace">
                      YOUR PERFECT CAFÉ ORDER
                    </span>
                    <span className="badge surface-inset text-body-secondary rounded-pill font-monospace">
                      {matchedDrink.category}
                    </span>
                  </div>

                  <h2 className="fw-bold mb-1">{matchedDrink.name}</h2>
                  <p className="text-coffee fw-medium mb-2">{matchedDrink.tagline}</p>
                  <p className="text-body-secondary small mb-3">{matchedDrink.why}</p>

                  <div className="p-3 rounded-4 bg-coffee-tint border border-coffee mb-3">
                    <div className="small font-monospace text-coffee fw-bold mb-2">
                      WHAT TO ASK FOR &rarr; WHAT IT DOES:
                    </div>
                    <ul className="list-unstyled mb-0">
                      {matchedDrink.orderKeys.map((item, idx) => (
                        <li
                          key={idx}
                          className={`d-flex flex-column flex-sm-row align-items-sm-baseline gap-1 gap-sm-2 py-1 ${
                            idx !== matchedDrink.orderKeys.length - 1
                              ? 'border-bottom border-coffee pb-2 mb-1'
                              : ''
                          }`}
                        >
                          <span className="badge surface-inset text-coffee font-monospace align-self-start flex-shrink-0">
                            {item.term}
                          </span>
                          <span className="small text-body">{item.effect}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-2 px-3 rounded-3 surface-inset small text-body-secondary mb-4">
                    <strong className="text-body">What to skip:</strong> {matchedDrink.avoid}
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="btn btn-outline-secondary rounded-pill px-4 fw-semibold"
                    >
                      Retake Quiz
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDecoderDrinkId(matchedDrink.id);
                        setMode('decoder');
                      }}
                      className="btn btn-coffee rounded-pill px-4 fw-semibold"
                    >
                      Compare With Other Drinks
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'decoder' && (
        <div className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel">
          <div className="mb-3">
            <h4 className="fw-bold mb-1">Tap Any Drink to See What&apos;s Inside</h4>
            <p className="text-body-secondary small mb-0">
              Filter by category and tap any of the 16 drinks to see its exact layers and ordering keywords.
            </p>
          </div>

          <div className="d-flex flex-wrap gap-1 mb-3 pb-2 border-bottom">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`btn btn-sm rounded-pill px-3 ${
                  categoryFilter === cat ? 'btn-coffee' : 'btn-outline-secondary'
                }`}
                style={{ fontSize: '0.75rem' }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="d-flex flex-wrap gap-2 mb-4">
            {filteredDrinks.map((drink) => {
              const isSelected = decoderDrinkId === drink.id;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => setDecoderDrinkId(drink.id)}
                  className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold ${
                    isSelected ? 'btn-coffee shadow-sm' : 'surface-inset text-body'
                  }`}
                >
                  {drink.name}
                </button>
              );
            })}
          </div>

          <div className="row align-items-center g-4 p-3 p-md-4 rounded-4 bg-coffee-tint border border-coffee">
            <div className="col-md-4 text-center">
              <CupAnatomy drinkName={activeDecoderDrink.name} layers={activeDecoderDrink.layers} />
            </div>

            <div className="col-md-8">
              <span className="badge surface-inset text-coffee rounded-pill mb-2 font-monospace">
                {activeDecoderDrink.category}
              </span>
              <h3 className="fw-bold mb-1">{activeDecoderDrink.name}</h3>
              <p className="text-coffee fw-medium mb-2">{activeDecoderDrink.tagline}</p>
              <p className="text-body-secondary small mb-3">{activeDecoderDrink.why}</p>

              <div className="p-3 rounded-3 surface-inset">
                <div className="small font-monospace text-coffee fw-bold mb-2">
                  COUNTER KEYWORDS &rarr; WHAT YOU GET:
                </div>
                <ul className="list-unstyled mb-0">
                  {activeDecoderDrink.orderKeys.map((item, idx) => (
                    <li
                      key={idx}
                      className={`d-flex flex-column flex-sm-row align-items-sm-baseline gap-1 gap-sm-2 py-1 ${
                        idx !== activeDecoderDrink.orderKeys.length - 1
                          ? 'border-bottom pb-2 mb-1'
                          : ''
                      }`}
                    >
                      <span className="badge bg-coffee-tint text-coffee border border-coffee font-monospace align-self-start flex-shrink-0">
                        {item.term}
                      </span>
                      <span className="small text-body">{item.effect}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CafeMatch;