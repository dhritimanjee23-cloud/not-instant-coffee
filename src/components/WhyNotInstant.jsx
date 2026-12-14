import espressoImg from '../assets/Espresso.jpg';
import instantImg from '../assets/Instant.jpg';
import roastedImg from '../assets/Roasted.jpg';

function WhyNotInstant({ setActiveTab }) {
  const myths = [
    {
      title: '“Real coffee requires an expensive espresso machine.”',
      reality:
        'A ₹400 South Indian brass/steel filter, a ₹600 French Press, or even a standard kitchen tea strainer (channi) brews café-grade coffee at home.',
    },
    {
      title: '“Black or real coffee is always harsh and bitter.”',
      reality:
        'Instant coffee tastes harsh because it is over-roasted and stripped of aromatic oils. Fresh medium-roast Arabica is naturally sweet, nutty, and chocolatey.',
    },
    {
      title: '“Brewing ground coffee takes 20 minutes every morning.”',
      reality:
        'Boiling water and steeping ground coffee takes 3 to 4 minutes—roughly the same time it takes to make instant coffee or toast bread.',
    },
  ];

  return (
    <div className="py-1 py-md-2">
      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel mb-4 mb-md-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="badge rounded-pill px-3 py-2 mb-3 font-monospace bg-coffee-tint border border-coffee">
              FRESH BEANS • ZERO SNOBBERY
            </span>
            <h1 className="display-5 fw-bold mb-3">
              Life is too short for <span className="text-coffee">burnt instant powder.</span>
            </h1>
            <p className="lead text-body-secondary mb-4">
              Instant coffee is pre-brewed, dehydrated, and stripped of flavor for shelf life.
              Switching to fresh roasted ground coffee takes 4 minutes and costs less per cup than a café visit.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('order')}
                className="btn btn-coffee btn-lg rounded-pill px-4 fw-semibold shadow-sm"
              >
                Find Your Café Order &rarr;
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('beans')}
                className="btn btn-outline-secondary btn-lg rounded-pill px-4 fw-semibold"
              >
                Find Beans
              </button>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="rounded-4 overflow-hidden border border-coffee shadow-sm">
              <img
                src={espressoImg}
                alt="Freshly pulled espresso with golden crema"
                className="w-100"
                style={{ height: '300px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel mb-4 mb-md-5">
        <div className="mb-4">
          <span className="font-monospace text-coffee small text-uppercase fw-bold">
            Side-by-Side Reality Check
          </span>
          <h2 className="h3 fw-bold mt-1 mb-1">Instant Coffee vs. Fresh Ground Beans</h2>
          <p className="text-body-secondary small mb-0">
            Why your daily mug tastes flat—and what happens when you switch to real roasted beans.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="rounded-4 overflow-hidden surface-inset h-100 d-flex flex-column">
              <img
                src={instantImg}
                alt="Dehydrated instant coffee granules"
                className="w-100"
                style={{ height: '190px', objectFit: 'cover' }}
              />
              <div className="p-3 p-md-4 flex-grow-1">
                <span className="badge bg-secondary rounded-pill mb-2 font-monospace">
                  FACTORY DEHYDRATED
                </span>
                <h3 className="h5 fw-bold mb-2">Instant Coffee Powder</h3>
                <ul className="list-unstyled small text-body-secondary mb-0">
                  <li className="py-2 border-bottom">
                    <strong className="text-body">Beans Used:</strong> Mostly low-grade commodity Robusta bred for yield, not flavor.
                  </li>
                  <li className="py-2 border-bottom">
                    <strong className="text-body">Processing:</strong> Industrial brewed and spray/freeze-dried, losing 80%+ of volatile aroma oils.
                  </li>
                  <li className="pt-2">
                    <strong className="text-body">Result:</strong> Flat, hollow bitterness that needs heavy sugar and milk to hide.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="rounded-4 overflow-hidden bg-coffee-tint border border-coffee h-100 d-flex flex-column">
              <img
                src={roastedImg}
                alt="Freshly roasted specialty coffee beans"
                className="w-100"
                style={{ height: '190px', objectFit: 'cover' }}
              />
              <div className="p-3 p-md-4 flex-grow-1">
                <span
                  className="badge rounded-pill mb-2 font-monospace"
                  style={{ backgroundColor: 'var(--coffee-accent)', color: '#fff' }}
                >
                  SMALL-BATCH ROASTED
                </span>
                <h3 className="h5 fw-bold mb-2">Fresh Ground Coffee</h3>
                <ul className="list-unstyled small text-body mb-0">
                  <li className="py-2 border-bottom border-coffee">
                    <strong className="text-coffee">Beans Used:</strong> High-elevation Arabica &amp; specialty estates harvested for natural sweetness.
                  </li>
                  <li className="py-2 border-bottom border-coffee">
                    <strong className="text-coffee">Processing:</strong> Roasted fresh to order, preserving natural cacao, caramel, and fruit oils.
                  </li>
                  <li className="pt-2">
                    <strong className="text-coffee">Result:</strong> Rich, aromatic cup you can enjoy black or with a splash of milk—no sugar required.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel">
        <div className="mb-4">
          <span className="font-monospace text-coffee small text-uppercase fw-bold">
            Busting Excuses
          </span>
          <h2 className="h3 fw-bold mt-1 mb-0">3 Myths Keeping You on Instant Coffee</h2>
        </div>

        <div className="row g-3">
          {myths.map((item, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="p-3 p-md-4 rounded-4 surface-inset h-100">
                <span className="badge bg-coffee-tint text-coffee border border-coffee font-monospace mb-2">
                  MYTH 0{idx + 1}
                </span>
                <h4 className="h6 fw-bold mb-2">{item.title}</h4>
                <p className="small text-body-secondary mb-0">{item.reality}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default WhyNotInstant;