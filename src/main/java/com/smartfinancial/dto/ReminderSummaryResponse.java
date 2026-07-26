package com.smartfinancial.dto;

import java.math.BigDecimal;

public class ReminderSummaryResponse {

    private long totalBills;
    private long paidBills;
    private long pendingBills;
    private long overdueBills;

    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private BigDecimal pendingAmount;

    // Generate Getters & Setters
}