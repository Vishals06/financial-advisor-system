package com.smartfinancial.service;

import com.smartfinancial.dto.NotificationResponse;
import com.smartfinancial.entity.Notification;
import com.smartfinancial.entity.User;
import com.smartfinancial.repository.NotificationRepository;

import com.smartfinancial.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;



@Service
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationServiceImpl(NotificationRepository notificationRepository,
                                   UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

 

    @Override
    public List<NotificationResponse> getNotifications(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return notificationRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


@Override
public NotificationResponse markAsRead(Long notificationId, String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    Notification notification = notificationRepository
            .findByNotificationIdAndUser(notificationId, user)
            .orElseThrow(() -> new RuntimeException("Notification not found"));

    notification.setRead(true);

    notification = notificationRepository.save(notification);

    return mapToResponse(notification);
}




@Override
public void deleteNotification(Long notificationId, String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    Notification notification = notificationRepository
            .findByNotificationIdAndUser(notificationId, user)
            .orElseThrow(() -> new RuntimeException("Notification not found"));

    notificationRepository.delete(notification);
}





    private NotificationResponse mapToResponse(Notification notification) {

        NotificationResponse response = new NotificationResponse();

        response.setNotificationId(notification.getNotificationId());
        response.setMessage(notification.getMessage());
        response.setRead(notification.isRead());
        response.setCreatedAt(notification.getCreatedAt());

        return response;
    }


}

