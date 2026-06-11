import { useState } from "react";

function KeywordManager({ keywords, loading, onAddKeyword, onDeleteKeyword }) {
  const [keyword, setKeyword] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedKeyword = keyword.trim();
    if (!trimmedKeyword) {
      setMessage("Enter a keyword to track.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      await onAddKeyword(trimmedKeyword);
      setKeyword("");
      setMessage("Keyword is now being tracked.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-2xl border border-white bg-white p-5 shadow-[0_16px_35px_rgba(74,104,145,0.12)]">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563eb]">
          Keywords
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-800">Tracked Topics</h2>
      </div>

      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
        <input
          className="min-h-12 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:bg-white focus:ring-4 focus:ring-blue-100"
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Add brand, hashtag, or topic"
          value={keyword}
        />
        <button
          className="min-h-12 rounded-2xl bg-[#2563eb] px-5 text-sm font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={submitting}
          type="submit"
        >
          {submitting ? "Adding..." : "Add"}
        </button>
      </form>

      {message && <p className="mt-3 text-sm text-slate-500">{message}</p>}

      <div className="mt-5 max-h-64 space-y-3 overflow-y-auto pr-1 soft-scrollbar">
        {loading && !keywords.length ? (
          <p className="rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-500">
            Loading keywords...
          </p>
        ) : keywords.length ? (
          keywords.map((item) => (
            <div
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
              key={item.id}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-800">
                  {item.keyword}
                </p>
                <p className="text-xs text-slate-400">
                  {item.is_active ? "Active monitor" : "Paused"}
                </p>
              </div>
              <button
                className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-red-500 shadow-sm hover:bg-red-50"
                onClick={() => onDeleteKeyword(item.id)}
                type="button"
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p className="rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-500">
            No keywords yet. Add one to begin monitoring.
          </p>
        )}
      </div>
    </section>
  );
}

export default KeywordManager;
