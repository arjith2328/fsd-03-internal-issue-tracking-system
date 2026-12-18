package com.time.fsd03.model;

public enum IssueStatus {
    OPEN,
    IN_PROGRESS,
    RESOLVED;

    /**
     * Strict forward-only workflow:
     * OPEN -> IN_PROGRESS -> RESOLVED
     * No skipping steps, no reverting, no self-transition.
     */
    public boolean canTransitionTo(IssueStatus target) {
        if (target == null) {
            return false;
        }
        return switch (this) {
            case OPEN -> target == IN_PROGRESS;
            case IN_PROGRESS -> target == RESOLVED;
            case RESOLVED -> false;
        };
    }

    public IssueStatus nextStatus() {
        return switch (this) {
            case OPEN -> IN_PROGRESS;
            case IN_PROGRESS -> RESOLVED;
            case RESOLVED -> null;
        };
    }
}
