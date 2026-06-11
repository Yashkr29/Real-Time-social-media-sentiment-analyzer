import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function buildTrendData(posts) {
  const buckets = new Map();

  posts.forEach((post) => {
    const date = new Date(post.created_at || post.collected_at || Date.now());
    const hour = `${String(date.getHours()).padStart(2, "0")}:00`;

    if (!buckets.has(hour)) {
      buckets.set(hour, { hour, Positive: 0, Negative: 0, Neutral: 0 });
    }

    const bucket = buckets.get(hour);
    const sentiment = post.sentiment || "Neutral";
    bucket[sentiment] = (bucket[sentiment] || 0) + 1;
  });

  return Array.from(buckets.values()).sort((a, b) =>
    a.hour.localeCompare(b.hour),
  );
}

function SentimentTrendChart({ posts }) {
  const data = buildTrendData(posts);

  return (
    <section className="rounded-2xl border border-white bg-white p-5 shadow-[0_16px_35px_rgba(74,104,145,0.12)]">
      <div className="mb-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563eb]">
          Timeline
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-800">
          Hourly Sentiment Trend
        </h2>
      </div>

      <div className="h-72">
        {data.length ? (
          <ResponsiveContainer height="100%" width="100%">
            <LineChart data={data} margin={{ bottom: 8, left: -20, right: 16, top: 10 }}>
              <CartesianGrid stroke="#e5edf7" strokeDasharray="4 4" />
              <XAxis dataKey="hour" stroke="#94a3b8" tickLine={false} />
              <YAxis allowDecimals={false} stroke="#94a3b8" tickLine={false} />
              <Tooltip />
              <Line
                dataKey="Positive"
                dot={{ r: 3 }}
                stroke="#22c55e"
                strokeWidth={3}
                type="monotone"
              />
              <Line
                dataKey="Negative"
                dot={{ r: 3 }}
                stroke="#ef4444"
                strokeWidth={3}
                type="monotone"
              />
              <Line
                dataKey="Neutral"
                dot={{ r: 3 }}
                stroke="#f59e0b"
                strokeWidth={3}
                type="monotone"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="grid h-full place-items-center rounded-2xl bg-slate-50 text-sm text-slate-500">
            Hourly sentiment trends will appear here.
          </div>
        )}
      </div>
    </section>
  );
}

export default SentimentTrendChart;
