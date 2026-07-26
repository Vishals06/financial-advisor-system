package com.smartfinancial.util;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

import com.smartfinancial.entity.Reminder;

public class ReminderStatusUtil {

    public static String getStatus(Reminder reminder) {

        if ("PAID".equalsIgnoreCase(reminder.getStatus())) {
            return "PAID";
        }

        LocalDate today = LocalDate.now();
        LocalDate dueDate = reminder.getDueDate();

        long daysRemaining = ChronoUnit.DAYS.between(today, dueDate);

        if (daysRemaining < 0) {
            return "OVERDUE";
        } else if (daysRemaining == 0) {
            return "DUE_TODAY";
        } else if (daysRemaining == 1) {
            return "DUE_TOMORROW";
        } else if (daysRemaining <= 5) {
            return "DUE_IN_5_DAYS";
        } else {
            return "UPCOMING";
        }
    }

    public static String getColor(String status) {

        return switch (status) {
            case "UPCOMING" -> "GREEN";
            case "DUE_IN_5_DAYS" -> "YELLOW";
            case "DUE_TOMORROW" -> "ORANGE";
            case "DUE_TODAY" -> "RED";
            case "OVERDUE" -> "DARK_RED";
            case "PAID" -> "BLUE";
            default -> "GRAY";
        };
    }
}