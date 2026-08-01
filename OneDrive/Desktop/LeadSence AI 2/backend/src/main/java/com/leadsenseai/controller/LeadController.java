package com.leadsenseai.controller;

import com.leadsenseai.model.Lead;
import com.leadsenseai.service.LeadService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads")
public class LeadController {

  private final LeadService leadService;

  public LeadController(LeadService leadService) {
    this.leadService = leadService;
  }

  @GetMapping
  public ResponseEntity<List<Lead>> getLeads() {
    return ResponseEntity.ok(leadService.getAllLeads());
  }

  @PostMapping
  public ResponseEntity<Lead> createLead(@RequestBody Lead lead) {
    return ResponseEntity.ok(leadService.createLead(lead));
  }
}
