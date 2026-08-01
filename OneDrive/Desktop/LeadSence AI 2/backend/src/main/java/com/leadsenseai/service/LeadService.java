package com.leadsenseai.service;

import com.leadsenseai.model.Lead;
import com.leadsenseai.repository.LeadRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class LeadService {

  private final LeadRepository leadRepository;
  private final NotificationService notificationService;

  public LeadService(LeadRepository leadRepository, NotificationService notificationService) {
    this.leadRepository = leadRepository;
    this.notificationService = notificationService;
  }

  public List<Lead> getAllLeads() {
    return leadRepository.findAll();
  }

  public Lead saveLead(Lead lead) {
    return leadRepository.save(lead);
  }

  public Lead createLead(Lead lead) {
    boolean duplicate = leadRepository.existsByEmail(lead.getEmail()) || leadRepository.existsByPhone(lead.getPhone());
    lead.setDuplicate(duplicate);
    lead.setEmailVerified(isEmailVerified(lead.getEmail()));
    lead.setPhoneVerified(isPhoneVerified(lead.getPhone()));
    lead.setScore(calculateScore(lead));
    lead.setPriority(determinePriority(lead.getScore()));
    lead.setTerritory(routeTerritory(lead.getCity()));
    lead.setStatus(duplicate ? "Duplicate" : "Assigned");
    lead.setCreatedAt(LocalDate.now());

    Lead savedLead = leadRepository.save(lead);
    if (duplicate) {
      notificationService.createNotification(
          "Duplicate lead detected",
          "A duplicate lead was detected for " + lead.getCompanyName() + " and marked as duplicate.",
          "warning"
      );
    } else {
      notificationService.createNotification(
          "Lead assigned",
          "New lead " + lead.getCustomerName() + " was scored " + lead.getScore() + " and assigned to " + lead.getTerritory() + ".",
          "success"
      );
    }

    return savedLead;
  }

  private int calculateScore(Lead lead) {
    int score = 0;
    score += scoreBudget(lead.getBudget());
    score += scoreDecisionMaker(lead.getDecisionMaker());
    score += scoreIndustry(lead.getIndustry());
    score += scoreSource(lead.getSource());
    score += scoreCompanySize(lead.getCompanySize());
    score += lead.getEmailVerified() ? 5 : 0;
    score += lead.getPhoneVerified() ? 5 : 0;
    score += scoreWebsiteActivity(lead.getSource());
    score += scorePreviousInteraction(lead.getCompanyName());
    return Math.min(100, Math.max(0, score));
  }

  private int scoreBudget(Double budget) {
    if (budget == null) {
      return 5;
    }
    if (budget >= 100000) return 25;
    if (budget >= 50000) return 20;
    if (budget >= 20000) return 15;
    return 10;
  }

  private int scoreDecisionMaker(Boolean decisionMaker) {
    return Boolean.TRUE.equals(decisionMaker) ? 20 : 5;
  }

  private int scoreIndustry(String industry) {
    if (industry == null) return 5;
    String normalized = industry.toLowerCase();
    if (normalized.contains("finance") || normalized.contains("it") || normalized.contains("health")) return 15;
    if (normalized.contains("marketing") || normalized.contains("saas")) return 12;
    return 10;
  }

  private int scoreSource(String source) {
    if (source == null) return 5;
    String normalized = source.toLowerCase();
    if (normalized.contains("referral")) return 15;
    if (normalized.contains("website")) return 12;
    if (normalized.contains("google")) return 10;
    if (normalized.contains("linkedin")) return 8;
    if (normalized.contains("email")) return 7;
    if (normalized.contains("whatsapp")) return 5;
    return 6;
  }

  private int scoreCompanySize(Integer size) {
    if (size == null) return 5;
    if (size >= 500) return 15;
    if (size >= 200) return 12;
    if (size >= 50) return 10;
    return 5;
  }

  private int scoreWebsiteActivity(String source) {
    return source != null && source.toLowerCase().contains("website") ? 5 : 0;
  }

  private int scorePreviousInteraction(String companyName) {
    return (companyName != null && companyName.length() > 5) ? 10 : 0;
  }

  private String determinePriority(int score) {
    if (score >= 75) return "High";
    if (score >= 50) return "Medium";
    return "Low";
  }

  private String routeTerritory(String city) {
    if (city == null) {
      return "General";
    }
    String normalized = city.toLowerCase();
    if (normalized.contains("chennai")) return "Sales Rep Chennai";
    if (normalized.contains("bangalore") || normalized.contains("bengaluru")) return "Sales Rep Bangalore";
    if (normalized.contains("hyderabad")) return "Sales Rep Hyderabad";
    if (normalized.contains("coimbatore")) return "Sales Rep Coimbatore";
    return "Sales Operations";
  }

  private boolean isEmailVerified(String email) {
    return email != null && email.contains("@") && email.contains(".");
  }

  private boolean isPhoneVerified(String phone) {
    return phone != null && phone.matches("\\d{8,15}");
  }
}
