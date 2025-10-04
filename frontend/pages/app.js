import { useState, useEffect } from "react";
import axios from "axios";
import Head from "next/head";
import Link from "next/link";
import { useTheme } from "next-themes";

export default function IdeaBoard() {
  const [ideas, setIdeas] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [refreshInterval, setRefreshInterval] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const { theme, setTheme } = useTheme();

  // Initialize dark mode based on theme
  useEffect(() => {
    setDarkMode(theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    setDarkMode(newTheme === 'dark');
  };

  const fetchIdeas = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("http://localhost:5000/api/ideas");
      if (res.data.success) {
        setIdeas(res.data.data);
      } else {
        setError("Failed to fetch ideas: " + (res.data.error || "Unknown error"));
      }
    } catch (err) {
      setError("Failed to fetch ideas: " + (err.response?.data?.error || err.message));
    }
    setLoading(false);
  };

  const submitIdea = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/ideas", { text });
      if (res.data.success) {
        setText("");
        setCharCount(0);
        fetchIdeas();
      } else {
        setError("Failed to submit idea: " + (res.data.error || "Unknown error"));
        setLoading(false);
      }
    } catch (err) {
      setError("Failed to submit idea: " + (err.response?.data?.error || err.message));
      setLoading(false);
    }
  };

  const upvoteIdea = async (id) => {
    try {
      // Optimistic UI update
      setIdeas(ideas.map(idea => 
        idea._id === id ? { ...idea, upvotes: idea.upvotes + 1 } : idea
      ));
      
      const res = await axios.post(`http://localhost:5000/api/ideas/${id}/upvote`);
      if (!res.data.success) {
        // If the server reports failure, revert and show error
        setError("Failed to upvote: " + (res.data.error || "Unknown error"));
        fetchIdeas(); // Revert optimistic update
      } else {
        // Fetch the latest data after a short delay
        setTimeout(fetchIdeas, 500);
      }
    } catch (err) {
      setError("Failed to upvote: " + (err.response?.data?.error || err.message));
      // Revert optimistic update on error
      fetchIdeas();
    }
  };

  const handleTextChange = (e) => {
    const newText = e.target.value;
    if (newText.length <= 280) {
      setText(newText);
      setCharCount(newText.length);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitIdea();
    }
  };

  useEffect(() => {
    fetchIdeas();
    
    // Set up polling for real-time updates
    const interval = setInterval(fetchIdeas, 10000); // Poll every 10 seconds
    setRefreshInterval(interval);
    
    return () => {
      if (refreshInterval) clearInterval(refreshInterval);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Idea Board App - Share Your Ideas</title>
        <meta name="description" content="Share your ideas and upvote the best ones" />
      </Head>
      
      <div className="min-h-screen bg-white dark:bg-gray-900">
        {/* Navigation */}
        <nav className="bg-white dark:bg-gray-800 shadow-sm py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <div className="flex items-center">
              <Link href="/">
                <span className="text-2xl font-bold cursor-pointer text-blue-600 dark:text-blue-400">💡 IdeaBoard</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleDarkMode} 
                className="p-2 rounded-full transition-colors bg-gray-100 dark:bg-gray-700"
                aria-label="Toggle dark mode"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <Link href="/">
                <button className="px-4 py-2 rounded-lg transition-colors hover:opacity-80 text-blue-600 dark:text-blue-400 bg-white dark:bg-gray-700">
                  Back to Home
                </button>
              </Link>
            </div>
          </div>
        </nav>
        
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800 dark:text-white">Share Your Brilliant Idea</h1>
            
            <div className="mb-6">
              <textarea
                value={text}
                onChange={handleTextChange}
                onKeyPress={handleKeyPress}
                placeholder="What's your innovative idea? (280 chars max)"
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                rows="3"
                maxLength={280}
              />
              <div className="flex justify-between items-center mt-2">
                <span className={`text-sm ${charCount > 250 ? 'text-orange-500 dark:text-orange-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {charCount}/280 characters
                </span>
                <button
                  onClick={submitIdea}
                  className={`px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors ${(loading || !text.trim()) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={loading || !text.trim()}
                >
                  {loading ? "Submitting..." : "Share Idea"}
                </button>
              </div>
            </div>
            
            {error && (
              <div className="bg-red-500 text-white p-3 rounded-lg mb-6">
                {error}
              </div>
            )}
          </div>
          
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Community Ideas</h2>
          
          {loading && ideas.length === 0 ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-2"></div>
              <p className="text-gray-500 dark:text-gray-400">Loading ideas...</p>
            </div>
          ) : ideas.length === 0 ? (
            <div className="bg-yellow-100 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-100 p-4 rounded-lg">
              No ideas yet. Be the first to share one!
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {ideas.map((idea) => (
                <div 
                  key={idea._id} 
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="text-gray-800 dark:text-gray-200 mb-4">{idea.text}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(idea.createdAt).toLocaleDateString()} at {new Date(idea.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <button 
                      onClick={() => upvoteIdea(idea._id)}
                      className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:opacity-80"
                    >
                      <span>👍</span>
                      <span>{idea.upvotes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
