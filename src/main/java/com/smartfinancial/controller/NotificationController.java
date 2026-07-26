package com.smartfinancial.controller;

import com.smartfinancial.dto.NotificationResponse;
import com.smartfinancial.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public ResponseEntity<List<NotificationResponse>> getNotifications(
            Authentication authentication) {

        return ResponseEntity.ok(
                notificationService.getNotifications(authentication.getName()));
    }



    @PutMapping("/{id}/read")
public ResponseEntity<NotificationResponse> markAsRead(
        @PathVariable Long id,
        Authentication authentication) {

    return ResponseEntity.ok(
            notificationService.markAsRead(id, authentication.getName()));
}

@DeleteMapping("/{id}")
public ResponseEntity<String> deleteNotification(
        @PathVariable Long id,
        Authentication authentication) {

    notificationService.deleteNotification(id, authentication.getName());

    return ResponseEntity.ok("Notification deleted successfully.");
}



}