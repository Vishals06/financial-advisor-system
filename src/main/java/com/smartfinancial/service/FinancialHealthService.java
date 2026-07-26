package com.smartfinancial.service;

import com.smartfinancial.dto.FinancialHealthResponse;

public interface FinancialHealthService {

    FinancialHealthResponse calculateHealthScore(String email);


}