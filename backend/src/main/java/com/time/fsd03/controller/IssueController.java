package com.time.fsd03.controller;

import com.time.fsd03.dto.CreateIssueRequest;
import com.time.fsd03.dto.UpdateIssueStatusRequest;
import com.time.fsd03.model.Issue;
import com.time.fsd03.model.IssueStatus;
import com.time.fsd03.model.User;
import com.time.fsd03.service.AuthService;
import com.time.fsd03.service.IssueService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/issues")
public class IssueController {

    private final IssueService issueService;
    private final AuthService authService;

    public IssueController(IssueService issueService, AuthService authService) {
        this.issueService = issueService;
        this.authService = authService;
    }

    @PostMapping
    public ResponseEntity<Issue> createIssue(
            @Valid @RequestBody CreateIssueRequest request,
            Authentication authentication) {
        User creator = authService.getCurrentUser(authentication.getName());
        Issue created = issueService.createIssue(request, creator);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/my")
    public ResponseEntity<List<Issue>> getMyIssues(
            @RequestParam(required = false) IssueStatus status,
            Authentication authentication) {
        User currentUser = authService.getCurrentUser(authentication.getName());
        return ResponseEntity.ok(issueService.getMyIssues(currentUser, status));
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Issue>> getAllIssues(
            @RequestParam(required = false) IssueStatus status) {
        return ResponseEntity.ok(issueService.getAllIssues(status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Issue> getIssueById(
            @PathVariable String id,
            Authentication authentication) {
        User currentUser = authService.getCurrentUser(authentication.getName());
        return ResponseEntity.ok(issueService.getIssueById(id, currentUser));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Issue> updateStatus(
            @PathVariable String id,
            @Valid @RequestBody UpdateIssueStatusRequest request,
            Authentication authentication) {
        User admin = authService.getCurrentUser(authentication.getName());
        return ResponseEntity.ok(issueService.updateIssueStatus(id, request, admin));
    }
}
