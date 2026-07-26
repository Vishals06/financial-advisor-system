package com.smartfinancial.service;

import com.smartfinancial.dto.InvestmentRecommendationResponse;

public interface InvestmentRecommendationService {

    InvestmentRecommendationResponse getInvestmentRecommendation(String email);

}