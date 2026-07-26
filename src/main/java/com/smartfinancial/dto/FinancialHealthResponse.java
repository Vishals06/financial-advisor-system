package com.smartfinancial.dto;

public class FinancialHealthResponse {

    private int financialHealthScore;
    private String rating;

    public FinancialHealthResponse() {
    }

    public FinancialHealthResponse(int financialHealthScore, String rating) {
        this.financialHealthScore = financialHealthScore;
        this.rating = rating;
    }

    public int getFinancialHealthScore() {
        return financialHealthScore;
    }

    public void setFinancialHealthScore(int financialHealthScore) {
        this.financialHealthScore = financialHealthScore;
    }

    public String getRating() {
        return rating;
    }

    public void setRating(String rating) {
        this.rating = rating;
    }
}