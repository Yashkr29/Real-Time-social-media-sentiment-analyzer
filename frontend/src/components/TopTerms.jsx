const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "that",
  "this",
  "with",
  "from",
  "you",
  "are",
  "was",
  "were",
  "has",
  "have",
  "not",
  "but",
  "our",
  "your",
  "its",
  "into",
  "about",
]);

function getTopTerms(posts) {
  const counts = new Map();

  posts.forEach((post) => {
    const words = (post.post_text || "")
      .toLowerCase()
      .replace(/https?:\/\/\S+/g, "")
      .match(/\b[a-z0-9#@]{3,}\b/g);

    words?.forEach((word) => {
      if (!STOP_WORDS.has(word)) {
        counts.set(word, (counts.get(word) || 0) + 1);
      }
    });
  });

  return Array.from(counts.entries())
    .map(([term, count]) => ({ term, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
}

function TopTerms({ posts }) {
  const terms = getTopTerms(posts);
  const maxCount = Math.max(...terms.map((term) => term.count), 1);

  return (
    <section className="rounded-2xl border border-white bg-white p-5 shadow-[0_16px_35px_rgba(74,104,145,0.12)]">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563eb]">
          Language
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-800">Top Terms</h2>
      </div>

      {terms.length ? (
        <div className="space-y-4">
          {terms.map((term) => (
            <div key={term.term}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-bold text-slate-700">{term.term}</span>
                <span className="text-slate-400">{term.count}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#2563eb]"
                  style={{ width: `${(term.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          Top terms will appear when posts are available.
        </div>
      )}
    </section>
  );
}

export default TopTerms;
