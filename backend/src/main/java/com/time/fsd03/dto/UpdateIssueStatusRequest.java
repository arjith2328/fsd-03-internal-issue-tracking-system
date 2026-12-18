package com.time.fsd03.dto;

import com.time.fsd03.model.IssueStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class UpdateIssueStatusRequest {

    @NotNull(message = "Target status is required")
    private IssueStatus status;

    @Size(max = 500, message = "Note must be 500 characters or fewer")
    private String note;

    public IssueStatus getStatus() { return status; }
    public void setStatus(IssueStatus status) { this.status = status; }

    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
}
