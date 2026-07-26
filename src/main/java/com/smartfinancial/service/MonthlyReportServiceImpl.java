package com.smartfinancial.service;

import com.smartfinancial.dto.DashboardResponse;
import com.smartfinancial.dto.FinancialHealthResponse;
import com.smartfinancial.dto.InvestmentRecommendationResponse;
import com.smartfinancial.dto.MonthlyReportResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.Locale;

@Service
public class MonthlyReportServiceImpl implements MonthlyReportService {

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private FinancialHealthService financialHealthService;

    @Autowired
    private InvestmentRecommendationService investmentRecommendationService;

    @Override
    public MonthlyReportResponse generateMonthlyReport(String email) {

        DashboardResponse dashboard = dashboardService.getDashboard(email);

        FinancialHealthResponse health =
                financialHealthService.calculateHealthScore(email);

        InvestmentRecommendationResponse investment =
                investmentRecommendationService.getInvestmentRecommendation(email);

        MonthlyReportResponse response = new MonthlyReportResponse();

        LocalDate today = LocalDate.now();

        response.setReportMonth(
                today.getMonth().getDisplayName(TextStyle.FULL, Locale.ENGLISH)
                        + " " + today.getYear());

        response.setTotalIncome(dashboard.getTotalIncome());
        response.setTotalExpense(dashboard.getTotalExpense());
        response.setBalance(dashboard.getBalance());

        response.setFinancialHealthScore(
                health.getFinancialHealthScore());

        response.setFinancialHealthRating(
                health.getRating());

        response.setRiskLevel(
                investment.getRiskLevel());

        response.setRecommendation(
                investment.getRecommendation());

        return response;
    }
}