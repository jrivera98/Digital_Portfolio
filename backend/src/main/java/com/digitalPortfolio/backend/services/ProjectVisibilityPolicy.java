package com.digitalPortfolio.backend.services;

import java.util.Collection;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import com.digitalPortfolio.backend.models.ProjectInfo;

/**
 * Publication policy for JSON-backed projects.
 * Apply to BOTH public list endpoints and public detail endpoints.
 * Admin-only edit endpoints must continue accessing the unfiltered records.
 */
@Component
public class ProjectVisibilityPolicy {

    public boolean isAdmin(Authentication authentication) {
        return authentication != null
            && authentication.isAuthenticated()
            && authentication.getAuthorities().stream().anyMatch(authority ->
                "ROLE_ADMIN".equals(authority.getAuthority()) ||
                "ADMIN".equals(authority.getAuthority())
            );
    }

    public List<ProjectInfo> visibleProjects(
        Collection<ProjectInfo> allProjects,
        Authentication authentication
    ) {
        if (isAdmin(authentication)) {
            return List.copyOf(allProjects);
        }
        return allProjects.stream()
            .filter(ProjectInfo::isProjectEn)
            .toList();
    }

    public ProjectInfo requireVisible(
        ProjectInfo project,
        Authentication authentication
    ) {
        if (project == null || (!project.isProjectEn() && !isAdmin(authentication))) {
            // A hidden project should not be distinguishable from a missing id.
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found");
        }
        return project;
    }
}
