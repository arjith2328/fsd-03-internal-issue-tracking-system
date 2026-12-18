package com.time.fsd03;

import com.time.fsd03.model.IssueStatus;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class IssueStatusTest {

    @Test
    void validForwardTransitionsShouldSucceed() {
        assertTrue(IssueStatus.OPEN.canTransitionTo(IssueStatus.IN_PROGRESS));
        assertTrue(IssueStatus.IN_PROGRESS.canTransitionTo(IssueStatus.RESOLVED));
    }

    @Test
    void skippingOrRevertingTransitionsShouldFail() {
        // Skipping step
        assertFalse(IssueStatus.OPEN.canTransitionTo(IssueStatus.RESOLVED));
        // Reverting
        assertFalse(IssueStatus.IN_PROGRESS.canTransitionTo(IssueStatus.OPEN));
        assertFalse(IssueStatus.RESOLVED.canTransitionTo(IssueStatus.IN_PROGRESS));
        assertFalse(IssueStatus.RESOLVED.canTransitionTo(IssueStatus.OPEN));
        // Self-transition
        assertFalse(IssueStatus.OPEN.canTransitionTo(IssueStatus.OPEN));
        assertFalse(IssueStatus.IN_PROGRESS.canTransitionTo(IssueStatus.IN_PROGRESS));
        assertFalse(IssueStatus.RESOLVED.canTransitionTo(IssueStatus.RESOLVED));
    }
}
