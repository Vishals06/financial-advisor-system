package com.smartfinancial.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.smartfinancial.dto.DashboardResponse;
import com.smartfinancial.service.DashboardService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
  public DashboardResponse getDashboard(Authentication authentication) {

        return dashboardService.getDashboard(authentication.getName());

    }
}