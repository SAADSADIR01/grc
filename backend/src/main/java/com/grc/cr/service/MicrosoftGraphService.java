package com.grc.cr.service;

import com.grc.cr.dto.GraphEventRequest;
import com.grc.cr.dto.GraphEventResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Facade conservée pour compatibilité.
 * Délègue toutes les opérations à OutlookCalendarService.
 */
@Service
@Slf4j
public class MicrosoftGraphService {

    private final OutlookCalendarService delegate;

    public MicrosoftGraphService(OutlookCalendarService delegate) {
        this.delegate = delegate;
    }

    public GraphEventResponse createEvent(String userId, GraphEventRequest req) {
        req.setUserEmail(userId);
        return delegate.createEvent(req);
    }

    public void deleteEvent(String userId, String eventId) {
        delegate.deleteEvent(eventId, userId);
    }

    public GraphEventResponse updateEvent(String userId, String eventId, GraphEventRequest req) {
        req.setUserEmail(userId);
        return delegate.updateEvent(eventId, req);
    }

    public List<GraphEventResponse> listEvents(String userId, int daysAhead) {
        return delegate.listEvents(userId, daysAhead);
    }
}
