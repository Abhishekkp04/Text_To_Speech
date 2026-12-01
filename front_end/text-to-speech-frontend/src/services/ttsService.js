const API_BASE_URL = "https://text-to-speech-6usy.onrender.com/api/tts";

export async function getVoices(gender) {
  const response = await fetch(
    `${API_BASE_URL}/voices/filter?gender=${gender}`
  );

  if (!response.ok) {
    throw new Error("Unable to load voices");
  }

  return response.json();
}

export async function generateSpeech(text,voiceId,languageCode,stability,similarityBoost){
  const response = await fetch(`${API_BASE_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
 body: JSON.stringify({
  text,
  voiceId,
  languageCode,
  stability,
  similarityBoost,
}),
  });

  if (!response.ok) {
    throw new Error("Speech generation failed");
  }

  return response.blob();
}
