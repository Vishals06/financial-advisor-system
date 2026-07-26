package com.smartfinancial.service;

import com.smartfinancial.dto.ReminderRequest;
import com.smartfinancial.dto.ReminderResponse;
import com.smartfinancial.entity.Reminder;
import com.smartfinancial.entity.User;
import com.smartfinancial.repository.ReminderRepository;
import com.smartfinancial.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.smartfinancial.util.ReminderStatusUtil;

import java.util.List;
import java.util.stream.Collectors;


import com.smartfinancial.dto.CalendarReminderResponse;

import java.util.Comparator;

import com.smartfinancial.dto.ReminderStatisticsResponse;
import java.math.BigDecimal;
import java.time.LocalDate;

import com.smartfinancial.entity.Notification;
import com.smartfinancial.repository.NotificationRepository;

@Service
public class ReminderServiceImpl implements ReminderService {

        @Autowired
private NotificationRepository notificationRepository;

    @Autowired
    private ReminderRepository reminderRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public ReminderResponse addReminder(String email, ReminderRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Reminder reminder = new Reminder();

        reminder.setTitle(request.getTitle());
        reminder.setAmount(request.getAmount());
        reminder.setDueDate(request.getDueDate());
        reminder.setType(request.getType());
        reminder.setStatus("PENDING");
        reminder.setUser(user);

        reminder = reminderRepository.save(reminder);

        // Create Notification
Notification notification = new Notification();
notification.setUser(user);
notification.setMessage(
        "Reminder Created: " +
        reminder.getTitle() +
        " due on " +
        reminder.getDueDate());

notificationRepository.save(notification);

        return mapToResponse(reminder);
    }

    @Override
    public List<ReminderResponse> getAllReminders(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return reminderRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

 @Override
public ReminderResponse markAsPaid(Long reminderId, String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    Reminder reminder = reminderRepository.findById(reminderId)
            .orElseThrow(() -> new RuntimeException("Reminder not found"));

    if (!reminder.getUser().getUserId().equals(user.getUserId())) {
        throw new RuntimeException("Unauthorized");
    }

    reminder.setStatus("PAID");

    reminder = reminderRepository.save(reminder);

    return mapToResponse(reminder);
}

@Override
public void deleteReminder(Long reminderId, String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    Reminder reminder = reminderRepository.findById(reminderId)
            .orElseThrow(() -> new RuntimeException("Reminder not found"));

    if (!reminder.getUser().getUserId().equals(user.getUserId())) {
        throw new RuntimeException("Unauthorized");
    }

    reminderRepository.delete(reminder);
}



private ReminderResponse mapToResponse(Reminder reminder) {

    ReminderResponse response = new ReminderResponse();

    response.setReminderId(reminder.getReminderId());
    response.setTitle(reminder.getTitle());
    response.setAmount(reminder.getAmount());
    response.setDueDate(reminder.getDueDate());
    response.setType(reminder.getType());

    String status = ReminderStatusUtil.getStatus(reminder);

    response.setStatus(status);
    response.setColor(ReminderStatusUtil.getColor(status));

    return response;
}

@Override
public List<CalendarReminderResponse> getCalendarReminders(String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    return reminderRepository.findByUser(user)
            .stream()
            .map(reminder -> {

                CalendarReminderResponse response = new CalendarReminderResponse();

                response.setReminderId(reminder.getReminderId());
                response.setTitle(reminder.getTitle());
                response.setAmount(reminder.getAmount());
                response.setDueDate(reminder.getDueDate());

                String status = ReminderStatusUtil.getStatus(reminder);

                response.setStatus(status);
                response.setColor(ReminderStatusUtil.getColor(status));

                return response;

            }).collect(Collectors.toList());
}



@Override
public List<ReminderResponse> getUpcomingReminders(String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    return reminderRepository.findByUser(user)
            .stream()
            .filter(r -> !"PAID".equalsIgnoreCase(r.getStatus()))
            .sorted(Comparator.comparing(Reminder::getDueDate))
            .limit(5)
            .map(this::mapToResponse)
            .collect(Collectors.toList());
}


@Override
public ReminderStatisticsResponse getReminderStatistics(String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    List<Reminder> reminders = reminderRepository.findByUser(user);

    ReminderStatisticsResponse response = new ReminderStatisticsResponse();

    long total = reminders.size();
    long paid = reminders.stream()
            .filter(r -> "PAID".equalsIgnoreCase(r.getStatus()))
            .count();

    long pending = total - paid;

    long overdue = reminders.stream()
            .filter(r -> !"PAID".equalsIgnoreCase(r.getStatus()))
            .filter(r -> r.getDueDate().isBefore(LocalDate.now()))
            .count();

    BigDecimal totalAmount = reminders.stream()
            .map(Reminder::getAmount)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

    BigDecimal paidAmount = reminders.stream()
            .filter(r -> "PAID".equalsIgnoreCase(r.getStatus()))
            .map(Reminder::getAmount)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

    BigDecimal pendingAmount = totalAmount.subtract(paidAmount);

    int completionPercentage = total == 0 ? 0 : (int) ((paid * 100) / total);

    response.setTotalReminders(total);
    response.setPaidReminders(paid);
    response.setPendingReminders(pending);
    response.setOverdueReminders(overdue);

    response.setTotalAmount(totalAmount);
    response.setPaidAmount(paidAmount);
    response.setPendingAmount(pendingAmount);

    response.setCompletionPercentage(completionPercentage);

    return response;
}






}