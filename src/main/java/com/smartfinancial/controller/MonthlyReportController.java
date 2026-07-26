package com.smartfinancial.controller;

import com.smartfinancial.dto.MonthlyReportResponse;
import com.smartfinancial.service.MonthlyReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/report")
public class MonthlyReportController {

    @Autowired
    private MonthlyReportService monthlyReportService;

    @GetMapping("/monthly")
    public MonthlyReportResponse getMonthlyReport(Authentication authentication) {

        String email = authentication.getName();

        return monthlyReportService.generateMonthlyReport(email);
    }
}