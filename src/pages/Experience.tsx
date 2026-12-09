import { useMemo, useState } from 'react';
import { ExperienceCard } from '../components/ExperienceCard';
import { PageTransition } from '../components/PageTransition';
import { experiences } from '../data/experience';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ExperienceType } from '../types';

const TYPES: Array<'All' | ExperienceType> = [
  'All',
  'Internship',
  'Teaching',
  'Leadership',
  'Other',
];

export default function Experience() {
  useDocumentMeta({
    title: 'Experience',
    description:
      'Internships, university teaching assistantships, and technical mentoring experience of Suyash Srivastava.',
    path: '/experience',
  });

  const [selectedType, setSelectedType] = useState<'All' | ExperienceType>('All');
  const visibleExperiences = useMemo(() => getVisibleItems(experiences), []);

  const filteredExperiences = useMemo(() => {
    if (selectedType === 'All') return visibleExperiences;
    return visibleExperiences.filter((e) => e.type === selectedType);
  }, [selectedType, visibleExperiences]);

  const getCount = (type: 'All' | ExperienceType) =>
    type === 'All'
      ? visibleExperiences.length
      : visibleExperiences.filter((e) => e.type === type).length;

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <header className="max-w-3xl border-b border-hairline pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Roles &amp; Teaching
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Experience
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary">
            Industry internships, university teaching assistantships, and
            collaborative engineering roles.
          </p>
        </header>

        {/* Type Filter Tabs */}
        <div
          role="tablist"
          aria-label="Experience types"
          className="mt-8 flex flex-wrap gap-2"
        >
          {TYPES.map((type) => {
            const count = getCount(type);
            const active = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedType(type)}
                className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-accent bg-accent-tint font-medium text-accent'
                    : 'border-hairline bg-surface text-secondary hover:border-strong hover:text-ink'
                }`}
              >
                {type} ({count})
              </button>
            );
          })}
        </div>

        {/* Vertical Timeline */}
        <div className="mt-10 max-w-3xl">
          {filteredExperiences.length > 0 ? (
            filteredExperiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))
          ) : (
            <div className="border border-hairline bg-surface p-8 text-center">
              <p className="text-sm text-secondary">
                No entries currently listed under {selectedType}.
              </p>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
