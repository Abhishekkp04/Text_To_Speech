package com.tts.controller;

import org.springframework.web.bind.annotation.RequestParam;
import tools.jackson.databind.JsonNode;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.tts.dto.TextToSpeechRequest;
import com.tts.service.ElevenLabsService;

@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://text-to-speech-tau-drab.vercel.app"
})
@RestController
@RequestMapping("/api/tts")
public class TextToSpeechController {
	
	private final ElevenLabsService elevenLabsService;

	public TextToSpeechController(ElevenLabsService elevenLabsService) {
	    this.elevenLabsService = elevenLabsService;
	}

    @GetMapping("/health")
    public String healthCheck() {
        return "Text-to-Speech Backend is running!";
    }
    
    @PostMapping("/preview")
    public String previewText(@RequestBody TextToSpeechRequest request) {

        return "Received text: " + request.getText();
    }
    
    @GetMapping("/config-check")
    public String checkConfiguration() {
        if (elevenLabsService.isApiKeyConfigured()) {
            return "ElevenLabs API key configured successfully!";
        }

        return "ElevenLabs API key not found!";
    }
    
 // Get available ElevenLabs voices
    @GetMapping("/voices")
    public String getVoices() {
        return elevenLabsService.getAvailableVoices();
    }
    
 // Get male or female voices
    @GetMapping("/voices/filter")
    public JsonNode getVoicesByGender(
            @RequestParam String gender) {

        if (!gender.equalsIgnoreCase("male")
                && !gender.equalsIgnoreCase("female")) {
            throw new IllegalArgumentException(
                    "Gender must be male or female."
            );
        }

        return elevenLabsService.getVoicesByGender(gender);
    }
    
    @PostMapping(
    	    value = "/generate",
    	    produces = MediaType.APPLICATION_OCTET_STREAM_VALUE
    	)
    	public ResponseEntity<byte[]> generateSpeech(
    	        @RequestBody TextToSpeechRequest request) {

    	    byte[] audio = elevenLabsService.generateSpeech(request);

    	    return ResponseEntity.ok()
    	            .header(
    	                HttpHeaders.CONTENT_DISPOSITION,
    	                "attachment; filename=speech.mp3"
    	            )
    	            .contentType(MediaType.parseMediaType("audio/mpeg"))
    	            .body(audio);
    	}
}