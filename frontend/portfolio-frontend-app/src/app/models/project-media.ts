import { ENVIRONMENT } from '../../environment/environment';
import { Project } from './project.model';

// Existing projects may still contain the original string-only media fields.
type LegacyProject = Project & {
    imageUrl?: string;
    videoURL?: string;
    sysFlowDiagramPath?: string;
    galleryImages?: string[];
};

export function normalizeProject(project: LegacyProject): Project {
    return {
        ...project,
        imageFileInfo: project.imageFileInfo ?? { id: '', path: project.imageUrl ?? '' },
        videoFileInfo: project.videoFileInfo ?? { id: '', path: project.videoURL ?? '' },
        sysFlowDiagramFileInfo: project.sysFlowDiagramFileInfo ?? { id: '', path: project.sysFlowDiagramPath ?? '' },
        galleryImagesInfo: project.galleryImagesInfo ?? (project.galleryImages ?? []).map(path => ({ id: '', path })),
        codeSnippets: project.codeSnippets ?? [],
    };
}

export function projectMediaUrl(path: string | undefined): string {
    if (!path) return '';
    if (/^\/(images|videos|documents)\//.test(path)) {
        return new URL(path, ENVIRONMENT.apiBaseUrl).href;
    }
    return path;
}
