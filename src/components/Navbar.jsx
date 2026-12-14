import { useState } from 'react';

function Navbar({ activeTab, setActiveTab, theme, toggleTheme, loadingProgress = 0}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: 'why', label: 'Why Not Instant?' },
    { id: 'beans', label: 'Beans & Roasts' },
    { id: 'brewing', label: 'Brew Methods' },
    { id: 'recipes', label: 'Recipes' },
    { id: 'weather', label: 'Weather Brew' },
  ];

  const isDark = theme === 'dark';

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setMenuOpen(false); 
  };

  return (
    <header
      className="sticky-top bg-body bg-opacity-75 border-bottom py-2 py-md-3 position-relative"
      style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
    >
      <div className="container">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('why')}
            className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-body text-truncate"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-coffee flex-shrink-0"
            >
              <path d="M17 8h1a3 3 0 0 1 0 6h-1" />
              <path
                d="M3 8h14v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"
                fill="currentColor"
                fillOpacity="0.18"
              />
              <line x1="6" x2="6" y1="1" y2="4" />
              <line x1="10" x2="10" y1="1" y2="4" />
              <line x1="14" x2="14" y1="1" y2="4" />
              <line x1="2" x2="19" y1="22" y2="22" />
            </svg>

            <span className="font-monospace fw-bold fs-6 fs-md-5 tracking-tight">
              not-instant-coffee
            </span>
          </button>

          <nav className="d-none d-lg-flex align-items-center bg-body-secondary border rounded-pill p-1 gap-1 shadow-sm">
            {navLinks.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavClick(tab.id)}
                  className={`btn btn-sm rounded-pill px-3 py-1 fw-medium border-0 ${
                    isActive
                      ? 'btn-coffee shadow-sm'
                      : 'text-body-secondary bg-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="d-flex align-items-center gap-1 gap-sm-2 flex-shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="btn btn-sm btn-outline-secondary rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: '34px', height: '34px' }}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle color theme"
            >
              {isDark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-coffee"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('order')}
              className={`btn btn-sm rounded-pill px-2 px-sm-3 py-1 py-sm-2 fw-semibold d-inline-flex align-items-center gap-1 shadow-sm ${
                activeTab === 'order' ? 'btn-dark' : 'btn-coffee'
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              <span>Cafe Match</span>
              <span aria-hidden="true">&rarr;</span>
            </button>

            <button
              className="btn btn-sm btn-outline-secondary rounded-pill d-lg-none px-2 px-sm-3 py-1"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              style={{ fontSize: '0.82rem' }}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="d-lg-none mt-2 pt-2 border-top">
            <div className="d-flex flex-column gap-1 p-2 rounded-4 bg-body-secondary border">
              {navLinks.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleNavClick(tab.id)}
                    className={`btn rounded-3 px-3 py-2 text-start fw-medium border-0 ${
                      isActive
                        ? 'btn-coffee'
                        : 'text-body-secondary bg-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
     <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '4px',
          zIndex: 1050,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
>
        <div
          style={{
            height: '100%',
            width: `${loadingProgress}%`,
            opacity: loadingProgress > 0 && loadingProgress < 100 ? 1 : 0,
            backgroundColor: '#c89b6e',
            transition: 'width 0.2s ease-out, opacity 0.2s ease',
          }}
        />
      </div>
    </header>
  );
}

export default Navbar;