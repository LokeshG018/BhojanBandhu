package com.bhojanbandhu.platform.notification.service;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.notification.dto.NotificationResponse;
import com.bhojanbandhu.platform.notification.entity.Notification;
import com.bhojanbandhu.platform.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    @Transactional
    public void notifyUser(User user, String title, String message, String type) {
        Notification notification = new Notification();
        notification.setUser(user);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(type);
        notification.setIsRead(false);
        notificationRepository.save(notification);
    }

    @Transactional(readOnly = true)
    public List<NotificationResponse> getMyNotifications(String email) {
        return notificationRepository.findTop30ByUserEmailOrderByCreatedAtDesc(email).stream()
                .map(n -> new NotificationResponse(
                        n.getId(), n.getTitle(), n.getMessage(), n.getType(), n.getIsRead(), n.getCreatedAt()))
                .toList();
    }

    @Transactional
    public NotificationResponse markAsRead(UUID id, String email) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found."));
        if (!notification.getUser().getEmail().equalsIgnoreCase(email)) {
            throw new AccessDeniedException("You cannot modify another user's notification.");
        }
        notification.setIsRead(true);
        notification = notificationRepository.save(notification);
        return new NotificationResponse(
                notification.getId(),
                notification.getTitle(),
                notification.getMessage(),
                notification.getType(),
                notification.getIsRead(),
                notification.getCreatedAt());
    }
}
