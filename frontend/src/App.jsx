import { useCallback, useEffect, useMemo, useState } from "react";

import KeywordManager from "./components/KeywordManager.jsx";
import Layout from "./components/Layout.jsx";
import MetricCard from "./components/MetricCard.jsx";
import PostCreator from "./components/PostCreator.jsx";
import RecentPostsTable from "./components/RecentPostsTable.jsx";
import SentimentPieChart from "./components/SentimentPieChart.jsx";
import SentimentTrendChart from "./components/SentimentTrendChart.jsx";
import TopTerms from "./components/TopTerms.jsx";
import useLiveSentiment from "./hooks/useLiveSentiment.js";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function fetchWithTimeout(url, options = {}, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeout);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function getSentimentCounts(posts) {
  return posts.reduce(
    (counts, post) => {
      const sentiment = post.sentiment || "Neutral";
      return {
        ...counts,
        [sentiment]: (counts[sentiment] || 0) + 1,
      };
    },
    { Positive: 0, Negative: 0, Neutral: 0 },
  );
}

function getAverageConfidence(posts) {
  const values = posts
    .map((post) => post.confidence)
    .filter((value) => typeof value === "number");

  if (!values.length) {
    return 0;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

function addPostWithoutDuplicate(posts, newPost) {
  const existingIndex = posts.findIndex((post) => post.id === newPost.id);

  if (existingIndex === 0) {
    return posts;
  }

  if (existingIndex > 0) {
    return [
      newPost,
      ...posts.slice(0, existingIndex),
      ...posts.slice(existingIndex + 1),
    ].slice(0, 200);
  }

  return [newPost, ...posts].slice(0, 200);
}

function createLiveEvent(post) {
  return {
    id: `${post.id}-${Date.now()}`,
    postText: post.post_text,
    sentiment: post.sentiment || "Neutral",
    createdAt: new Date().toISOString(),
  };
}

function App() {
  const [backendOnline, setBackendOnline] = useState(false);
  const [keywords, setKeywords] = useState([]);
  const [posts, setPosts] = useState([]);
  const [liveEvents, setLiveEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  const checkHealth = useCallback(async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/health`, {}, 1200);
      setBackendOnline(response.ok);
      return response.ok;
    } catch {
      setBackendOnline(false);
      return false;
    }
  }, []);

  const fetchKeywords = useCallback(async () => {
    const response = await fetchWithTimeout(`${API_BASE_URL}/keywords/`, {}, 4000);
    if (!response.ok) {
      throw new Error("Unable to load keywords");
    }
    setKeywords(await response.json());
  }, []);

  const fetchPosts = useCallback(async () => {
    const response = await fetchWithTimeout(`${API_BASE_URL}/posts/?limit=200`, {}, 4000);
    if (!response.ok) {
      throw new Error("Unable to load posts");
    }
    setPosts(await response.json());
  }, []);

  const refreshData = useCallback(async () => {
    setLoading(true);
    setNotice("");
    const isOnline = await checkHealth();

    if (!isOnline) {
      setNotice("Backend is offline. Start FastAPI to load live sentiment data.");
      setLoading(false);
      return;
    }

    try {
      await Promise.all([fetchKeywords(), fetchPosts()]);
    } catch (error) {
      setNotice(error.message);
    } finally {
      setLoading(false);
    }
  }, [checkHealth, fetchKeywords, fetchPosts]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const addKeyword = async (keyword) => {
    const response = await fetchWithTimeout(`${API_BASE_URL}/keywords/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keyword, is_active: true }),
    });

    if (!response.ok) {
      throw new Error("Could not add keyword");
    }

    await fetchKeywords();
  };

  const deleteKeyword = async (keywordId) => {
    const response = await fetchWithTimeout(`${API_BASE_URL}/keywords/${keywordId}`, {
      method: "DELETE",
    });

    if (!response.ok && response.status !== 204) {
      throw new Error("Could not delete keyword");
    }

    await Promise.all([fetchKeywords(), fetchPosts()]);
  };

  const createPost = async (postPayload) => {
    const response = await fetchWithTimeout(`${API_BASE_URL}/posts/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postPayload),
    }, 180000);

    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(error?.detail || "Could not create post");
    }

    await fetchPosts();
  };

  const handleLivePost = useCallback((post) => {
    setPosts((currentPosts) => addPostWithoutDuplicate(currentPosts, post));
    setLiveEvents((currentEvents) => [
      createLiveEvent(post),
      ...currentEvents,
    ].slice(0, 5));
  }, []);

  const websocketStatus = useLiveSentiment({
    onPostAnalyzed: handleLivePost,
  });

  const sentimentCounts = useMemo(() => getSentimentCounts(posts), [posts]);
  const averageConfidence = useMemo(() => getAverageConfidence(posts), [posts]);
  const latestPosts = useMemo(() => posts.slice(0, 20), [posts]);

  const metrics = [
    {
      label: "Total Posts",
      value: posts.length,
      icon: "P",
      tone: "blue",
    },
    {
      label: "Positive Posts",
      value: sentimentCounts.Positive,
      icon: "+",
      tone: "green",
    },
    {
      label: "Negative Posts",
      value: sentimentCounts.Negative,
      icon: "-",
      tone: "red",
    },
    {
      label: "Neutral Posts",
      value: sentimentCounts.Neutral,
      icon: "=",
      tone: "amber",
    },
    {
      label: "Avg Confidence",
      value: `${Math.round(averageConfidence * 100)}%`,
      icon: "%",
      tone: "slate",
    },
  ];

  return (
    <Layout
      backendOnline={backendOnline}
      latestPosts={latestPosts}
      liveEvents={liveEvents}
      loading={loading}
      notice={notice}
      onRefresh={refreshData}
      posts={posts}
      websocketStatus={websocketStatus}
    >
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <SentimentPieChart posts={posts} />
        <SentimentTrendChart posts={posts} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <KeywordManager
          keywords={keywords}
          loading={loading}
          onAddKeyword={addKeyword}
          onDeleteKeyword={deleteKeyword}
        />
        <PostCreator keywords={keywords} onCreatePost={createPost} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.5fr_0.9fr]">
        <RecentPostsTable posts={latestPosts} />
        <TopTerms posts={posts} />
      </section>
    </Layout>
  );
}

export default App;
