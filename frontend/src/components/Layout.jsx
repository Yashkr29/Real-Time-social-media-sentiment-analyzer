const navItems = [
  { label: "Dashboard", icon: "D", active: true },
  { label: "Keywords", icon: "K" },
  { label: "Posts", icon: "P" },
  { label: "Analytics", icon: "A" },
  { label: "Settings", icon: "S" },
];

function formatToday() {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

function InsightCard({ tone, title, detail, status }) {
  const tones = {
    red: "bg-red-50 text-red-500",
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${tones[tone]}`}
        >
          !
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
          <p className="mt-2 text-[11px] font-medium text-slate-400">{status}</p>
        </div>
      </div>
    </article>
  );
}

const sentimentBadgeClasses = {
  Positive: "bg-green-50 text-green-600",
  Negative: "bg-red-50 text-red-500",
  Neutral: "bg-amber-50 text-amber-600",
};

const websocketStatusCopy = {
  connected: {
    dot: "bg-green-500",
    label: "Live Connected",
  },
  connecting: {
    dot: "bg-amber-400",
    label: "Connecting",
  },
  disconnected: {
    dot: "bg-red-500",
    label: "Offline",
  },
  error: {
    dot: "bg-red-500",
    label: "Offline",
  },
};

function formatLiveEventTime(value) {
  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function WebSocketStatus({ status }) {
  const statusInfo = websocketStatusCopy[status] || websocketStatusCopy.disconnected;

  return (
    <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${statusInfo.dot}`} />
      {statusInfo.label}
    </span>
  );
}

