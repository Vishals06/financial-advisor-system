package com.smartfinancial.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
public class ReminderRequest {

  @NotBlank(message = "Title is required")
private String title;

@NotNull(message = "Amount is required")
@Positive(message = "Amount must be greater than zero")
private BigDecimal amount;

@NotNull(message = "Due date is required")
private LocalDate dueDate;

@NotBlank(message = "Type is required")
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