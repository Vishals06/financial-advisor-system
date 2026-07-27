package com.smartfinancial.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.*;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Future;

public class FinancialGoalRequest {

   @NotBlank(message = "Goal name is required")
private String goalName;

@NotNull(message = "Target amount is required")
@Positive
private BigDecimal targetAmount;

@NotNull(message = "Current amount is required")
@PositiveOrZero
private BigDecimal currentAmount;

@NotNull(message = "Target date is required")
@Future(message = "Target date must be a future date")
private LocalDate targetDate;

    public String getGoalName() {
        return goalName;
    }

    public void setGoalName(String goalName) {
        this.goalName = goalName;
    }

    public BigDecimal getTargetAmount() {
        return targetAmount;
    }

    public void setTargetAmount(BigDecimal targetAmount) {
        this.targetAmount = targetAmount;
    }

    public BigDecimal getCurrentAmount() {
        return currentAmount;
    }

    public void setCurrentAmount(BigDecimal currentAmount) {
        this.currentAmount = currentAmount;
    }

    public LocalDate getTargetDate() {
        return targetDate;
    }

    public void setTargetDate(LocalDate targetDate) {
        this.targetDate = targetDate;
    }
}