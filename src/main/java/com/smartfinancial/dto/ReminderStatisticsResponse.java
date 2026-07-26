package com.smartfinancial.dto;

import java.math.BigDecimal;

public class ReminderStatisticsResponse {

    private long totalReminders;
    private long paidReminders;
    private long pendingReminders;
    private long overdueReminders;

    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private BigDecimal pendingAmount;

    private int completionPercentage;

    public long getTotalReminders() {
        return totalReminders;
    }

    public void setTotalReminders(long totalReminders) {
        this.totalReminders = totalReminders;
    }

    public long getPaidReminders() {
        return paidReminders;
    }

    public void setPaidReminders(long paidReminders) {
        this.paidReminders = paidReminders;
    }

    public long getPendingReminders() {
        return pendingReminders;
    }

    public void setPendingReminders(long pendingReminders) {
        this.pendingReminders = pendingReminders;
    }

    public long getOverdueReminders() {
        return overdueReminders;
    }

    public void setOverdueReminders(long overdueReminders) {
        this.overdueReminders = overdueReminders;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public BigDecimal getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(BigDecimal paidAmount) {
        this.paidAmount = paidAmount;
    }

    public BigDecimal getPendingAmount() {
        return pendingAmount;
    }

    public void setPendingAmount(BigDecimal pendingAmount) {
        this.pendingAmount = pendingAmount;
    }

    public int getCompletionPercentage() {
        return completionPercentage;
    }

    public void setCompletionPercentage(int completionPercentage) {
        this.completionPercentage = completionPercentage;
    }
}