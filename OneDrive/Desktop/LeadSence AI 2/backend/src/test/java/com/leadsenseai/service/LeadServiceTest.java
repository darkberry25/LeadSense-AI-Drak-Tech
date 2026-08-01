package com.leadsenseai.service;

import com.leadsenseai.model.Lead;
import com.leadsenseai.repository.LeadRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class LeadServiceTest {

  @Mock
  private LeadRepository leadRepository;

  @Mock
  private NotificationService notificationService;

  @InjectMocks
  private LeadService leadService;

  @BeforeEach
  void setUp() {
    MockitoAnnotations.openMocks(this);
  }

  @Test
  void getAllLeadsReturnsRepositoryResults() {
    Lead lead = new Lead();
    lead.setCustomerName("Alice");
    when(leadRepository.findAll()).thenReturn(List.of(lead));

    List<Lead> result = leadService.getAllLeads();

    assertEquals(1, result.size());
    assertSame(lead, result.get(0));
    verify(leadRepository).findAll();
  }

  @Test
  void saveLeadDelegatesToRepository() {
    Lead lead = new Lead();
    when(leadRepository.save(lead)).thenReturn(lead);

    Lead result = leadService.saveLead(lead);

    assertSame(lead, result);
    verify(leadRepository).save(lead);
  }

  @Test
  void createLeadMarksDuplicateAndSendsWarningNotification() {
    Lead lead = new Lead();
    lead.setEmail("duplicate@example.com");
    lead.setPhone("987654321");
    lead.setCompanyName("Example Corp");
    lead.setCustomerName("Jane Doe");
    lead.setCity("Chennai");
    lead.setBudget(150000.0);
    lead.setDecisionMaker(true);
    lead.setIndustry("Finance");
    lead.setSource("Referral");
    lead.setCompanySize(600);

    when(leadRepository.existsByEmail(lead.getEmail())).thenReturn(true);
    when(leadRepository.existsByPhone(lead.getPhone())).thenReturn(false);
    when(leadRepository.save(any(Lead.class))).thenAnswer(invocation -> invocation.getArgument(0));

    Lead result = leadService.createLead(lead);

    assertTrue(result.getDuplicate());
    assertEquals("Duplicate", result.getStatus());
    assertEquals("High", result.getPriority());
    assertEquals("Sales Rep Chennai", result.getTerritory());
    assertEquals(LocalDate.now(), result.getCreatedAt());
    verify(notificationService).createNotification(eq("Duplicate lead detected"), contains("duplicate"), eq("warning"));
  }

  @Test
  void createLeadAssignsNewLeadAndSendsSuccessNotification() {
    Lead lead = new Lead();
    lead.setEmail("new@example.com");
    lead.setPhone("123456789");
    lead.setCompanyName("Acme Co");
    lead.setCustomerName("John Doe");
    lead.setCity("Bangalore");
    lead.setBudget(20000.0);
    lead.setDecisionMaker(false);
    lead.setIndustry("Retail");
    lead.setSource("Website");
    lead.setCompanySize(20);

    when(leadRepository.existsByEmail(lead.getEmail())).thenReturn(false);
    when(leadRepository.existsByPhone(lead.getPhone())).thenReturn(false);
    when(leadRepository.save(any(Lead.class))).thenAnswer(invocation -> invocation.getArgument(0));

    Lead result = leadService.createLead(lead);

    assertFalse(result.getDuplicate());
    assertEquals("Assigned", result.getStatus());
    assertEquals("Sales Rep Bangalore", result.getTerritory());
    assertTrue(result.getScore() >= 0);
    assertNotNull(result.getPriority());
    verify(notificationService).createNotification(eq("Lead assigned"), contains("assigned"), eq("success"));
  }
}
