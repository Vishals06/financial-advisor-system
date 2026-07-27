package com.smartfinancial.controller;

import com.smartfinancial.dto.ReminderRequest;
import com.smartfinancial.dto.ReminderResponse;
import com.smartfinancial.dto.ReminderStatisticsResponse;
import com.smartfinancial.service.ReminderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import com.smartfinancial.dto.CalendarReminderResponse;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/reminders")
public class ReminderController {

    @Autowired
    private ReminderService reminderService;

    @PostMapping
    public ReminderResponse addReminder(Authentication authentication,
                                       @Valid @RequestBody ReminderRequest request) {

        return reminderService.addReminder(authentication.getName(), request);
    }

    @GetMapping
    public List<ReminderResponse> getAllReminders(Authentication authentication) {

        return reminderService.getAllReminders(authentication.getName());
    }

    @PutMapping("/{id}/pay")
    public ReminderResponse markAsPaid(@PathVariable Long id,
                                       Authentication authentication) {

        return reminderService.markAsPaid(id, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public void deleteReminder(@PathVariable Long id,
                               Authentication authentication) {

        reminderService.deleteReminder(id, authentication.getName());
    }


    @GetMapping("/calendar")
public ResponseEntity<List<CalendarReminderResponse>> getCalendarReminders(
        Authentication authentication) {

    return ResponseEntity.ok(
            reminderService.getCalendarReminders(authentication.getName()));
}


@GetMapping("/upcoming")
public ResponseEntity<List<ReminderResponse>> getUpcomingReminders(
        Authentication authentication) {

    return ResponseEntity.ok(
            reminderService.getUpcomingReminders(authentication.getName()));
}


@GetMapping("/statistics")
public ResponseEntity<ReminderStatisticsResponse> getStatistics(
        Authentication authentication) {

    return ResponseEntity.ok(
            reminderService.getReminderStatistics(authentication.getName()));
}




}