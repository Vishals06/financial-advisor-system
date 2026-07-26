package com.smartfinancial.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class ReminderRequest {

    private String title;
    private BigDecimal amount;
    private LocalDate dueDate;
    private String type;

    public ReminderRequest() {
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }
}