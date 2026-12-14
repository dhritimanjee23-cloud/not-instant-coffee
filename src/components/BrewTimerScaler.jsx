import { useState, useEffect, useRef } from 'react';

const BREW_PRESETS = {
  v60: {
    name: 'V60 Pour-Over',
    ratio: 16, 
    gramsPerCup: 15,
    bloomSeconds: 35,
    brewSeconds: 115,
    grind: 'Medium-Fine (Table Salt)',
    waterTemp: '93°C (Wait 45s off boil)',
    bloomNote: 'Pour 2× coffee weight in water gently to wet all grounds & release CO₂.',
    brewNote: 'Pour remaining water in slow concentric circles until target weight.',
  },
  frenchPress: {
    name: 'French Press',
    ratio: 15,
    gramsPerCup: 16,
    bloomSeconds: 30,
    brewSeconds: 210, 
    grind: 'Coarse (Sea Salt)',
    waterTemp: '94°C (Wait 30s off boil)',
    bloomNote: 'Pour half the water, wait 30s, then stir the floating crust gently.',
    brewNote: 'Top up remaining water, place lid on top without plunging yet, and steep.',
  },
  mokaPot: {
    name: 'Moka Pot',
    ratio: 10,
    gramsPerCup: 14,
    bloomSeconds: 0, 
    brewSeconds: 180,
    grind: 'Fine-Medium (Finer than drip)',
    waterTemp: 'Pre-boiled water in base chamber',
    bloomNote: '',
    brewNote: 'Keep heat medium-low; remove from stove the second golden sputtering starts.',
  },
  channi: {
    name: 'Hostel Channi (Strainer)',
    ratio: 15,
    gramsPerCup: 15,
    bloomSeconds: 30,
    brewSeconds: 180,
    grind: 'Medium-Coarse',
    waterTemp: '92°C (Wait 1 min off boil)',
    bloomNote: 'Add grounds to mug, pour a splash of hot water, and swirl for 30s.',
    brewNote: 'Add remaining water, steep covered, then pour slowly through a fine tea channi.',
  },
};

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 pleasant warm tone
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
  }
}

