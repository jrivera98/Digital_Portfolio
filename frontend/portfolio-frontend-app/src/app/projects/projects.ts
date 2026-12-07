import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { Project, isProjectVisible as isProjectEnabled } from '../models/project.model';
import { Api } from '../services/api';
import { AuthService } from '../security/auth.service';

interface FilterSchema {
  searchText: string;
}

/** Public visitors see published projects only; admins see all saved projects. */
@Component({
  selector: 'app-projects',
  imports: [FormField, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  private readonly projectsService = inject(Api);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  /** Never remove unpublished projects from this source collection. */
  projectList: Project[] = [];
  private readonly projectRecords = signal<Project[]>([]);
  private readonly selectedCategories = signal<string[]>([]);
  isProjectsLoaded = signal(false);
  loadError = signal('');

  private pgheaderImgPath = 'assets/projects/title_image.png';
  private isProjectedSelected = false;
  selectedProject = signal<Project | null>(null);

  searchModel = signal<FilterSchema>({ searchText: '' });
  searchForm = form(this.searchModel);

  /** This is an Angular signal in the existing AuthService. */
  get canEdit() {
    return this.authService.isAdmin;
  }

  /** Recomputes as soon as login/admin state changes. */
  private readonly viewerProjects = computed(() => {
    const all = this.projectRecords();
    return this.canEdit() ? all : all.filter(isProjectEnabled);
  });

  private readonly availableCategories = computed(() =>
    Array.from(
      new Set(
        this.viewerProjects()
          .map(project => project.category?.trim().toLowerCase())
          .filter((name): name is string => !!name)
      )
    )
  );

  private readonly filteredProjectRecords = computed(() => {
    const categories = this.selectedCategories();
    const allowedCategories = this.availableCategories();
    const activeCategories = categories.filter(category => allowedCategories.includes(category));
    const search = this.searchModel().searchText.trim().toLowerCase();

    return this.viewerProjects().filter(project => {
      const category = project.category?.trim().toLowerCase() ?? '';
      if (activeCategories.length && !activeCategories.includes(category)) return false;
      if (!search) return true;

      return [
        project.category,
        project.name,
        project.role,
        project.workFor,
        project.shortDescription,
        ...(project.skills ?? []),
      ].some(value => (value ?? '').toLowerCase().includes(search));
    });
  });

  ngOnInit(): void {
    this.isProjectsLoaded.set(false);
    this.projectsService.getAllProjectsItems().subscribe({
      next: (projects: Project[]) => {
        // Keep all projects returned by the API. An administrator needs hidden
        // projects in this list to open their editor and republish them.
        this.projectList = [...projects];
        this.projectRecords.set([...projects]);
        this.isProjectsLoaded.set(true);
      },
      error: error => {
        console.error('Failed to load projects:', error);
        this.loadError.set('Projects could not be loaded.');
        this.isProjectsLoaded.set(true);
      },
    });
  }

  get getFilteredProjects(): Project[] {
    return this.filteredProjectRecords();
  }

  get projectCategories(): string[] {
    return this.availableCategories();
  }

  get projectFilterBtnCount(): number {
    return this.projectCategories.length + 1;
  }

  get headerImage(): string {
    return this.pgheaderImgPath;
  }

  get getSelectedProject() {
    return this.selectedProject;
  }

  get checkProjectsLoaded() {
    return this.isProjectsLoaded;
  }

  isProjectVisible(project: Project): boolean {
    return isProjectEnabled(project);
  }

  isProjectSelected(): boolean {
    return this.isProjectedSelected;
  }

  onProjectSelection(project: Project): void {
    this.isProjectedSelected = true;
    this.selectedProject.set(project);
  }

  /** Index 0 means All; indices 1+ refer to displayed categories. */
  isFilterActive(index: number): boolean {
    if (index === 0) return this.selectedCategories().length === 0;
    const category = this.projectCategories[index - 1];
    return !!category && this.selectedCategories().includes(category);
  }

  updateFilterToggle(index: number): void {
    if (index === 0) {
      this.selectedCategories.set([]);
      return;
    }

    const category = this.projectCategories[index - 1];
    if (!category) return;

    this.selectedCategories.update(current =>
      current.includes(category)
        ? current.filter(value => value !== category)
        : [...current, category]
    );
  }

  onSearch(event: Event): void {
    event.preventDefault();
    // Search is reactive through the Signal Form and filteredProjectRecords.
  }

  /** Retained for callers using the previous method signature. */
  filteredResults(_textList: string[]): void {
    // Filtering now derives directly from the selected filters and search input.
  }

  onProjectEdit(id: string): void {
    void this.router.navigate(['admin/edit/project/' + id]);
  }
}
