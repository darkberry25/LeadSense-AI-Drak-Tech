package com.leadsenseai.service;

import com.leadsenseai.model.Notification;
import com.leadsenseai.repository.NotificationRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class NotificationServiceTest {

  @Mock
  private NotificationRepository repository;

  @InjectMocks
  private NotificationService notificationService;

  @BeforeEach
  void setUp() {
    MockitoAnnotations.openMocks(this);
  }

  @Test
  void getRecentNotificationsReturnsLatestNotificationsInDescendingOrder() {
    Notification older = new Notification("Old", "Old message", "info", LocalDateTime.of(2024, 1, 1, 10, 0), false);
    Notification newer = new Notification("New", "New message", "success", LocalDateTime.of(2024, 1, 2, 10, 0), true);

    List<Notification> notifications = new ArrayList<>(List.of(older, newer));
    when(repository.findTop10ByOrderByCreatedAtDesc()).thenReturn(notifications);

    List<Notification> result = notificationService.getRecentNotifications();

    assertEquals(2, result.size());
    assertEquals(newer.getCreatedAt(), result.get(0).getCreatedAt());
    assertEquals(older.getCreatedAt(), result.get(1).getCreatedAt());
  }

  @Test
  void createNotificationSavesNotificationWithTimestamp() {
    Notification saved = new Notification("Title", "Message", "warning", LocalDateTime.now(), false);
    when(repository.save(any(Notification.class))).thenReturn(saved);

    Notification result = notificationService.createNotification("Title", "Message", "warning");

    assertSame(saved, result);
    verify(repository).save(any(Notification.class));
  }
}
