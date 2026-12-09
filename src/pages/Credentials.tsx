import { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { CertificateCard } from '../components/CertificateCard';
import { CertificateModal } from '../components/CertificateModal';
import { PageTransition } from '../components/PageTransition';
import { credentials } from '../data/credentials';
import { pages } from '../data/pages';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { CredentialCategory, CredentialItem } from '../types';

export default function Credentials() {
  useDocumentMeta({
    title: pages.credentials.meta.title,
    description: pages.credentials.meta.description,
    path: '/credentials',
  });

  const categories = pages.credentials.categories;

  const [selectedCategory, setSelectedCategory] = useState<'All' | CredentialCategory>('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [previewTemplates, setPreviewTemplates] = useState(false);
  const [activeCredential, setActiveCredential] = useState<CredentialItem | null>(null);

  const verifiedCredentials = useMemo(() => getVisibleItems(credentials), []);
  const showingTemplates = verifiedCredentials.length === 0 && previewTemplates;
  const activePool = showingTemplates ? credentials : verifiedCredentials;

  const filteredAndSorted = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? activePool
        : activePool.filter((c) => c.category === selectedCategory);

    return [...filtered].sort((a, b) =>
      sortOrder === 'newest'
        ? b.sortDate.localeCompare(a.sortDate)
        : a.sortDate.localeCompare(b.sortDate)
    );
  }, [activePool, selectedCategory, sortOrder]);

  const getCount = (cat: 'All' | CredentialCategory) =>
    cat === 'All'
      ? activePool.length
      : activePool.filter((c) => c.category === cat).length;

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <header className="max-w-3xl border-b border-hairline pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            {pages.credentials.header.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {pages.credentials.header.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary">
            {pages.credentials.header.description}
          </p>
        </header>

        {verifiedCredentials.length === 0 && (
          <div className="mt-8 flex flex-col justify-between gap-4 border border-hairline bg-surface p-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="text-sm leading-relaxed text-secondary">
                {pages.credentials.emptyNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewTemplates((prev) => !prev)}
              className="shrink-0 border border-hairline bg-subtle px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-strong"
            >
              {previewTemplates
                ? pages.credentials.previewHideLabel
                : pages.credentials.previewShowLabel}
            </button>
          </div>
        )}

        {(verifiedCredentials.length > 0 || showingTemplates) && (
          <>
            {/* Controls: Category Filters + Sort */}
            <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div
                role="tablist"
                aria-label="Credential categories"
                className="flex flex-wrap gap-2"
              >
                {categories.map((category) => {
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

              <button
                type="button"
                onClick={() =>
                  setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
                }
                className="inline-flex shrink-0 items-center gap-1.5 self-start border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-secondary transition-colors hover:border-strong hover:text-ink"
              >
                <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {sortOrder === 'newest'
                    ? pages.credentials.sortNewestLabel
                    : pages.credentials.sortOldestLabel}
                </span>
              </button>
            </div>

            {/* Grid */}
            {filteredAndSorted.length > 0 ? (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredAndSorted.map((cred) => (
                  <CertificateCard
                    key={cred.id}
                    credential={cred}
                    onSelect={setActiveCredential}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 border border-hairline bg-surface p-8 text-center">
                <p className="text-sm text-secondary">
                  {pages.credentials.emptyCategoryPrefix} {selectedCategory}.
                </p>
              </div>
            )}
          </>
        )}

        <CertificateModal
          credential={activeCredential}
          onClose={() => setActiveCredential(null)}
        />
      </div>
    </PageTransition>
  );
}
