package com.smartfinancial.service;

import com.smartfinancial.dto.FinancialHealthResponse;
import com.smartfinancial.dto.InvestmentRecommendationResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class InvestmentRecommendationServiceImpl implements InvestmentRecommendationService {

    @Autowired
    private FinancialHealthService financialHealthService;

    @Override
    public InvestmentRecommendationResponse getInvestmentRecommendation(String email) {

        FinancialHealthResponse health = financialHealthService.calculateHealthScore(email);

        int score = health.getFinancialHealthScore();

        InvestmentRecommendationResponse response = new InvestmentRecommendationResponse();
        response.setFinancialHealthScore(score);

        if (score < 50) {

            response.setRiskLevel("LOW");
            response.setRecommendation("Focus on capital protection and build an emergency fund before taking higher investment risks.");

            response.setAssetAllocation1("70% Fixed Deposit / Government Bonds");
            response.setAssetAllocation2("30% Large Cap Index Fund");
            response.setAssetAllocation3("Avoid high-risk equity investments for now.");

        } else if (score < 75) {

            response.setRiskLevel("MODERATE");
            response.setRecommendation("Maintain a balanced portfolio for steady long-term wealth creation.");

            response.setAssetAllocation1("50% Index Fund");
            response.setAssetAllocation2("35% Large Cap Stocks");
            response.setAssetAllocation3("15% Mid Cap SIP");

        } else {

            response.setRiskLevel("HIGH");
            response.setRecommendation("Your financial profile supports an aggressive long-term investment strategy.");

            response.setAssetAllocation1("50% Small & Mid Cap Stocks");
            response.setAssetAllocation2("30% Flexi Cap Mutual Funds");
            response.setAssetAllocation3("20% Large Cap Stocks");
        }

        response.setDisclaimer(
                "This recommendation is generated based on your financial health score and is for educational purposes only. Consult a qualified financial advisor before making investment decisions.");

        return response;
    }
}