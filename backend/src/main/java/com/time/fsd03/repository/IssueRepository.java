package com.time.fsd03.repository;

import com.time.fsd03.model.Issue;
import com.time.fsd03.model.IssueStatus;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface IssueRepository extends MongoRepository<Issue, String> {
    List<Issue> findByCreatedByIdOrderByCreatedAtDesc(String createdById);
    List<Issue> findByCreatedByIdAndStatusOrderByCreatedAtDesc(String createdById, IssueStatus status);
    List<Issue> findAllByOrderByCreatedAtDesc();
    List<Issue> findByStatusOrderByCreatedAtDesc(IssueStatus status);
}
