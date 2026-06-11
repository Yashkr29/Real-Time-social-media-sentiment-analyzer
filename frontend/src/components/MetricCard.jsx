const toneClasses = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  red: "bg-red-50 text-red-500",
  amber: "bg-amber-50 text-amber-600",
  slate: "bg-slate-100 text-slate-600",
};

function MetricCard({ icon, label, tone = "blue", value }) {
  return (
    <article className="rounded-2xl border border-white bg-white p-5 shadow-[0_16px_35px_rgba(74,104,145,0.12)]">
      <div className="flex items-start justify-between gap-4">
        <div
          className={`grid h-11 w-11 place-items-center rounded-2xl text-sm font-black ${toneClasses[tone]}`}
        >
          {icon}
        </div>
        <span className="text-slate-300">...</span>
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-black tracking-tight text-slate-800">
        {value}
      </p>
    </article>
  );
}

export default MetricCard;
