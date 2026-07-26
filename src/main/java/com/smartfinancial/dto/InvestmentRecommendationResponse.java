package com.smartfinancial.dto;

public class InvestmentRecommendationResponse {

    private int financialHealthScore;
    private String riskLevel;
    private String recommendation;

    private String assetAllocation1;
    private String assetAllocation2;
    private String assetAllocation3;

    private String disclaimer;

    public InvestmentRecommendationResponse() {
    }

    public int getFinancialHealthScore() {
        return financialHealthScore;
    }

    public void setFinancialHealthScore(int financialHealthScore) {
        this.financialHealthScore = financialHealthScore;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }

    public String getAssetAllocation1() {
        return assetAllocation1;
    }

    public void setAssetAllocation1(String assetAllocation1) {
        this.assetAllocation1 = assetAllocation1;
    }

    public String getAssetAllocation2() {
        return assetAllocation2;
    }

    public void setAssetAllocation2(String assetAllocation2) {
        this.assetAllocation2 = assetAllocation2;
    }

    public String getAssetAllocation3() {
        return assetAllocation3;
    }

    public void setAssetAllocation3(String assetAllocation3) {
        this.assetAllocation3 = assetAllocation3;
    }

    public String getDisclaimer() {
        return disclaimer;
    }

    public void setDisclaimer(String disclaimer) {
        this.disclaimer = disclaimer;
    }
}
