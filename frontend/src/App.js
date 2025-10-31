import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [statusChecks, setStatusChecks] = useState([]);
  const [clientName, setClientName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchStatusChecks = async () => {
    try {
      const response = await axios.get(`${API}/status`);
      setStatusChecks(response.data);
    } catch (e) {
      console.error("Error fetching status checks:", e);
    }
  };

  const createStatusCheck = async (e) => {
    e.preventDefault();
    if (!clientName.trim()) return;
    
    setLoading(true);
    try {
      await axios.post(`${API}/status`, { client_name: clientName });
      setClientName("");
      setMessage("Status check created successfully!");
      setTimeout(() => setMessage(""), 3000);
      fetchStatusChecks();
    } catch (e) {
      console.error("Error creating status check:", e);
      setMessage("Error creating status check");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatusChecks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <img 
              src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
              alt="Logo"
              className="w-20 h-20 rounded-xl shadow-lg"
            />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Status Check Dashboard</h1>
          <p className="text-gray-300">Monitor your client status in real-time</p>
        </div>

        {/* Create Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 shadow-xl border border-white/20">
          <h2 className="text-2xl font-semibold text-white mb-4">Add New Status Check</h2>
          <form onSubmit={createStatusCheck} className="space-y-4">
            <div>
              <label htmlFor="clientName" className="block text-sm font-medium text-gray-200 mb-2">
                Client Name
              </label>
              <input
                id="clientName"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Enter client name..."
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                data-testid="client-name-input"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !clientName.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              data-testid="create-status-button"
            >
              {loading ? "Creating..." : "Create Status Check"}
            </button>
          </form>
          {message && (
            <div className="mt-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-200 text-sm" data-testid="success-message">
              {message}
            </div>
          )}
        </div>

        {/* Status Checks List */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
          <h2 className="text-2xl font-semibold text-white mb-4">Recent Status Checks</h2>
          {statusChecks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">No status checks yet</div>
              <p className="text-gray-500 text-sm">Create your first status check above</p>
            </div>
          ) : (
            <div className="space-y-3" data-testid="status-checks-list">
              {statusChecks.map((check) => (
                <div
                  key={check.id}
                  className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all duration-200"
                  data-testid={`status-check-${check.id}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">{check.client_name}</h3>
                      <p className="text-sm text-gray-400">
                        {new Date(check.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <div className="ml-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          <p>Powered by <a href="https://emergent.sh" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300">Emergent</a></p>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