function LiveActivity({ events, websocketStatus }) {
  const isConnected = websocketStatus === "connected";

  return (
    <section className="mt-5 rounded-2xl border border-white bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Stream
          </p>
          <h2 className="mt-1 text-lg font-bold text-slate-800">Live Activity</h2>
        </div>
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-bold text-slate-400">
          Latest 5
        </span>
      </div>

      {events.length ? (
        <div className="space-y-3">
          {events.map((event) => (
            <article className="rounded-2xl bg-slate-50 p-3" key={event.id}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    sentimentBadgeClasses[event.sentiment] || sentimentBadgeClasses.Neutral
                  }`}
                >
                  New {event.sentiment} post analyzed
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {formatLiveEventTime(event.createdAt)}
                </span>
              </div>
              <p className="line-clamp-2 text-xs leading-5 text-slate-500">
                {event.postText}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-slate-50 px-4 py-5 text-sm leading-6 text-slate-500">
          {isConnected
            ? "Waiting for live sentiment updates..."
            : "Live updates offline. Use refresh to update dashboard."}
        </p>
      )}
    </section>
  );
}

function buildInsights(posts) {
  const negativePost = posts.find((post) => post.sentiment === "Negative");
  const confidentPost = posts.find((post) => (post.confidence || 0) >= 0.85);
  const newestPost = posts[0];

  return [
    {
      tone: "red",
      title: "Negative spike detected",
      detail: negativePost
        ? `"${negativePost.post_text.slice(0, 58)}${negativePost.post_text.length > 58 ? "..." : ""}"`
        : "No negative spike in the latest monitored posts.",
      status: negativePost ? "Needs review" : "All clear",
    },
    {
      tone: "blue",
      title: "New trending hashtag found",
      detail: newestPost
        ? `Fresh activity from ${newestPost.platform || "mock"} is ready for review.`
        : "Add mock posts to start discovering active topics.",
      status: "Live monitor",
    },
    {
      tone: "green",
      title: "High confidence sentiment update",
      detail: confidentPost
        ? `${confidentPost.sentiment} sentiment at ${Math.round(confidentPost.confidence * 100)}% confidence.`
        : "High confidence signals will appear after model analysis.",
      status: confidentPost ? "Model verified" : "Waiting for data",
    },
  ];
}

function Layout({
  backendOnline,
  children,
  latestPosts,
  liveEvents,
  loading,
  notice,
  onRefresh,
  websocketStatus,
}) {
  const insights = buildInsights(latestPosts);

  return (
    <div className="min-h-screen bg-[#dbe7f6] bg-[radial-gradient(circle_at_top_left,#f6fbff_0,#dbe7f6_38%,#c9d9ef_100%)] px-4 py-5 text-slate-800 sm:px-6 lg:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1480px] flex-col overflow-hidden rounded-3xl border border-white/70 bg-[#f6f9ff]/90 shadow-[0_30px_80px_rgba(38,72,125,0.20)] backdrop-blur lg:flex-row">
        <aside className="flex items-center gap-3 border-b border-slate-100 bg-white/80 px-4 py-3 lg:w-[76px] lg:flex-col lg:border-b-0 lg:border-r lg:py-5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#2563eb] text-xs font-black tracking-tight text-white shadow-lg shadow-blue-200">
            RSA
          </div>
          <nav className="flex flex-1 items-center gap-2 overflow-x-auto lg:flex-col lg:pt-5">
            {navItems.map((item) => (
              <button
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-sm font-bold transition ${
                  item.active
                    ? "bg-[#eaf2ff] text-[#2563eb] shadow-sm"
                    : "text-slate-400 hover:bg-slate-50 hover:text-slate-700"
                }`}
                key={item.label}
                title={item.label}
                type="button"
              >
                {item.icon}
              </button>
            ))}
          </nav>
          <button
            className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-sm font-bold text-slate-400 hover:bg-slate-50 hover:text-slate-700"
            title="Settings"
            type="button"
          >
            ?
          </button>
        </aside>

        <div className="grid flex-1 gap-0 xl:grid-cols-[minmax(0,1fr)_330px]">
          <main className="min-w-0 p-4 sm:p-6 lg:p-8">
            <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <label className="relative w-full max-w-lg">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    Search
                  </span>
                  <input
                    className="h-12 w-full rounded-2xl border border-slate-100 bg-white px-4 pl-20 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:ring-4 focus:ring-blue-100"
                    placeholder="Search keyword, brand, or topic..."
                    type="search"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-500 shadow-sm">
                  {formatToday()}
                </span>
                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold shadow-sm ${
                    backendOnline
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {backendOnline ? "Backend Online" : "Backend Offline"}
                </span>
                <WebSocketStatus status={websocketStatus} />
                <button
                  className="rounded-full bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={loading}
                  onClick={onRefresh}
                  type="button"
                >
                  {loading ? "Refreshing..." : "Refresh"}
                </button>
              </div>
            </header>

            {notice && (
              <div className="mb-5 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                {notice}
              </div>
            )}

            <section className="mb-5 overflow-hidden rounded-[28px] border border-white bg-white p-6 shadow-[0_18px_45px_rgba(74,104,145,0.14)]">
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563eb]">
                    Real-Time Sentiment Analyzer
                  </p>
                  <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
                    Hi, Yash!
                  </h1>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                    Monitor brand sentiment, detect negative spikes, and track
                    social media trends in real time.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {["Track Keyword", "Create Mock Post", "View Trends", "Check Alerts"].map(
                      (chip) => (
                        <span
                          className="rounded-full bg-[#eaf2ff] px-4 py-2 text-xs font-semibold text-[#2563eb]"
                          key={chip}
                        >
                          {chip}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center rounded-full bg-[linear-gradient(135deg,#eaf2ff,#f7fbff_45%,#dff8ee)]">
                  <div className="grid h-36 w-36 place-items-center rounded-[32px] bg-white/85 text-center shadow-xl shadow-blue-100">
                    <div>
                      <p className="text-3xl font-black text-[#2563eb]">AI</p>
                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                        Sentiment Engine
                      </p>
                    </div>
                  </div>
                  <span className="absolute left-2 top-12 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-600 shadow-sm">
                    Positive
                  </span>
                  <span className="absolute bottom-14 right-0 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-500 shadow-sm">
                    Negative
                  </span>
                  <span className="absolute bottom-5 left-10 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-600 shadow-sm">
                    Neutral
                  </span>
                </div>
              </div>
            </section>

            <div className="space-y-5">{children}</div>
          </main>

          <aside className="border-t border-slate-100 bg-white/45 p-4 sm:p-6 xl:border-l xl:border-t-0 xl:p-6">
            <div className="sticky top-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Insights
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-slate-800">
                    Sentiment Alerts
                  </h2>
                </div>
                <span className="rounded-full bg-[#eaf2ff] px-3 py-1 text-xs font-bold text-[#2563eb]">
                  Live
                </span>
              </div>
              <div className="space-y-3">
                {insights.map((insight) => (
                  <InsightCard key={insight.title} {...insight} />
                ))}
              </div>
              <LiveActivity
                events={liveEvents}
                websocketStatus={websocketStatus}
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Layout;
