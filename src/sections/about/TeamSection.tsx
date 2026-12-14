'use client';

import { useState } from 'react';
import { TEAM } from '../../data/about';
import './team-section.css';

function TeamCard({ person, index }: { person: (typeof TEAM)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`abt-team__card${open ? ' is-open' : ''}`}>
      <img className="abt-team__bg" src={person.photo} alt={person.name} loading="lazy" />
      <div className="abt-team__shade" aria-hidden="true" />
      <span className="abt-team__idx" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="abt-team__id" aria-hidden={open}>
        <h3 className="abt-team__name">{person.name}</h3>
        <p className="abt-team__role">{person.role}</p>
        <button
          type="button"
          className="abt-team__more"
          aria-expanded={open}
          tabIndex={open ? -1 : 0}
          onClick={() => setOpen(true)}
        >
          Read more <span aria-hidden="true">+</span>
        </button>
      </div>
      <div className="abt-team__panel" aria-hidden={!open}>
        <div className="abt-team__panel-in" data-lenis-prevent>
          <p className="abt-team__role">{person.role}</p>
          <h3 className="abt-team__name">{person.name}</h3>
          <p className="abt-team__bio">{person.bio}</p>
        </div>
        <button
          type="button"
          className="abt-team__more"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
    </article>
  );
}

/** Management team: three photo cards in a row; "Read more" slides the bio panel up over the photo. */
export function TeamSection() {
  return (
    <section className="section abt-team">
      <div className="abt-team__inner">
        <p className="abt-team__kicker">Leadership</p>
        <h2 className="abt-team__title">Management Team</h2>
        <div className="abt-team__grid">
          {TEAM.map((p, i) => (
            <TeamCard key={p.name} person={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
