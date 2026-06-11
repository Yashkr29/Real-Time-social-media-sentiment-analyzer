import { useMemo, useState } from "react";

function PostCreator({ keywords, onCreatePost }) {
  const firstKeywordId = useMemo(() => keywords[0]?.id || "", [keywords]);
  const [keywordId, setKeywordId] = useState("");
  const [postText, setPostText] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [platform, setPlatform] = useState("mock");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selectedKeywordId = keywordId || firstKeywordId;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedKeywordId) {
      setMessage("Add a keyword before creating posts.");
      return;
    }

    if (!postText.trim()) {
      setMessage("Post text is required.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      await onCreatePost({
        keyword_id: Number(selectedKeywordId),
        platform,
        post_text: postText.trim(),
        author_name: authorName.trim() || null,
      });
      setPostText("");
      setAuthorName("");
      setMessage("Post created and analyzed.");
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
          Mock Posts
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-800">
          Create Social Signal
        </h2>
      </div>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            className="min-h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-200 focus:bg-white focus:ring-4 focus:ring-blue-100"
            onChange={(event) => setKeywordId(event.target.value)}
            value={selectedKeywordId}
          >
            {keywords.length ? (
              keywords.map((keyword) => (
                <option key={keyword.id} value={keyword.id}>
                  {keyword.keyword}
                </option>
              ))
            ) : (
              <option value="">No keyword available</option>
            )}
          </select>
          <input
            className="min-h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:bg-white focus:ring-4 focus:ring-blue-100"
            onChange={(event) => setPlatform(event.target.value)}
            placeholder="Platform"
            value={platform}
          />
        </div>

        <input
          className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:bg-white focus:ring-4 focus:ring-blue-100"
          onChange={(event) => setAuthorName(event.target.value)}
          placeholder="Author name"
          value={authorName}
        />

        <textarea
          className="min-h-32 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:bg-white focus:ring-4 focus:ring-blue-100"
          onChange={(event) => setPostText(event.target.value)}
          placeholder="Write a mock social media post for analysis..."
          value={postText}
        />

        <button
          className="min-h-12 w-full rounded-2xl bg-[#2563eb] px-5 text-sm font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={submitting}
          type="submit"
        >
          {submitting ? "Analyzing..." : "Create and Analyze"}
        </button>
      </form>

      {message && <p className="mt-3 text-sm text-slate-500">{message}</p>}
    </section>
  );
}

export default PostCreator;
