
import { useState, useRef } from "react";
import {
  getVoices,
  generateSpeech,
} from "./services/ttsService";

function App() {
  const [text, setText] = useState("");
  const [gender, setGender] = useState("female");
  const [languageCode, setLanguageCode] = useState("en");
  const [voices, setVoices] = useState([]);
  const [voiceId, setVoiceId] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [stability, setStability] = useState(0.5);
  const [similarityBoost, setSimilarityBoost] = useState(0.75);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const audioRef = useRef(null);

  const maxCharacters = 2000;

  async function loadVoices(selectedGender) {
    setGender(selectedGender);
    setVoiceId("");
    setVoices([]);
    setError("");

    try {
      const data = await getVoices(selectedGender);
      setVoices(data);
    } catch (err) {
      setError("Unable to load voices. Check your backend.");
    }
  }

  async function handleGenerate() {
    if (!text.trim()) {
      setError("Please enter some text.");
      return;
    }

    if (text.length > maxCharacters) {
      setError("Text exceeds the character limit.");
      return;
    }

    if (!voiceId) {
      setError("Please select a voice.");
      return;
    }

    setLoading(true);
    setError("");

    try {
  const audio = await generateSpeech(
  text,
  voiceId,
  languageCode,
  stability,
  similarityBoost
);

      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }

      const newUrl = URL.createObjectURL(audio);

      setAudioUrl(newUrl);
    } catch (err) {
      setError("Speech generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSpeedChange(event) {
    const speed = Number(event.target.value);

    setPlaybackSpeed(speed);

    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }

  function handleDownload() {
    if (!audioUrl) return;

    const link = document.createElement("a");

    link.href = audioUrl;
    link.download = "speech.mp3";

    link.click();
  }

  return (
    <div className="min-h-screen bg-slate-950 px-5 py-12 text-white">

      <div className="mx-auto max-w-3xl">

        {/* Header */}

        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold">
            AI Text to Speech
          </h1>

          <p className="mt-3 text-slate-400">
            Transform your text into natural AI speech.
          </p>

        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl">

          {/* Text Input */}

          <label className="mb-3 block font-semibold">
            Enter your text
          </label>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={maxCharacters}
            placeholder="Type something you want to convert into speech..."
            className="h-48 w-full resize-none rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-blue-500"
          />

          <div className="mt-2 text-right text-sm text-slate-400">
            {text.length} / {maxCharacters} characters
          </div>

          {/* Language Selection */}

          <div className="mt-6">

            <label className="mb-3 block font-semibold">
              Select language
            </label>

            <select
              value={languageCode}
              onChange={(e) => setLanguageCode(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="gu">Gujarati</option>
              <option value="mr">Marathi</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="ml">Malayalam (മലയാളം)</option>
              <option value="ta">Tamil (தமிழ்)</option>
              <option value="ar">Arabic (العربية)</option>
            </select>

          </div>

          {/* Gender Selection */}

          <div className="mt-6">

            <label className="mb-3 block font-semibold">
              Select voice gender
            </label>

            <div className="flex gap-3">

              <button
                onClick={() => loadVoices("male")}
                className={`flex-1 rounded-lg p-3 ${
                  gender === "male"
                    ? "bg-blue-600"
                    : "bg-slate-800"
                }`}
              >
                Male
              </button>

              <button
                onClick={() => loadVoices("female")}
                className={`flex-1 rounded-lg p-3 ${
                  gender === "female"
                    ? "bg-blue-600"
                    : "bg-slate-800"
                }`}
              >
                Female
              </button>

            </div>

          </div>

          {/* Voice Selection */}

          <div className="mt-6">

            <label className="mb-3 block font-semibold">
              Select AI voice
            </label>

            <select
              value={voiceId}
              onChange={(e) => setVoiceId(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
            >

              <option value="">
                Choose a voice
              </option>

              {voices.map((voice) => (
                <option
                  key={voice.voice_id}
                  value={voice.voice_id}
                >
                  {voice.name}
                </option>
              ))}

            </select>

          </div>

          {/* Voice Stability */}

<div className="mt-6">

  <label className="mb-3 block font-semibold">
    Voice Stability: {stability.toFixed(2)}
  </label>

  <input
    type="range"
    min="0"
    max="1"
    step="0.05"
    value={stability}
    onChange={(e) => setStability(Number(e.target.value))}
    className="w-full accent-blue-500"
  />

  <div className="mt-2 flex justify-between text-sm text-slate-400">
    <span>Expressive</span>
    <span>Stable</span>
  </div>

</div>

{/* Voice Similarity */}
<div className="mt-6">
  <label className="mb-3 block font-semibold">
    Voice Similarity: {similarityBoost.toFixed(2)}
  </label>

  <input
    type="range"
    min="0"
    max="1"
    step="0.05"
    value={similarityBoost}
    onChange={(e) =>
      setSimilarityBoost(Number(e.target.value))
    }
    className="w-full accent-blue-500"
  />

  <div className="mt-2 flex justify-between text-sm text-slate-400">
    <span>More variation</span>
    <span>More similar</span>
  </div>
</div>

          {/* Error Message */}

          {error && (
            <p className="mt-4 text-red-400">
              {error}
            </p>
          )}

          {/* Generate Button */}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-8 w-full rounded-xl bg-blue-600 p-4 font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {loading
              ? "Generating speech..."
              : "Generate Speech"}
          </button>

          {/* Audio Player */}

          {audioUrl && (

            <div className="mt-8 rounded-xl bg-slate-800 p-5">

              <h2 className="mb-4 font-semibold">
                Generated Audio
              </h2>

              <audio
                ref={audioRef}
                controls
                src={audioUrl}
                className="w-full"
                onLoadedMetadata={() => {
                  if (audioRef.current) {
                    audioRef.current.playbackRate = playbackSpeed;
                  }
                }}
              />

              {/* Playback Speed */}

              <div className="mt-5">

                <label className="mb-3 block font-semibold">
                  Playback Speed: {playbackSpeed.toFixed(1)}x
                </label>

                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={playbackSpeed}
                  onChange={handleSpeedChange}
                  className="w-full accent-blue-500"
                />

                <div className="mt-2 flex justify-between text-sm text-slate-400">
                  <span>0.5x Slow</span>
                  <span>1.0x Normal</span>
                  <span>2.0x Fast</span>
                </div>

              </div>

              {/* Download Button */}

              <button
                onClick={handleDownload}
                className="mt-5 rounded-lg bg-emerald-600 px-5 py-3 font-semibold hover:bg-emerald-700"
              >
                Download MP3
              </button>

            </div>

          )}

        </div>

        {/* Footer */}

        <p className="mt-6 text-center text-sm text-slate-500">
          Powered by React, Spring Boot and ElevenLabs
        </p>

      </div>

    </div>
  );
}

export default App;
