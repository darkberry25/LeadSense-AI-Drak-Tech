package com.leadsenseai.service;

import com.leadsenseai.model.Notification;
import com.leadsenseai.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
public class NotificationService {

  private final NotificationRepository repository;

  public NotificationService(NotificationRepository repository) {
    this.repository = repository;
  }

  public List<Notification> getRecentNotifications() {
    List<Notification> notifications = repository.findTop10ByOrderByCreatedAtDesc();
    notifications.sort(Comparator.comparing(Notification::getCreatedAt).reversed());
    return notifications;
  }

  public Notification createNotification(String title, String message, String type) {
    Notification notification = new Notification(title, message, type, LocalDateTime.now(), false);
    return repository.save(notification);
  }
}
