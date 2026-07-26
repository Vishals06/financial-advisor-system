package com.smartfinancial.service;

import com.smartfinancial.dto.MonthlyReportResponse;

public interface MonthlyReportService {

    MonthlyReportResponse generateMonthlyReport(String email);

}