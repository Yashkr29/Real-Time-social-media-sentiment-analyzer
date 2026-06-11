import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS = {
  Positive: "#22c55e",
  Negative: "#ef4444",
  Neutral: "#f59e0b",
};

function SentimentPieChart({ posts }) {
  const data = ["Positive", "Negative", "Neutral"].map((sentiment) => ({
    name: sentiment,
    value: posts.filter((post) => post.sentiment === sentiment).length,
  }));

  const hasData = data.some((item) => item.value > 0);

  return (
    <section className="rounded-2xl border border-white bg-white p-5 shadow-[0_16px_35px_rgba(74,104,145,0.12)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563eb]">
            Distribution
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-800">
            Sentiment Distribution
          </h2>
        </div>
      </div>

      <div className="h-72">
        {hasData ? (
          <ResponsiveContainer height="100%" width="100%">
            <PieChart>
              <Pie
                cx="50%"
                cy="50%"
                data={data}
                dataKey="value"
                innerRadius={60}
                outerRadius={92}
                paddingAngle={4}
              >
                {data.map((entry) => (
                  <Cell fill={COLORS[entry.name]} key={entry.name} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="grid h-full place-items-center rounded-2xl bg-slate-50 text-sm text-slate-500">
            Sentiment distribution will appear after posts are analyzed.
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {data.map((item) => (
          <span
            className="flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500"
            key={item.name}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: COLORS[item.name] }}
            />
            {item.name}: {item.value}
          </span>
        ))}
      </div>
    </section>
  );
}

export default SentimentPieChart;