function BrewTimerScaler() {
  const [methodKey, setMethodKey] = useState('v60');
  const [cups, setCups] = useState(1);
  const [soundOn, setSoundOn] = useState(true);

  const [stage, setStage] = useState('idle');
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(BREW_PRESETS.v60.bloomSeconds);

  const soundRef = useRef(soundOn);
  soundRef.current = soundOn;

  const preset = BREW_PRESETS[methodKey];

  const coffeeGrams = preset.gramsPerCup * cups;
  const approxTablespoons = (coffeeGrams / 6).toFixed(1);
  const totalWaterMl = coffeeGrams * preset.ratio;
  const bloomWaterMl = preset.bloomSeconds > 0 ? coffeeGrams * 2 : 0;

  const totalStageSeconds =
    stage === 'blooming'
      ? preset.bloomSeconds
      : stage === 'brewing'
      ? preset.brewSeconds
      : preset.bloomSeconds || preset.brewSeconds;

  const progressPercent =
    stage === 'idle'
      ? 0
      : stage === 'done'
      ? 100
      : Math.min(100, Math.round(((totalStageSeconds - secondsLeft) / totalStageSeconds) * 100));

  const handleSelectMethod = (key) => {
    const next = BREW_PRESETS[key];
    setMethodKey(key);
    setIsRunning(false);
    setStage('idle');
    setSecondsLeft(next.bloomSeconds > 0 ? next.bloomSeconds : next.brewSeconds);
  };

  const handleStartPause = () => {
    if (stage === 'idle' || stage === 'done') {
      if (preset.bloomSeconds > 0) {
        setStage('blooming');
        setSecondsLeft(preset.bloomSeconds);
      } else {
        setStage('brewing');
        setSecondsLeft(preset.brewSeconds);
      }
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setStage('idle');
    setSecondsLeft(preset.bloomSeconds > 0 ? preset.bloomSeconds : preset.brewSeconds);
  };

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (soundRef.current) playChime();

        if (stage === 'blooming') {
          setStage('brewing');
          return preset.brewSeconds;
        }

        setStage('done');
        setIsRunning(false);
        return 0;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning, stage, preset.brewSeconds]);

  return (
    <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel border border-coffee shadow-sm mb-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div>
          <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
            RATIO + TIMER
          </span>
          <h2 className="h3 fw-bold mb-1">Precision Brew Timer &amp; Ratio Scaler</h2>
          <p className="text-body-secondary mb-0">
            Scale coffee-to-water ratios for 1–4 cups and follow guided bloom &amp; steep countdowns.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSoundOn((prev) => !prev)}
          className="btn btn-sm btn-outline-secondary rounded-pill px-3 font-monospace"
        >
          {soundOn ? '🔔 Chime On' : '🔕 Chime Off'}
        </button>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {Object.entries(BREW_PRESETS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleSelectMethod(key)}
            className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold ${
              methodKey === key ? 'btn-coffee shadow-sm' : 'btn-outline-secondary'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-6">
          <div className="p-3 p-md-4 rounded-4 bg-body border border-coffee h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="font-monospace small text-body-secondary fw-bold">
                  BATCH SIZE (1 CUP = ~240ML)
                </span>
                <div className="btn-group" role="group" aria-label="Select cup count">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setCups(num)}
                      className={`btn btn-sm font-monospace fw-bold ${
                        cups === num ? 'btn-coffee' : 'btn-outline-secondary'
                      }`}
                    >
                      {num} {num === 1 ? 'Cup' : 'Cups'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="row g-2 my-3">
                <div className="col-4">
                  <div className="p-3 rounded-3 bg-coffee-tint border border-coffee text-center">
                    <div className="small font-monospace text-body-secondary">COFFEE</div>
                    <div className="h4 fw-bold text-coffee mb-0">{coffeeGrams}g</div>
                    <div className="small text-body-secondary">~{approxTablespoons} tbsp</div>
                  </div>
                </div>

                <div className="col-4">
                  <div className="p-3 rounded-3 bg-coffee-tint border border-coffee text-center">
                    <div className="small font-monospace text-body-secondary">WATER</div>
                    <div className="h4 fw-bold text-coffee mb-0">{totalWaterMl}ml</div>
                    <div className="small text-body-secondary">1:{preset.ratio} ratio</div>
                  </div>
                </div>

                <div className="col-4">
                  <div className="p-3 rounded-3 bg-coffee-tint border border-coffee text-center">
                    <div className="small font-monospace text-body-secondary">BLOOM</div>
                    <div className="h4 fw-bold text-coffee mb-0">
                      {bloomWaterMl > 0 ? `${bloomWaterMl}ml` : 'Skip'}
                    </div>
                    <div className="small text-body-secondary">
                      {preset.bloomSeconds > 0 ? `${preset.bloomSeconds}s` : 'Direct'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 border-top small text-body-secondary">
              <div className="mb-1">
                <strong className="text-body">Grind:</strong> {preset.grind}
              </div>
              <div>
                <strong className="text-body">Temp:</strong> {preset.waterTemp}
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="p-3 p-md-4 rounded-4 bg-coffee-tint border border-coffee h-100 d-flex flex-column justify-content-between text-center">
            <div>
              <span
                className="badge rounded-pill px-3 py-2 font-monospace mb-2"
                style={{ backgroundColor: 'var(--coffee-accent)', color: '#fff' }}
              >
                {stage === 'idle' && 'READY TO BREW'}
                {stage === 'blooming' && 'STAGE 1 OF 2 • BLOOM PHASE'}
                {stage === 'brewing' &&
                  (preset.bloomSeconds > 0 ? 'STAGE 2 OF 2 • POUR & STEEP' : 'BREWING PHASE')}
                {stage === 'done' && 'BREW COMPLETE • ENJOY!'}
              </span>

              <div className="display-3 fw-bold font-monospace my-2 text-coffee">
                {formatTime(secondsLeft)}
              </div>

              <div className="progress rounded-pill mb-3" style={{ height: '8px' }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{
                    width: `${progressPercent}%`,
                    backgroundColor: 'var(--coffee-accent)',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>

              <p className="small fw-medium mb-4 px-2">
                {stage === 'idle' &&
                  `Measure ${coffeeGrams}g coffee and heat ${totalWaterMl}ml water, then press Start.`}
                {stage === 'blooming' && preset.bloomNote}
                {stage === 'brewing' && preset.brewNote}
                {stage === 'done' && 'Swirl your cup gently to balance temperature and flavor.'}
              </p>
            </div>

            <div className="d-flex justify-content-center gap-2">
              <button
                type="button"
                onClick={handleStartPause}
                className="btn btn-coffee rounded-pill px-4 py-2 fw-semibold shadow-sm"
              >
                {isRunning
                  ? 'Pause Timer'
                  : stage === 'idle'
                  ? 'Start Brew'
                  : stage === 'done'
                  ? 'Brew Again'
                  : 'Resume'}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-semibold"
                disabled={stage === 'idle' && !isRunning}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrewTimerScaler;