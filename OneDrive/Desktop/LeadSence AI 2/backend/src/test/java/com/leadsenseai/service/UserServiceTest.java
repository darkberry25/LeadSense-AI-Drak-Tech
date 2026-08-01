package com.leadsenseai.service;

import com.leadsenseai.dto.RegisterRequest;
import com.leadsenseai.model.Role;
import com.leadsenseai.model.User;
import com.leadsenseai.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UserServiceTest {

  @Mock
  private UserRepository userRepository;

  @Mock
  private PasswordEncoder passwordEncoder;

  @InjectMocks
  private UserService userService;

  @BeforeEach
  void setUp() {
    MockitoAnnotations.openMocks(this);
  }

  @Test
  void registerUserThrowsWhenEmailAlreadyExists() {
    RegisterRequest request = new RegisterRequest();
    request.setEmail("existing@example.com");
    request.setPassword("secret");
    request.setName("Alice");

    when(userRepository.existsByEmail(request.getEmail())).thenReturn(true);

    IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> userService.registerUser(request));

    assertEquals("Email already in use", ex.getMessage());
    verify(userRepository).existsByEmail(request.getEmail());
    verify(userRepository, never()).save(any(User.class));
  }

  @Test
  void registerUserCreatesAndSavesUserWhenEmailIsNew() {
    RegisterRequest request = new RegisterRequest();
    request.setEmail("new@example.com");
    request.setPassword("secret");
    request.setName("Bob");

    when(userRepository.existsByEmail(request.getEmail())).thenReturn(false);
    when(passwordEncoder.encode("secret")).thenReturn("encoded-secret");
    when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

    User result = userService.registerUser(request);

    assertEquals("new@example.com", result.getEmail());
    assertEquals("Bob", result.getName());
    assertEquals("encoded-secret", result.getPassword());
    assertEquals(Set.of(Role.ROLE_ADMIN), result.getRoles());
    verify(userRepository).save(any(User.class));
  }
}
