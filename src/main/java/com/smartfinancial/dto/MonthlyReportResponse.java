package com.smartfinancial.dto;

import java.math.BigDecimal;

public class MonthlyReportResponse {

    private String reportMonth;

    private BigDecimal totalIncome;
    private BigDecimal totalExpense;
    private BigDecimal balance;

    private int financialHealthScore;
    private String financialHealthRating;

    private String riskLevel;
    private String recommendation;

    public MonthlyReportResponse() {
    }

    public String getReportMonth() {
        return reportMonth;
    }

    public void setReportMonth(String reportMonth) {
        this.reportMonth = reportMonth;
    }

    public BigDecimal getTotalIncome() {
        return totalIncome;
    }

    public void setTotalIncome(BigDecimal totalIncome) {
        this.totalIncome = totalIncome;
    }

    public BigDecimal getTotalExpense() {
        return totalExpense;
    }

    public void setTotalExpense(BigDecimal totalExpense) {
        this.totalExpense = totalExpense;
    }

    public BigDecimal getBalance() {
        return balance;
    }

    public void setBalance(BigDecimal balance) {
        this.balance = balance;
    }

    public int getFinancialHealthScore() {
        return financialHealthScore;
    }

    public void setFinancialHealthScore(int financialHealthScore) {
        this.financialHealthScore = financialHealthScore;
    }

    public String getFinancialHealthRating() {
        return financialHealthRating;
    }

    public void setFinancialHealthRating(String financialHealthRating) {
        this.financialHealthRating = financialHealthRating;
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
}