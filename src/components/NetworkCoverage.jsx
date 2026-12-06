import { ArrowRight } from 'lucide-react';
import Link from './Link';
import { DISTRICT_GROUPS } from '../pages/seoPagesData';

export default function NetworkCoverage() {
  return (
    <section id="coverage" className="section section-neutral">
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.05rem)', marginBottom: '0.3rem' }}>
            Where we operate
          </h2>
          <p style={{ color: 'var(--ink-body)', fontSize: '0.94rem', maxWidth: '620px' }}>
            Mobile LED vans and roadshow vehicles available across Kerala, Karnataka, and Tamil
            Nadu. Select your city or state to enquire.
          </p>
        </div>

        <div className="location-table">
          {DISTRICT_GROUPS.map((group) => (
            <div key={group.state} className="location-row">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--btn-navy)' }}>
                {group.state}
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.15rem' }}>
                {group.districts.map((d) => (
                  <Link key={d.slug} to={d.slug} className="city-link">
                    {d.name}
                  </Link>
                ))}
              </div>

              <Link to={group.statePath} className="inline-link" style={{ justifySelf: 'start' }}>
                {group.state} <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
