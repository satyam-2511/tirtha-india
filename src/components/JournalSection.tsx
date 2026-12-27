import { useState } from 'react'
import { X } from 'lucide-react'
import { JOURNAL_ARTICLES, JOURNAL_CATEGORIES, type JournalArticle } from '../data/content'

export function JournalSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null)

  const filtered =
    activeCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === activeCategory)

  const displayArticles = filtered.length > 0 ? filtered : JOURNAL_ARTICLES

  return (
    <section
      id="journal"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-16 bg-[#E9E1D4]/55"
    >
      <div className="max-w-[1340px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-20 border-b border-[#252820]/14 pb-10">
          <div>
            <p className="eyebrow text-[#77766C] mb-5 reveal-up">Journal</p>
            <h2
              className="font-serif-ed font-light text-[#252820] leading-[1.05] tracking-[-0.02em] m-0 reveal-up"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.4rem)' }}
            >
              Stories From <em className="italic">the Land</em>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-x-6 gap-y-2 max-w-[540px] reveal-up"
            role="tablist"
            aria-label="Filter journal categories"
          >
            {JOURNAL_CATEGORIES.map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-sans-ed text-[11px] tracking-[0.2em] uppercase pb-1 transition-colors cursor-pointer bg-transparent border-0 border-b ${
                    active
                      ? 'text-[#263D32] border-[#263D32]'
                      : 'text-[#77766C] border-transparent hover:text-[#252820]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Magazine-style asymmetric 4-article layout */}
        {activeCategory !== 'All' && filtered.length === 0 && (
          <p className="font-serif-ed italic text-[19px] text-[#77766C] mb-10">
            New dispatches for {activeCategory} are being composed. Showing our current featured
            stories below.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {displayArticles.map((article, i) => {
            const isWide =
              displayArticles.length >= 4
                ? i === 0 || i === 3
                : i === 0 && displayArticles.length >= 3
            return (
              <article
                key={article.slug}
                onClick={() => setSelectedArticle(article)}
                className={`group cursor-pointer flex flex-col ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
                data-cursor="Read"
              >
                <div
                  className={`w-full overflow-hidden rounded-[12px] bg-[#D2BFA4]/30 mb-5 ${
                    isWide ? 'aspect-[16/10]' : 'aspect-[3/2]'
                  }`}
                >
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <span className="font-sans-ed text-[10px] tracking-[0.26em] uppercase text-[#A65E43]">
                    {article.category}
                  </span>
                  <span className="font-sans-ed text-[11px] text-[#77766C]">
                    {article.date} — {article.readTime}
                  </span>
                </div>
                <h3
                  className="font-serif-ed font-normal text-[#252820] leading-[1.18] tracking-[-0.01em] mb-3 group-hover:text-[#263D32] transition-colors"
                  style={{ fontSize: isWide ? 'clamp(1.75rem, 2.8vw, 2.45rem)' : 'clamp(1.45rem, 2.1vw, 1.85rem)' }}
                >
                  {article.title}
                </h3>
                <p className="font-sans-ed font-light text-[14px] md:text-[15px] leading-[1.68] text-[#252820]/78 mb-4 max-w-[540px]">
                  {article.excerpt}
                </p>
                <span className="mt-auto self-start ed-link font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#252820]">
                  Read story
                </span>
              </article>
            )
          })}
        </div>
      </div>

      {/* Editorial Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8 bg-[#21221D]/72 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative w-full max-w-[820px] max-h-[90vh] overflow-y-auto bg-[#F5F1E9] text-[#252820] shadow-[0_32px_80px_rgba(0,0,0,0.4)] rounded-[14px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#F5F1E9]/92 backdrop-blur border border-[#252820]/15 flex items-center justify-center text-[#252820] hover:bg-[#263D32] hover:text-[#F5F1E9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <img
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="px-7 md:px-14 py-10 md:py-12">
              <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.22em] uppercase text-[#A65E43] mb-4">
                <span>{selectedArticle.category}</span>
                <span className="text-[#77766C]">
                  {selectedArticle.date} — {selectedArticle.readTime}
                </span>
              </div>

              <h3
                id="article-modal-title"
                className="font-serif-ed font-light text-[clamp(2rem,4vw,3rem)] leading-[1.1] text-[#252820] mb-3"
              >
                {selectedArticle.title}
              </h3>

              <p className="font-sans-ed text-[13px] text-[#77766C] mb-8 pb-6 border-b border-[#252820]/12">
                Words by {selectedArticle.author}
              </p>

              <div className="space-y-6 font-serif-ed text-[20px] md:text-[22px] leading-[1.65] font-light text-[#252820]/90">
                {selectedArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
