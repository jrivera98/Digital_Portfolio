import { Component, inject, signal } from '@angular/core';
import { Project, ProjectStatus, ProjectSectionVisibility, projectSectionVisibility, projectSectionTitles, isProjectVisible } from '../../models/project.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LiveDemo } from './live-demo/live-demo';
import { Observable, shareReplay } from 'rxjs';
import { Api } from '../../services/api';
import { normalizeProject, projectMediaUrl } from '../../models/project-media';
import { NgClass } from '@angular/common';
import { AuthService } from '../../security/auth.service';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, LiveDemo, NgClass],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail {
  mediaUrl = projectMediaUrl;

  get sectionTitles() {
    return projectSectionTitles(this.selectedProject!);
  }

  private projectId: string | null = '';
  private projectCategory: string | null = '';
  private isLandscape = signal(false);
  private route = inject(ActivatedRoute);
  private selected$!: Observable<Project>;
  private selectedProject?: Project;
  private isProjectLoaded = signal(false);
  private activeGalleryIndex = signal(0);

  constructor(private projectService: Api, private authService: AuthService) {}

  ngOnInit(): void {
    this.isProjectLoaded.set(false);

    this.route.paramMap.subscribe(params => {
      this.projectCategory = params.get('Category');
      this.projectId = params.get('id');
    });

    this.selected$ = this.projectService.getProjectById(this.projectId!).pipe(
      shareReplay(1)
    );

    this.selected$.subscribe({
      next: selection => {
        // Preserve the status from the server even if normalization omits unknown fields.
        // Older records without a status previously appeared as Live.
        this.selectedProject = {
          ...normalizeProject(selection),
          ...projectSectionVisibility(selection),
          status: selection.status === 'In Dev' || selection.status === 'Archived' ? selection.status : 'Live',
          projectEn: isProjectVisible(selection),
        };
        this.activeGalleryIndex.set(0);
        this.isArchitectureLandscape();
        this.isProjectLoaded.set(true);
      },
      error: error => {
        console.error('Failed to load project details', error);
        this.selectedProject = undefined;
        this.isProjectLoaded.set(true);
      }
    });
  }

  ngAfterViewInit(): void {
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // Private methods -----------------------------------------------------
  private isArchitectureLandscape(): void {
    const imagePath = this.selectedProject?.sysFlowDiagramFileInfo?.path;

    if (!imagePath) {
      this.isLandscape.set(false);
      return;
    }

    const img = new Image();
    img.onload = () => {
      this.isLandscape.set(img.naturalWidth > img.naturalHeight);
    };
    img.onerror = () => {
      this.isLandscape.set(false);
    };
    img.src = this.mediaUrl(imagePath);
  }

  // Getters -------------------------------------------------------------
  get getisLandscape(): boolean {
    return this.isLandscape();
  }

  get isVideoDemoAvailable(): boolean {
    return !!this.selectedProject?.videoFileInfo?.path;
  }

  get getProjectDetailInfo(): Project | undefined {
    return this.selectedProject;
  }

  /** Older JSON records without a status retain the previous Live appearance. */
  get projectStatus(): ProjectStatus {
    return this.selectedProject?.status === 'In Dev' || this.selectedProject?.status === 'Archived'
      ? this.selectedProject.status
      : 'Live';
  }

  /** Admins can inspect hidden projects; visitors cannot. */
  get projectVisible(): boolean {
    return !!this.selectedProject && (isProjectVisible(this.selectedProject) || this.authService.isAdmin());
  }

  get isAdminPreview(): boolean {
    return !!this.selectedProject && !isProjectVisible(this.selectedProject) && this.authService.isAdmin();
  }

  /** A missing flag on a legacy JSON project means the section is visible. */
  isSectionEnabled(section: keyof ProjectSectionVisibility): boolean {
    return this.selectedProject?.[section] !== false;
  }

  get shouldStackLogsandPlans(): boolean {
    if (!this.selectedProject) return false;

    const logUpdates = this.isSectionEnabled('logUpdatesEn') ? (this.selectedProject.logUpdates || []) : [];
    const futureUpdates = this.isSectionEnabled('futureUpdatesEn') ? (this.selectedProject.futureUpdates || []) : [];
    const totItems = logUpdates.length + futureUpdates.length;
    const totTextLength = logUpdates.join(' ').length + futureUpdates.join(' ').length;

    return totItems > 10 || totTextLength > 650;
  }

  get codeSnippets() {
    return this.selectedProject?.codeSnippets;
  }

  get checkProjectLoaded() {
    return this.isProjectLoaded;
  }

  // Public methods ------------------------------------------------------
  previousGalleryImage(): void {
    const images = this.selectedProject?.galleryImagesInfo;
    if (!images || images.length <= 1) return;

    this.activeGalleryIndex.update(currentIndex =>
      currentIndex === 0 ? images.length - 1 : currentIndex - 1
    );
  }

  nextGalleryImage(): void {
    const images = this.selectedProject?.galleryImagesInfo;
    if (!images || images.length <= 1) return;

    this.activeGalleryIndex.update(currentIndex =>
      currentIndex === images.length - 1 ? 0 : currentIndex + 1
    );
  }

  getGalleryCardClass(index: number): string {
    const images = this.selectedProject?.galleryImagesInfo;
    if (!images || images.length === 0) return 'gallery-card-hidden';

    const total = images.length;
    const activeIndex = this.activeGalleryIndex();
    let offset = index - activeIndex;

    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    if (offset === 0) return 'gallery-card-active';
    if (offset === -1) return 'gallery-card-left';
    if (offset === 1) return 'gallery-card-right';
    if (offset === -2) return 'gallery-card-far-left';
    if (offset === 2) return 'gallery-card-far-right';

    return 'gallery-card-hidden';
  }
}