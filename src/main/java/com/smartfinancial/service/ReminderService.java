package com.smartfinancial.service;

import com.smartfinancial.dto.ReminderRequest;
import com.smartfinancial.dto.ReminderResponse;

import java.util.List;

import com.smartfinancial.dto.CalendarReminderResponse;

import com.smartfinancial.dto.ReminderStatisticsResponse;

public interface ReminderService {

    ReminderResponse addReminder(String email, ReminderRequest request);

    List<ReminderResponse> getAllReminders(String email);

    ReminderResponse markAsPaid(Long reminderId, String email);

    void deleteReminder(Long reminderId, String email);
   
    List<CalendarReminderResponse> getCalendarReminders(String email);

    List<ReminderResponse> getUpcomingReminders(String email);

    ReminderStatisticsResponse getReminderStatistics(String email);

}