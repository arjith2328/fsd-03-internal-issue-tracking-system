package com.time.fsd03.model;

import java.time.Instant;

public class StatusHistoryEntry {

    private IssueStatus fromStatus;
    private IssueStatus toStatus;
    private String changedByEmail;
    private String changedByName;
    private String note;
    private Instant changedAt;

    public StatusHistoryEntry() {}

    public StatusHistoryEntry(IssueStatus fromStatus, IssueStatus toStatus,
                              String changedByEmail, String changedByName,
                              String note, Instant changedAt) {
        this.fromStatus = fromStatus;
        this.toStatus = toStatus;
        this.changedByEmail = changedByEmail;
        this.changedByName = changedByName;
        this.note = note;
        this.changedAt = changedAt;
    }

    public IssueStatus getFromStatus() { return fromStatus; }
    public void setFromStatus(IssueStatus fromStatus) { this.fromStatus = fromStatus; }

    public IssueStatus getToStatus() { return toStatus; }
    public void setToStatus(IssueStatus toStatus) { this.toStatus = toStatus; }

    public String getChangedByEmail() { return changedByEmail; }
    public void setChangedByEmail(String changedByEmail) { this.changedByEmail = changedByEmail; }

    public String getChangedByName() { return changedByName; }
    public void setChangedByName(String changedByName) { this.changedByName = changedByName; }

    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }

    public Instant getChangedAt() { return changedAt; }
    public void setChangedAt(Instant changedAt) { this.changedAt = changedAt; }
}
