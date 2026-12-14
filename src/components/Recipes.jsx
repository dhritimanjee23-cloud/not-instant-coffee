import { useState } from 'react';

const BREW_METHODS = [
  { id: 'espresso-machine', label: 'Espresso Machine' },
  { id: 'moka-pot', label: 'Moka Pot' },
  { id: 'south-indian-filter', label: 'South Indian Filter' },
  { id: 'french-press', label: 'French Press' },
  { id: 'channi', label: 'Channi (Strainer)' },
  { id: 'cold-whisk', label: 'Cold Steep / Whisk' },
];

const COFFEE_RECIPES = [
  {
    id: 'espresso',
    number: '01',
    name: 'Espresso',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '3–5 mins',
    yieldInfo: '1 concentrated shot (~35–40 ml)',
    description:
      'Concentrated coffee brewed under pressure as the base for most café drinks.',
    methods: ['espresso-machine', 'moka-pot'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '18 g finely ground medium-dark roast coffee (~3 level tbsp)',
          '40 ml hot water (90–94°C)',
        ],
        steps: [
          'Preheat portafilter and cup, then dose 18 g of fine grounds evenly.',
          'Extract ~35–40 ml of concentrated espresso with rich crema.',
          'Serve immediately on its own or use as a drink base.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '16–18 g fine-medium coffee (~2.5–3 level tbsp, do not tamp)',
          'Hot water filled just below the safety valve',
        ],
        steps: [
          'Fill the bottom chamber with pre-boiled hot water up to the safety valve.',
          'Fill the funnel basket level with ground coffee and screw the top on.',
          'Brew on low heat with the lid open until rich coffee streams out, then remove from heat.',
        ],
      },
    },
  },
  {
    id: 'cappuccino',
    number: '02',
    name: 'Cappuccino',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '5 mins',
    yieldInfo: '1 cup (~150–180 ml)',
    description:
      'Equal parts espresso, steamed milk, and thick milk foam.',
    methods: ['espresso-machine', 'moka-pot', 'channi'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 double espresso shot (~35–40 ml)',
          '~55 ml steamed milk (60–65°C)',
          '~55 ml thick milk foam',
        ],
        steps: [
          'Pull a double espresso shot into a preheated cup.',
          'Steam milk to create a generous layer of thick foam.',
          'Pour hot milk and spoon/pour thick foam on top for equal coffee, milk, and foam parts.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml)',
          '~55 ml warm frothed milk',
          '~55 ml thick milk foam',
        ],
        steps: [
          'Brew a concentrated shot in your Moka Pot.',
          'Warm and froth milk using a frother, whisk, or French press pump for thick foam.',
          'Combine the shot, warm milk, and thick foam in balanced layers.',
        ],
      },
      channi: {
        ingredients: [
          '3 tbsp fine-medium coffee + ½ cup hot water (steeped 4 mins & strained)',
          '~55 ml warm milk + ~55 ml thick frothed milk foam',
        ],
        steps: [
          'Steep coffee in hot water for 4 minutes and strain through a fine channi.',
          'Warm milk and whip/froth it until thick and airy.',
          'Pour the strained coffee base into your cup and top with warm milk and thick foam.',
        ],
      },
    },
  },
  {
    id: 'latte',
    number: '03',
    name: 'Latte',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '5 mins',
    yieldInfo: '1 mug (~220–240 ml)',
    description:
      'Espresso mixed with steamed milk and a light layer of foam.',
    methods: ['espresso-machine', 'moka-pot', 'channi'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 double espresso shot (~35–40 ml)',
          '180 ml steamed milk (60–65°C)',
          '~10–15 ml light milk foam',
        ],
        steps: [
          'Brew a double espresso shot into a mug.',
          'Steam milk smoothly with light aeration.',
          'Pour steamed milk into the espresso and finish with a light foam layer.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml)',
          '180 ml warm milk + light foam cap',
        ],
        steps: [
          'Brew a concentrated shot in your Moka Pot.',
          'Warm milk until steaming (do not boil) and froth lightly.',
          'Pour the warm milk into the coffee shot and top with light foam.',
        ],
      },
      channi: {
        ingredients: [
          '3 tbsp coffee + ½ cup hot water (steeped 4 mins & strained)',
          '180 ml warm milk + light foam',
        ],
        steps: [
          'Steep coffee grounds in hot water for 4 minutes and strain through a fine channi.',
          'Warm milk and whisk/froth lightly for a thin foam layer.',
          'Mix the strained coffee and warm milk in a mug and top with light foam.',
        ],
      },
    },
  },
  {
    id: 'americano',
    number: '04',
    name: 'Americano',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '4 mins',
    yieldInfo: '1 mug (~180–200 ml)',
    description:
      'Espresso diluted with hot water for a drip-style cup.',
    methods: ['espresso-machine', 'moka-pot', 'french-press', 'channi'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 double espresso shot (~35–40 ml)',
          '140–160 ml hot water (~90°C)',
        ],
        steps: [
          'Pour hot water into your mug first.',
          'Extract the fresh double espresso shot directly over the hot water.',
          'Stir gently and serve.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml)',
          '140–160 ml hot water (~90°C)',
        ],
        steps: [
          'Brew a fresh Moka Pot shot.',
          'Pour the shot into a mug and top up with hot water.',
          'Stir gently and enjoy.',
        ],
      },
      'french-press': {
        ingredients: [
          '15 g coarse coffee (~2.5 tbsp)',
          '200 ml hot water (~92°C)',
        ],
        steps: [
          'Add coarse coffee grounds and hot water to a French press.',
          'Steep for 4 minutes, press the plunger down slowly, and pour into your mug.',
        ],
      },
      channi: {
        ingredients: [
          '15 g medium-coarse coffee (~2.5 tbsp)',
          '200 ml hot water (~92°C)',
        ],
        steps: [
          'Steep coffee grounds in hot water for 4 minutes.',
          'Let grounds settle briefly, then pour slowly through a fine channi into your mug.',
        ],
      },
    },
  },
  {
    id: 'mocha',
    number: '05',
    name: 'Mocha',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '6 mins',
    yieldInfo: '1 mug (~220 ml)',
    description:
      'Espresso blended with chocolate (syrup or melted chocolate) and steamed milk.',
    methods: ['espresso-machine', 'moka-pot', 'channi'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 double espresso shot (~35–40 ml)',
          '20–25 g melted chocolate or 1.5–2 tbsp chocolate syrup',
          '160 ml steamed milk + light foam',
        ],
        steps: [
          'Add melted chocolate or chocolate syrup to a mug.',
          'Pull the hot espresso shot over the chocolate and stir until smooth.',
          'Pour in steamed milk and finish with light foam.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml)',
          '20–25 g melted chocolate or 1.5–2 tbsp chocolate syrup',
          '160 ml warm frothed milk',
        ],
        steps: [
          'Place melted chocolate or chocolate syrup in a mug and pour the hot Moka pot shot over it.',
          'Stir until glossy and well combined.',
          'Add warm milk and top with light foam.',
        ],
      },
      channi: {
        ingredients: [
          '3 tbsp coffee + ½ cup hot water (steeped 4 mins & strained)',
          '20–25 g melted chocolate or 1.5–2 tbsp chocolate syrup',
          '160 ml warm milk',
        ],
        steps: [
          'Steep coffee in hot water for 4 minutes and strain through a fine channi.',
          'Stir chocolate syrup or melted chocolate into the hot strained coffee until smooth.',
          'Add warm milk and stir gently before serving.',
        ],
      },
    },
  },
  {
    id: 'flat-white',
    number: '06',
    name: 'Flat White',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '5 mins',
    yieldInfo: '1 small cup (~150–165 ml)',
    description:
      'Micro-foamed milk poured over a double espresso for a velvety texture.',
    methods: ['espresso-machine', 'moka-pot'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 double espresso shot (~35–40 ml)',
          '110–120 ml micro-foamed milk (~60°C, fine glossy bubbles)',
        ],
        steps: [
          'Brew a double espresso shot into a small cup.',
          'Steam milk to create fine, glossy microfoam without large bubbles.',
          'Pour the micro-foamed milk smoothly into the espresso.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml)',
          '110–120 ml warm micro-foamed milk (~60°C)',
        ],
        steps: [
          'Brew a concentrated Moka pot shot into a small cup.',
          'Warm milk and froth finely until glossy and velvety.',
          'Pour the milk smoothly into the coffee shot.',
        ],
      },
    },
  },
  {
    id: 'turkish-coffee',
    number: '07',
    name: 'Turkish Coffee',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '5 mins',
    yieldInfo: '1 small cup (~65–75 ml)',
    description:
      'Finely ground coffee simmered with water (and optional sugar) in a cezve without filtering.',
    methods: ['cold-whisk'],
    defaultMethod: 'cold-whisk',
    variants: {
      'cold-whisk': {
        ingredients: [
          '7–8 g ultra-fine Turkish ground coffee (~1.5 heaped tsp)',
          '75 ml cold water (measured in your serving cup)',
          'Optional: 0.5–1.5 tsp fine sugar',
        ],
        steps: [
          'Stir cold water, ultra-fine coffee, and optional sugar in a cezve before applying heat.',
          'Simmer gently on low-medium heat without stirring so foam forms on top.',
          'Spoon foam into the cup just before a full boil, briefly re-warm the brew, pour slowly, and let grounds settle.',
        ],
      },
    },
  },
  {
    id: 'indian-filter-coffee',
    number: '08',
    name: 'Indian Filter Coffee',
    category: 'Hot',
    group: 'Hot Classics',
    prepTime: '15 mins',
    yieldInfo: '1 davara-tumbler (~150 ml)',
    description:
      'Strong decoction brewed in a traditional south Indian filter and mixed with frothy hot milk and sugar.',
    methods: ['south-indian-filter', 'channi', 'moka-pot'],
    defaultMethod: 'south-indian-filter',
    variants: {
      'south-indian-filter': {
        ingredients: [
          '15–18 g coffee powder (~2.5–3 tbsp)',
          '90–100 ml freshly boiled water',
          '100–120 ml hot boiled full-cream milk + 1–1.5 tsp sugar',
        ],
        steps: [
          'Add coffee powder to the upper filter chamber, press lightly with the plunger, and pour hot water over it.',
          'Cover and let the decoction drip into the lower chamber for 12–15 minutes.',
          'Mix 35–45 ml decoction with sugar and hot boiled milk, then pour between tumbler and davara to froth.',
        ],
      },
      channi: {
        ingredients: [
          '18 g coffee powder (~3 tbsp) + 90 ml hot water (steeped 4 mins & strained)',
          '100–120 ml hot boiled full-cream milk + 1–1.5 tsp sugar',
        ],
        steps: [
          'Steep coffee powder in hot water for 4 minutes and strain through a fine channi to make a strong decoction.',
          'Add sugar and hot boiled milk to your cup.',
          'Pour back and forth between two cups/tumblers to build froth before serving.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml strong decoction)',
          '100–120 ml hot boiled full-cream milk + 1–1.5 tsp sugar',
        ],
        steps: [
          'Brew a strong shot in your Moka pot.',
          'Combine the hot brew with sugar and hot boiled milk.',
          'Froth by whisking or pouring between two vessels.',
        ],
      },
    },
  },

  {
    id: 'cold-brew',
    number: '09',
    name: 'Cold Brew Coffee',
    category: 'Iced',
    group: 'Iced, Whipped & Café Favorites',
    prepTime: '12–24 hrs steep',
    yieldInfo: '2–3 servings (concentrate)',
    description:
      'Coarse grounds steeped in cold water for 12–24 hours for a smooth, low-acid concentrate.',
    methods: ['cold-whisk', 'french-press', 'channi'],
    defaultMethod: 'cold-whisk',
    variants: {
      'cold-whisk': {
        ingredients: [
          '60 g coarsely ground coffee (~10 level tbsp)',
          '360 ml cold or room-temperature water',
          'Cold water or milk + ice cubes for serving',
        ],
        steps: [
          'Combine coarse coffee grounds and cold or room-temperature water in a jar and stir gently.',
          'Steep for 12–24 hours, then strain through a fine strainer or filter.',
          'Dilute with cold water or milk over ice to serve.',
        ],
      },
      'french-press': {
        ingredients: [
          '60 g coarsely ground coffee (~10 level tbsp)',
          '360 ml cold or room-temperature water',
          'Cold water or milk + ice cubes for serving',
        ],
        steps: [
          'Add coarse grounds and cold/room-temperature water to a French press and stir gently.',
          'Steep for 12–24 hours, press the plunger down slowly, and pour over ice with water or milk.',
        ],
      },
      channi: {
        ingredients: [
          '60 g coarsely ground coffee (~10 level tbsp)',
          '360 ml cold or room-temperature water',
          'Cold water or milk + ice cubes for serving',
        ],
        steps: [
          'Steep coarse coffee grounds in cold or room-temperature water in a jar for 12–24 hours.',
          'Strain slowly through a fine channi (lined with a paper filter/napkin if desired) and serve over ice.',
        ],
      },
    },
  },
  {
    id: 'dalgona-coffee',
    number: '10',
    name: 'Dalgona Coffee',
    category: 'Iced',
    group: 'Iced, Whipped & Café Favorites',
    prepTime: '5 mins',
    yieldInfo: '1 glass (~200 ml)',
    description:
      'Instant coffee, sugar, and hot water whipped until thick and fluffy, then spooned over cold or warm milk.',
    methods: ['cold-whisk'],
    defaultMethod: 'cold-whisk',
    variants: {
      'cold-whisk': {
        ingredients: [
          '2 tbsp instant coffee',
          '2 tbsp sugar',
          '2 tbsp hot water',
          '180 ml cold or warm milk + ice cubes (if iced)',
        ],
        steps: [
          'Whip instant coffee, sugar, and hot water together for 2–4 minutes until thick and fluffy.',
          'Fill a glass with cold or warm milk (plus ice if serving cold).',
          'Spoon the whipped coffee over the milk and stir before drinking.',
        ],
      },
    },
  },
  {
    id: 'vietnamese-iced-coffee',
    number: '11',
    name: 'Vietnamese Iced Coffee',
    category: 'Iced',
    group: 'Iced, Whipped & Café Favorites',
    prepTime: '6 mins',
    yieldInfo: '1 tall glass',
    description:
      'Dark-roast coffee dripped over sweetened condensed milk and poured over ice.',
    methods: ['south-indian-filter', 'moka-pot', 'channi'],
    defaultMethod: 'south-indian-filter',
    variants: {
      'south-indian-filter': {
        ingredients: [
          '18–20 g dark-roast coffee (~3 tbsp) + 90–100 ml hot water',
          '2–3 tbsp sweetened condensed milk',
          'Ice cubes',
        ],
        steps: [
          'Spoon sweetened condensed milk into a heatproof glass.',
          'Drip hot dark-roast coffee directly over the condensed milk and stir until smooth.',
          'Pour over a glass filled with ice cubes and serve.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot of dark-roast coffee (~35–40 ml)',
          '2–3 tbsp sweetened condensed milk',
          'Ice cubes',
        ],
        steps: [
          'Spoon condensed milk into a glass and pour the hot Moka pot shot over it.',
          'Stir until smooth and glossy.',
          'Pour over ice cubes and serve cold.',
        ],
      },
      channi: {
        ingredients: [
          '18–20 g dark-roast coffee (~3 tbsp) + 90–100 ml hot water (steeped 4 mins & strained)',
          '2–3 tbsp sweetened condensed milk',
          'Ice cubes',
        ],
        steps: [
          'Steep dark-roast coffee in hot water for 4 minutes and strain through a fine channi.',
          'Stir the hot strained coffee into sweetened condensed milk until smooth.',
          'Pour over a glass of ice cubes and stir.',
        ],
      },
    },
  },
  {
    id: 'frappuccino-blended',
    number: '12',
    name: 'Frappuccino / Blended Iced Coffee',
    category: 'Iced',
    group: 'Iced, Whipped & Café Favorites',
    prepTime: '4 mins',
    yieldInfo: '1 tall blended glass (~300 ml)',
    description:
      'Iced coffee or espresso blended with milk, ice, sweetener, and optional whipped cream.',
    methods: ['espresso-machine', 'moka-pot', 'cold-whisk'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 double espresso shot (~35–40 ml, cooled briefly)',
          '120 ml cold milk + 120–150 g ice cubes',
          '1–2 tbsp sweetener or syrup + optional whipped cream',
        ],
        steps: [
          'Brew a double espresso shot and let it cool slightly.',
          'Add espresso, cold milk, sweetener/syrup, and ice cubes to a blender and blend until smooth and slushy.',
          'Pour into a glass and top with whipped cream if desired.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml, cooled briefly)',
          '120 ml cold milk + 120–150 g ice cubes',
          '1–2 tbsp sweetener or syrup + optional whipped cream',
        ],
        steps: [
          'Brew a Moka pot shot and let it cool briefly.',
          'Blend the coffee shot, cold milk, sweetener/syrup, and ice cubes until slushy.',
          'Pour into a glass and add optional whipped cream.',
        ],
      },
      'cold-whisk': {
        ingredients: [
          '60–90 ml strong chilled coffee or cold brew concentrate',
          '120 ml cold milk + 120–150 g ice cubes',
          '1–2 tbsp sweetener or syrup + optional whipped cream',
        ],
        steps: [
          'Add strong chilled coffee, cold milk, sweetener/syrup, and ice cubes to a blender.',
          'Blend until smooth and slushy.',
          'Pour into a glass and top with optional whipped cream.',
        ],
      },
    },
  },
  {
    id: 'caramel-macchiato',
    number: '13',
    name: 'Caramel Macchiato',
    category: 'Hot',
    group: 'Iced, Whipped & Café Favorites',
    prepTime: '5 mins',
    yieldInfo: '1 mug (~220 ml)',
    description:
      'Vanilla-steamed milk topped with espresso shots and a caramel drizzle.',
    methods: ['espresso-machine', 'moka-pot'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 double espresso shot (~35–40 ml)',
          '160 ml steamed milk + vanilla flavor/syrup',
          '1 tbsp caramel sauce for drizzling',
        ],
        steps: [
          'Steam milk with vanilla flavor or vanilla syrup and pour into your mug.',
          'Pour the double espresso shot over the top of the vanilla milk.',
          'Finish with a caramel drizzle on top.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 Moka Pot shot (~35–40 ml)',
          '160 ml warm milk + vanilla flavor/syrup',
          '1 tbsp caramel sauce for drizzling',
        ],
        steps: [
          'Warm milk with vanilla flavor or syrup and pour into a mug.',
          'Pour a fresh Moka pot shot gently over the vanilla milk.',
          'Drizzle caramel sauce over the top.',
        ],
      },
    },
  },
  {
    id: 'dirty-coffee',
    number: '14',
    name: 'Dirty Coffee',
    category: 'Iced',
    group: 'Iced, Whipped & Café Favorites',
    prepTime: '3 mins',
    yieldInfo: '1 small glass (~160–180 ml)',
    description:
      'Hot espresso poured gently over a glass of chilled milk (often enriched with cream or condensed milk) without stirring.',
    methods: ['espresso-machine', 'moka-pot'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '1 hot double espresso shot (~35–40 ml)',
          '130–140 ml ice-cold milk (optionally enriched with cream or condensed milk)',
        ],
        steps: [
          'Pour well-chilled milk (with optional cream or condensed milk) into a chilled glass.',
          'Gently pour the hot double espresso over the cold milk without stirring.',
          'Serve immediately.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '1 hot Moka Pot shot (~35–40 ml)',
          '130–140 ml ice-cold milk (optionally enriched with cream or condensed milk)',
        ],
        steps: [
          'Pour well-chilled milk (with optional cream or condensed milk) into a chilled glass.',
          'Gently pour the hot Moka pot shot over the cold milk without stirring.',
          'Serve immediately.',
        ],
      },
    },
  },
  {
    id: 'espresso-and-tonic',
    number: '15',
    name: 'Espresso & Tonic',
    category: 'Iced',
    group: 'Iced, Whipped & Café Favorites',
    prepTime: '3 mins',
    yieldInfo: '1 tall glass (~220 ml)',
    description:
      'Chilled tonic water paired with espresso over ice for a crisp, aromatic, and sparkling coffee drink.',
    methods: ['espresso-machine', 'moka-pot', 'channi'],
    defaultMethod: 'espresso-machine',
    variants: {
      'espresso-machine': {
        ingredients: [
          '120–150 ml well-chilled tonic water',
          '1 double espresso shot (~35–40 ml)',
          'Ice cubes + optional citrus peel',
        ],
        steps: [
          'Fill a tall glass with ice cubes and pour in cold tonic water.',
          'Slowly pour the espresso over the tonic.',
          'Add optional citrus peel and stir gently before sipping.',
        ],
      },
      'moka-pot': {
        ingredients: [
          '120–150 ml well-chilled tonic water',
          '1 Moka Pot shot (~35–40 ml, cooled briefly)',
          'Ice cubes + optional citrus peel',
        ],
        steps: [
          'Fill a tall glass with ice cubes and pour in cold tonic water.',
          'Slowly pour the Moka pot shot over the tonic.',
          'Add optional citrus peel and stir gently before sipping.',
        ],
      },
      channi: {
        ingredients: [
          '120–150 ml well-chilled tonic water',
          '2.5 tbsp coffee + ⅓ cup hot water (steeped 4 mins, strained & cooled briefly)',
          'Ice cubes + optional citrus peel',
        ],
        steps: [
          'Steep coffee in hot water for 4 minutes, strain through a fine channi, and let cool slightly.',
          'Fill a tall glass with ice cubes and pour in cold tonic water.',
          'Slowly pour the strained coffee over the tonic, add optional citrus peel, and stir gently.',
        ],
      },
    },
  },
];

