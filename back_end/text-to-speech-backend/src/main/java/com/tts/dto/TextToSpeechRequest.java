package com.tts.dto;

public class TextToSpeechRequest {

    private String text;
    private String voiceId;
    private String languageCode;
    private Double stability;
    private Double similarityBoost;

    public TextToSpeechRequest() {
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getVoiceId() {
        return voiceId;
    }

    public void setVoiceId(String voiceId) {
        this.voiceId = voiceId;
    }

    public String getLanguageCode() {
        return languageCode;
    }

    public void setLanguageCode(String languageCode) {
        this.languageCode = languageCode;
    }
    
    public Double getStability() {
        return stability;
    }

    public void setStability(Double stability) {
        this.stability = stability;
    }
    
    public Double getSimilarityBoost() {
        return similarityBoost;
    }

    public void setSimilarityBoost(Double similarityBoost) {
        this.similarityBoost = similarityBoost;
    }
}