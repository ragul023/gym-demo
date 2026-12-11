import { MACHINES } from "../data/clubData.js";

export default function MachinesSection({ onSelectMachine }) {
  return (
    <section className="machines-section" id="machines" data-section-theme="dark">
      <div className="container">
        <div className="section-header-split">
          <div className="badge-pair">
            <span className="badge-num">{MACHINES.length}</span>
            <span className="badge-pill">Machines Available</span>
          </div>
          <h2 className="section-title">Machines</h2>
        </div>

        <div className="machines-grid">
          {MACHINES.map((machine) => (
            <article
              key={machine.id}
              className={`machine-card machine-card--${machine.layout}`}
              onClick={() => onSelectMachine(machine)}
            >
              <div className="machine-card__media">
                <img src={machine.image} alt={machine.alt} loading="lazy" />
              </div>
              <div className="machine-card__footer">
                <h3 className="machine-card__title">{machine.title}</h3>
                <div className="machine-card__chips">
                  {machine.chips.map((chip) => (
                    <span key={chip} className="meta-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