function Recipes({ setActiveTab }) {
  const [groupFilter, setGroupFilter] = useState('All');
  const [selectedId, setSelectedId] = useState('espresso');
  const [selectedMethod, setSelectedMethod] = useState('espresso-machine');
  const [copiedId, setCopiedId] = useState(null);

  const filteredRecipes = COFFEE_RECIPES.filter((recipe) => {
    if (groupFilter === 'Hot Classics') return recipe.group === 'Hot Classics';
    if (groupFilter === 'Iced & Café') return recipe.group === 'Iced, Whipped & Café Favorites';
    return true;
  });

  const activeRecipe =
    filteredRecipes.find((r) => r.id === selectedId) ||
    filteredRecipes[0] ||
    COFFEE_RECIPES[0];

  const handleSelectDrink = (nextId) => {
    setSelectedId(nextId);
    const target = COFFEE_RECIPES.find((r) => r.id === nextId);
    if (target && !target.methods.includes(selectedMethod)) {
      setSelectedMethod(target.defaultMethod);
    }
  };

  const handleGroupChange = (nextGroup) => {
    setGroupFilter(nextGroup);
    const nextList = COFFEE_RECIPES.filter((recipe) => {
      if (nextGroup === 'Hot Classics') return recipe.group === 'Hot Classics';
      if (nextGroup === 'Iced & Café') return recipe.group === 'Iced, Whipped & Café Favorites';
      return true;
    });
    if (nextList.length > 0 && !nextList.some((r) => r.id === selectedId)) {
      const firstDrink = nextList[0];
      setSelectedId(firstDrink.id);
      if (!firstDrink.methods.includes(selectedMethod)) {
        setSelectedMethod(firstDrink.defaultMethod);
      }
    }
  };

  const effectiveMethod = activeRecipe.methods.includes(selectedMethod)
    ? selectedMethod
    : activeRecipe.defaultMethod;

  const activeVariant =
    activeRecipe.variants[effectiveMethod] ||
    activeRecipe.variants[activeRecipe.defaultMethod];

  const activeMethodLabel =
    BREW_METHODS.find((m) => m.id === effectiveMethod)?.label || effectiveMethod;

  const handleCopy = (recipe) => {
    const ingList = activeVariant.ingredients.map((i) => `- ${i}`).join('\n');
    const stepList = activeVariant.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n');
    const text = `${recipe.name} (${activeMethodLabel})\n${recipe.description}\n\nIngredients:\n${ingList}\n\nSteps:\n${stepList}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedId(recipe.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="py-1 py-md-2">
      <div className="p-3 p-sm-4 rounded-4 surface-panel mb-4">
        <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
          15 SIGNATURE DRINKS • RECIPES
        </span>
        <h1 className="h2 fw-bold mb-1">Coffee Recipes</h1>
        <p className="text-body-secondary mb-0">
          Pick a drink and brewing method from the dropdowns to adapt the ingredients and steps.
        </p>
      </div>

      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel">
        <div className="row g-3 align-items-end mb-4 pb-4 border-bottom">
          <div className="col-md-5">
            <label
              htmlFor="coffeeRecipeDropdown"
              className="form-label font-monospace text-coffee text-uppercase fw-bold small mb-2"
            >
              1. Select Drink
            </label>
            <select
              id="coffeeRecipeDropdown"
              className="form-select rounded-3 border-coffee surface-inset fw-semibold"
              value={activeRecipe.id}
              onChange={(e) => handleSelectDrink(e.target.value)}
            >
              {filteredRecipes.map((recipe) => (
                <option key={recipe.id} value={recipe.id}>
                  {recipe.number}. {recipe.name} ({recipe.category})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <label
              htmlFor="brewMethodDropdown"
              className="form-label font-monospace text-coffee text-uppercase fw-bold small mb-2"
            >
              2. Brewing Method
            </label>
            <select
              id="brewMethodDropdown"
              className="form-select rounded-3 border-coffee surface-inset fw-semibold"
              value={effectiveMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
            >
              {activeRecipe.methods.map((methodId) => {
                const m = BREW_METHODS.find((item) => item.id === methodId);
                return (
                  <option key={methodId} value={methodId}>
                    {m ? m.label : methodId}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="col-md-3 d-flex flex-column align-items-md-end">
            <span className="font-monospace text-coffee text-uppercase fw-bold small mb-2">
              Collection
            </span>
            <div className="surface-inset rounded-pill p-1 d-inline-flex flex-wrap gap-1">
              {['All', 'Hot Classics', 'Iced & Café'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleGroupChange(tab)}
                  className={`btn btn-sm rounded-pill px-2 py-1 fw-semibold border-0 ${
                    groupFilter === tab ? 'btn-coffee shadow-sm' : 'text-body-secondary bg-transparent'
                  }`}
                  style={{ fontSize: '0.75rem' }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 p-md-4 rounded-4 bg-coffee-tint border border-coffee">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
            <div className="d-flex flex-wrap align-items-center gap-2">
              <span
                className="badge rounded-pill px-3 py-2 font-monospace"
                style={{ backgroundColor: 'var(--coffee-accent)', color: '#fff' }}
              >
                {activeRecipe.number} • {activeRecipe.group}
              </span>
              <span className="badge surface-inset text-coffee rounded-pill font-monospace">
                {activeMethodLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(activeRecipe)}
              className="btn btn-sm btn-outline-secondary rounded-pill px-3 font-monospace"
              style={{ fontSize: '0.75rem' }}
            >
              {copiedId === activeRecipe.id ? '✓ Copied' : 'Copy Recipe'}
            </button>
          </div>

          <h3 className="fw-bold mb-1">{activeRecipe.name}</h3>
          <p className="text-body-secondary small mb-3">{activeRecipe.description}</p>

          <div className="p-3 rounded-3 surface-inset small mb-4 d-flex flex-wrap justify-content-between gap-2">
            <span>
              <strong className="text-coffee">Method:</strong> {activeMethodLabel}
            </span>
            <span>
              <strong className="text-coffee">Prep Time:</strong> {activeRecipe.prepTime}
            </span>
            <span>
              <strong className="text-coffee">Yield:</strong> {activeRecipe.yieldInfo}
            </span>
          </div>

          <h6 className="font-monospace text-coffee text-uppercase fw-bold small mb-2">
            Ingredients ({activeMethodLabel}):
          </h6>
          <ul className="list-unstyled p-3 rounded-3 surface-inset small mb-4 d-flex flex-column gap-2">
            {activeVariant.ingredients.map((item, idx) => (
              <li key={idx} className="d-flex align-items-start gap-2 fw-medium">
                <span className="font-monospace fw-bold text-coffee">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h6 className="font-monospace text-coffee text-uppercase fw-bold small mb-2">
            How to Make It ({activeMethodLabel}):
          </h6>
          <ol className="list-unstyled d-flex flex-column gap-2 mb-4">
            {activeVariant.steps.map((step, index) => (
              <li
                key={index}
                className="p-3 rounded-3 surface-inset d-flex align-items-start gap-3"
              >
                <span
                  className="badge rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 font-monospace"
                  style={{
                    width: '25px',
                    height: '25px',
                    backgroundColor: 'var(--coffee-accent)',
                    color: '#fff',
                  }}
                >
                  {index + 1}
                </span>
                <span className="small fw-medium">{step}</span>
              </li>
            ))}
          </ol>

          {setActiveTab && (
            <div className="p-3 rounded-3 surface-inset d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
              <span className="small text-body-secondary">
                Want to match beans or check roast profiles for this drink?
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('beans')}
                className="btn btn-sm btn-coffee rounded-pill px-3 fw-semibold flex-shrink-0"
              >
                Beans &amp; Roasts &rarr;
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Recipes;