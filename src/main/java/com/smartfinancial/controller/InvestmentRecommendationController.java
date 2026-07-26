package com.smartfinancial.controller;

import com.smartfinancial.dto.InvestmentRecommendationResponse;
import com.smartfinancial.service.InvestmentRecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/investment")
public class InvestmentRecommendationController {

    @Autowired
    private InvestmentRecommendationService investmentRecommendationService;

    @GetMapping("/recommendation")
    public InvestmentRecommendationResponse getRecommendation(Authentication authentication) {

        String email = authentication.getName();

        return investmentRecommendationService.getInvestmentRecommendation(email);
    }
}