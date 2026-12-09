import { useMemo, useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ProjectCategory } from '../types';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Software Development',
  'Web Development',
  'Embedded Systems',
  'Research',
  'Academic Projects',
];

export default function Projects() {
  useDocumentMeta({
    title: 'Projects',
    description:
      'Software systems, web platforms, embedded hardware, and academic engineering projects by Suyash Srivastava.',
    path: '/projects',
  });

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const visibleProjects = useMemo(() => getVisibleItems(projects), []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return visibleProjects;
    return visibleProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, visibleProjects]);

  const getCount = (cat: 'All' | ProjectCategory) =>
    cat === 'All'
      ? visibleProjects.length
      : visibleProjects.filter((p) => p.category === cat).length;

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <header className="max-w-3xl border-b border-hairline pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Engineering &amp; Systems
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Projects
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary">
            Verified software, web, and embedded systems projects from my public
            repositories, with structured engineering case studies.
          </p>
        </header>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const count = getCount(category);
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-accent bg-accent-tint font-medium text-accent'
                    : 'border-hairline bg-surface text-secondary hover:border-strong hover:text-ink'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-8 border border-hairline bg-surface p-8 text-center">
            <p className="text-sm text-secondary">
              No projects are currently listed under {selectedCategory}.
            </p>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
