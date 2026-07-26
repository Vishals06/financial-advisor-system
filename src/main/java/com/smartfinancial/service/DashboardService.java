package com.smartfinancial.service;

import com.smartfinancial.dto.DashboardResponse;

public interface DashboardService {

    DashboardResponse getDashboard(String email);

}