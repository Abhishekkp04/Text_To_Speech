package com.tts.service;

import java.util.List;
import java.util.Map;

import com.tts.dto.TextToSpeechRequest;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ArrayNode;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ElevenLabsService {

    private final String apiKey;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    private static final String BASE_URL =
            "https://api.elevenlabs.io";

    public ElevenLabsService() {
        this.apiKey = System.getenv("ELEVENLABS_API_KEY");
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    public boolean isApiKeyConfigured() {
        return apiKey != null && !apiKey.isBlank();
    }

    // Retrieve all available voices
    public String getAvailableVoices() {

        checkApiKey();

        String url = BASE_URL + "/v1/voices";

        HttpHeaders headers = createHeaders(
                MediaType.APPLICATION_JSON
        );

        HttpEntity<Void> request =
                new HttpEntity<>(headers);

        ResponseEntity<String> response =
                restTemplate.exchange(
                        url,
                        HttpMethod.GET,
                        request,
                        String.class
                );

        return response.getBody();
    }

    // Filter voices by gender
    public JsonNode getVoicesByGender(String gender) {

        try {
            String response = getAvailableVoices();

            JsonNode root = objectMapper.readTree(response);
            JsonNode voices = root.path("voices");

            ArrayNode filteredVoices =
                    objectMapper.createArrayNode();

            for (JsonNode voice : voices) {

                String voiceGender = voice
                        .path("labels")
                        .path("gender")
                        .asText("");

                if (voiceGender.equalsIgnoreCase(gender)) {
                    filteredVoices.add(voice);
                }
            }

            return filteredVoices;

        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to filter ElevenLabs voices.", e
            );
        }
    }

    // Generate speech and return MP3 audio

public byte[] generateSpeech(TextToSpeechRequest request) {

    checkApiKey();

    if (request.getText() == null ||
            request.getText().isBlank()) {
        throw new IllegalArgumentException(
                "Text cannot be empty."
        );
    }

    if (request.getVoiceId() == null ||
            request.getVoiceId().isBlank()) {
        throw new IllegalArgumentException(
                "Voice ID is required."
        );
    }

    if (request.getLanguageCode() == null ||
            request.getLanguageCode().isBlank()) {
        throw new IllegalArgumentException(
                "Language code is required."
        );
    }

    String url = BASE_URL
            + "/v1/text-to-dialogue"
            + "?output_format=mp3_44100_128";

    HttpHeaders headers = createHeaders(
            MediaType.parseMediaType("audio/mpeg")
    );

    Double stability = request.getStability() != null
            ? request.getStability()
            : 0.5;
    Double similarityBoost = request.getSimilarityBoost() != null
            ? request.getSimilarityBoost()
            : 0.75;

    if (stability < 0 || stability > 1) {
        throw new IllegalArgumentException(
                "Stability must be between 0 and 1."
        );
    }
    
    if (similarityBoost < 0 || similarityBoost > 1) {
        throw new IllegalArgumentException(
                "Similarity boost must be between 0 and 1."
        );
    }

    Map<String, Object> body = Map.of(
        "inputs", List.of(
            Map.of(
                "text", request.getText(),
                "voice_id", request.getVoiceId()
            )
        ),
        "model_id", "eleven_v4",
        "language_code", request.getLanguageCode(),
        "settings", Map.of(
        	    "stability", stability,
        	    "similarity_boost", similarityBoost
        	)
    );

    HttpEntity<Map<String, Object>> entity =
            new HttpEntity<>(body, headers);

    ResponseEntity<byte[]> response =
            restTemplate.exchange(
                    url,
                    HttpMethod.POST,
                    entity,
                    byte[].class
            );

    return response.getBody();
}

    private HttpHeaders createHeaders(MediaType acceptType) {

        HttpHeaders headers = new HttpHeaders();

        headers.set("xi-api-key", apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(List.of(acceptType));

        return headers;
    }

    private void checkApiKey() {

        if (!isApiKeyConfigured()) {
            throw new IllegalStateException(
                    "ElevenLabs API key is not configured."
            );
        }
    }
}