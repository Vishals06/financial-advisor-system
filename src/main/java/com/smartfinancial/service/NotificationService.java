package com.smartfinancial.service;

import com.smartfinancial.dto.NotificationResponse;

import java.util.List;

public interface NotificationService {

    List<NotificationResponse> getNotifications(String email);

    NotificationResponse markAsRead(Long notificationId, String email);

    void deleteNotification(Long notificationId, String email);
}