package com.time.fsd03.service;

import com.time.fsd03.dto.CreateIssueRequest;
import com.time.fsd03.dto.UpdateIssueStatusRequest;
import com.time.fsd03.exception.InvalidStatusTransitionException;
import com.time.fsd03.exception.ResourceNotFoundException;
import com.time.fsd03.model.Issue;
import com.time.fsd03.model.IssueStatus;
import com.time.fsd03.model.Role;
import com.time.fsd03.model.StatusHistoryEntry;
import com.time.fsd03.model.User;
import com.time.fsd03.repository.IssueRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class IssueService {

    private final IssueRepository issueRepository;

    public IssueService(IssueRepository issueRepository) {
        this.issueRepository = issueRepository;
    }

    public Issue createIssue(CreateIssueRequest request, User creator) {
        Issue issue = new Issue();
        issue.setTitle(request.getTitle().trim());
        issue.setDescription(request.getDescription().trim());
        issue.setCategory(request.getCategory().trim());
        issue.setPriority(request.getPriority());
        issue.setStatus(IssueStatus.OPEN);
        issue.setCreatedById(creator.getId());
        issue.setCreatedByName(creator.getFullName());
        issue.setCreatedByEmail(creator.getEmail());

        issue.getStatusHistory().add(new StatusHistoryEntry(
                null,
                IssueStatus.OPEN,
                creator.getEmail(),
                creator.getFullName(),
                "Issue created",
                Instant.now()
        ));

        return issueRepository.save(issue);
    }

    public List<Issue> getMyIssues(User currentUser, IssueStatus statusFilter) {
        if (statusFilter != null) {
            return issueRepository.findByCreatedByIdAndStatusOrderByCreatedAtDesc(
                    currentUser.getId(), statusFilter);
        }
        return issueRepository.findByCreatedByIdOrderByCreatedAtDesc(currentUser.getId());
    }

    public List<Issue> getAllIssues(IssueStatus statusFilter) {
        if (statusFilter != null) {
            return issueRepository.findByStatusOrderByCreatedAtDesc(statusFilter);
        }
        return issueRepository.findAllByOrderByCreatedAtDesc();
    }

    public Issue getIssueById(String issueId, User currentUser) {
        Issue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + issueId));

        if (currentUser.getRole() != Role.ADMIN && !issue.getCreatedById().equals(currentUser.getId())) {
            throw new AccessDeniedException("You are not authorized to view another employee's issue.");
        }
        return issue;
    }

    public Issue updateIssueStatus(String issueId, UpdateIssueStatusRequest request, User admin) {
        if (admin.getRole() != Role.ADMIN) {
            throw new AccessDeniedException("Only admins can update issue statuses.");
        }

        Issue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + issueId));

        IssueStatus current = issue.getStatus();
        IssueStatus target = request.getStatus();

        if (!current.canTransitionTo(target)) {
            IssueStatus allowedNext = current.nextStatus();
            String msg = allowedNext != null
                    ? String.format("Invalid transition from %s to %s. Only %s -> %s is allowed.",
                        current, target, current, allowedNext)
                    : String.format("Issue is already %s. No further status changes are allowed.", current);
            throw new InvalidStatusTransitionException(msg);
        }

        issue.setStatus(target);
        issue.getStatusHistory().add(new StatusHistoryEntry(
                current,
                target,
                admin.getEmail(),
                admin.getFullName(),
                request.getNote() != null && !request.getNote().isBlank()
                        ? request.getNote().trim()
                        : "Status updated to " + target,
                Instant.now()
        ));

        return issueRepository.save(issue);
    }
}
