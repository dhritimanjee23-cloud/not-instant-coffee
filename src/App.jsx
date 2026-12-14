import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import WhyNotInstant from './components/WhyNotInstant';
import CafeMatch from './components/CafeMatch';
import BeansAndRoasts from './components/BeansAndRoasts';
import gardenBg from './assets/coffee-garden.jpg';
import BrewMethods from './components/BrewMethods';
import Recipes from './components/Recipes';
import WeatherBrew from './components/WeatherBrew';

function App() {
  const [activeTab, setActiveTab] = useState('why');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };
  const [loadingProgress, setLoadingProgress] = useState(0);

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setLoadingProgress(40);
    setActiveTab(tab);
    setTimeout(() => setLoadingProgress(85), 100);
    setTimeout(() => setLoadingProgress(100), 220);
    setTimeout(() => setLoadingProgress(0), 420);
  };

  return (
    <div className="min-vh-100 d-flex flex-column position-relative text-body">
      <img
        src={gardenBg}
        alt=""
        aria-hidden="true"
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
          objectFit: 'cover',
          zIndex: -2,
          filter: theme === 'dark' ? 'brightness(0.32)' : 'brightness(0.42)',
          transition: 'filter 0.3s ease',
        }}
      />

      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        theme={theme}
        toggleTheme={toggleTheme}
        loadingProgress={loadingProgress}
      />

      <main className="container py-3 py-md-5 flex-grow-1">
        {activeTab === 'weather' && <WeatherBrew setActiveTab={handleTabChange} />}        
        {activeTab === 'recipes' && <Recipes setActiveTab={handleTabChange} />}
        {activeTab === 'brewing' && <BrewMethods setActiveTab={handleTabChange} />}
        {activeTab === 'why' && (
          <WhyNotInstant setActiveTab={handleTabChange} theme={theme} />
        )}

        {activeTab === 'order' && <CafeMatch />}

        {activeTab === 'beans' && <BeansAndRoasts setActiveTab={handleTabChange} />}

        {/* {activeTab === 'brewing' && (
          <div className="p-4 p-md-5 rounded-4 surface-panel">
            <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
              HOME BREWING • RATIOS &amp; FIXES
            </span>
            <h1 className="h2 fw-bold mb-1">Brew Methods</h1>
            <p className="text-body-secondary mb-0">
              French Press, V60, Moka Pot, and Ratio Calculator go here.
            </p>
          </div>
        )} */}

        {/* {activeTab === 'recipes' && (
          <div className="p-4 p-md-5 rounded-4 surface-panel">
            <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
              HOT &amp; ICED • KITCHEN-FRIENDLY
            </span>
            <h1 className="h2 fw-bold mb-1">Recipes</h1>
            <p className="text-body-secondary mb-0">
              Hot &amp; iced ground coffee recipes go here.
            </p>
          </div>
        )} */}

        {activeTab === 'news' && (
          <div className="p-4 p-md-5 rounded-4 surface-panel">
            <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
              INDUSTRY • ORIGINS &amp; ROASTERS
            </span>
            <h1 className="h2 fw-bold mb-1">Coffee News</h1>
            <p className="text-body-secondary mb-0">
              Live specialty coffee headlines go here.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;