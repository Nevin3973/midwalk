import { ArrowRight } from 'lucide-react';
import Link from './Link';
import { DISTRICT_GROUPS } from '../pages/seoPagesData';

export default function NetworkCoverage() {
  return (
    <section id="coverage" className="section section-neutral">
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 className="section-title">Where we operate</h2>
          <p className="section-subtitle" style={{ maxWidth: '620px' }}>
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

              <div className="city-links-wrap">
                {group.districts.map((d) => (
                  <Link key={d.slug} to={d.slug} className="city-link">
                    {d.name}
                  </Link>
                ))}
              </div>

              <Link to={group.statePath} className="inline-link" style={{ justifySelf: 'start' }}>
                {group.state} <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
