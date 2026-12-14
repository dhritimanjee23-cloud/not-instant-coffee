function CupAnatomy({ drinkName, layers }) {
  return (
    <div className="d-flex flex-column align-items-center">
      <div
        className="w-100 border border-2 border-coffee rounded-top-2 rounded-bottom-5 overflow-hidden d-flex flex-column shadow-sm"
        style={{
          maxWidth: '175px',
          height: '215px',
          backgroundColor: 'rgba(111, 78, 55, 0.06)',
        }}
        role="img"
        aria-label={`Visual cup breakdown for ${drinkName}`}
      >
        <div style={{ flexGrow: 1 }} />

        {layers.map((layer, idx) => (
          <div
            key={idx}
            className="w-100 d-flex align-items-center justify-content-center px-2 text-center fw-semibold"
            style={{
              height: `${layer.pct}%`,
              backgroundColor: layer.color,
              color: layer.textDark ? '#2c1e16' : '#ffffff',
              fontSize: '0.72rem',
              borderTop: idx > 0 ? '1px solid rgba(0,0,0,0.08)' : 'none',
              transition: 'height 0.35s ease',
            }}
          >
            {layer.pct >= 14 && (
              <span>
                {layer.label} ({layer.pct}%)
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="d-flex flex-wrap justify-content-center gap-1 mt-2">
        {layers.map((layer, idx) => (
          <span
            key={idx}
            className="badge rounded-pill border border-coffee text-body fw-normal"
            style={{ fontSize: '0.68rem' }}
          >
            <span
              className="d-inline-block rounded-circle me-1"
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: layer.color,
                border: '1px solid rgba(0,0,0,0.2)',
              }}
            />
            {layer.label} {layer.pct}%
          </span>
        ))}
      </div>
    </div>
  );
}

export default CupAnatomy;