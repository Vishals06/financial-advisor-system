package com.smartfinancial.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class ReminderResponse {

    private Long reminderId;
    private String title;
    private BigDecimal amount;
    private LocalDate dueDate;
    private String type;
    private String status;
private String color;
    public ReminderResponse() {
    }

    public Long getReminderId() {
        return reminderId;
    }

    public void setReminderId(Long reminderId) {
        this.reminderId = reminderId;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getColor() {
    return color;
}

public void setColor(String color) {
    this.color = color;
}
}