import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [name, setName] = useState("");
  const [predictedAge, setPredictedAge] = useState(null);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (!name) {
      setPredictedAge(null);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      axios
        .get(`https://api.agify.io/?name=${name}`)
        .then((res) => setPredictedAge(res.data))
        .finally(() => setLoading(false));
    }, 500);

    return () => clearTimeout(timer);
  }, [name]);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
      }}
    >
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-96 text-center transition-all duration-500 animate-fade-in">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">🔮 Age Predictor</h1>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter a name..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-800 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />

        {loading && <p className="text-gray-700 animate-pulse">Predicting...</p>}

        {predictedAge && !loading && (
          <div className="mt-6 text-gray-800 space-y-2 animate-fade-in">
            <h2 className="text-xl font-semibold">Name: {predictedAge.name}</h2>
            <h2 className="text-lg">Predicted Age: {predictedAge.age}</h2>
            <h2 className="text-lg">Count: {predictedAge.count}</h2>
          </div>
        )}
      </div>
    </div>
  );
}
