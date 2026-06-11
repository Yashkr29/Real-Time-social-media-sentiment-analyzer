const badgeClasses = {
  Positive: "bg-green-50 text-green-600",
  Negative: "bg-red-50 text-red-500",
  Neutral: "bg-amber-50 text-amber-600",
};

function RecentPostsTable({ posts }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-[0_16px_35px_rgba(74,104,145,0.12)]">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563eb]">
            Feed
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-800">Recent Posts</h2>
        </div>
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-bold text-slate-400">
          Latest 20
        </span>
      </div>

      <div className="overflow-x-auto soft-scrollbar">
        <table className="w-full min-w-[720px] border-separate border-spacing-y-2 text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.12em] text-slate-400">
              <th className="px-4 py-2 font-bold">Post</th>
              <th className="px-4 py-2 font-bold">Platform</th>
              <th className="px-4 py-2 font-bold">Sentiment</th>
              <th className="px-4 py-2 font-bold">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {posts.length ? (
              posts.map((post) => (
                <tr className="bg-slate-50 text-sm" key={post.id}>
                  <td className="rounded-l-2xl px-4 py-4">
                    <p className="line-clamp-2 font-semibold text-slate-700">
                      {post.post_text}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {post.author_name || "Unknown author"}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-slate-500">{post.platform}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        badgeClasses[post.sentiment] || badgeClasses.Neutral
                      }`}
                    >
                      {post.sentiment || "Neutral"}
                    </span>
                  </td>
                  <td className="rounded-r-2xl px-4 py-4 font-bold text-slate-700">
                    {typeof post.confidence === "number"
                      ? `${Math.round(post.confidence * 100)}%`
                      : "N/A"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  className="rounded-2xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500"
                  colSpan={4}
                >
                  No posts yet. Create a mock post to see sentiment results.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentPostsTable;
