package com.smartfinancial.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.smartfinancial.dto.FinancialHealthResponse;
import com.smartfinancial.service.FinancialHealthService;

@RestController
@RequestMapping("/api/financial-health")
public class FinancialHealthController {

    private final FinancialHealthService financialHealthService;

    public FinancialHealthController(
            FinancialHealthService financialHealthService) {

        this.financialHealthService = financialHealthService;
    }

    @GetMapping
    public FinancialHealthResponse getHealthScore(
            Authentication authentication) {

        return financialHealthService.calculateHealthScore(
                authentication.getName());

    }
}