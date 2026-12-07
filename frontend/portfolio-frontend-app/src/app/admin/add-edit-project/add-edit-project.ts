import { Component, inject, signal } from '@angular/core';
import { applyEach, form, FormField, readonly, required } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { DEFAULT_PROJECT_SECTION_TITLES, DEFAULT_PROJECT_SECTION_VISIBILITY, Project, ProjectStatus, ProjectSectionTitles, ProjectSectionVisibility, projectSectionTitles, projectSectionVisibility } from '../../models/project.model';
import { Observable, firstValueFrom } from 'rxjs';
import { normalizeProject, projectMediaUrl } from '../../models/project-media';
import { Api } from '../../services/api';
import { shareReplay } from 'rxjs/operators';
import { ResourceInfo } from '../../models/resource';

type EditableProject = Project & {
  projectEn: boolean;
  status: ProjectStatus;
  sectionTitles: ProjectSectionTitles;
} & ProjectSectionVisibility;

@Component({
  selector: 'app-add-edit-project',
  imports: [FormField],
  templateUrl: './add-edit-project.html',
  styleUrl: './add-edit-project.css',
})
export class AddEditProject 
{
  private pageAction:string|null = "";
  private pageTitle:string|null = "";
  private projectId:string|null="";
  private route = inject(ActivatedRoute)
  private project$!:Observable<Project>;

  private mainProjectImgFile:File | null = null;
  private projectVideoFile:File | null = null;
  private sysFlowImgFile:File | null = null;  
  private initialResourceIds = new Set<string>();
  galleryFiles = signal<File[]>([]);
  isSaving = signal(false);
  saveError = signal('');
  mediaUrl = projectMediaUrl;

  projectModel = signal<EditableProject>(
  {
    sectionTitles: { ...DEFAULT_PROJECT_SECTION_TITLES },
    ...DEFAULT_PROJECT_SECTION_VISIBILITY,
    id:"",
    workFor:"",
    category:"",
    name:"",
    role:"",
    status:"In Dev", // Default for newly created projects
    projectEn:true, // New projects are published by default
    start:"",
    end:"",
    shortDescription:"", //tagline
    longDescription:"", //overview
    problemStatment:"",
    responsibilities:[], //my role
    skills:[], //tech stack
    features:[],
    challenges:[],
    decisions:[],
    codeSnippets:[],
    logUpdates:[],
    futureUpdates:[],

    //resource paths
    liveDemoPath:"",
    liveDemoUrl:"",
    githubUrl:"",
    imageFileInfo: {id:'',path:''},
    videoFileInfo: {id:'',path:''},
    sysFlowDiagramFileInfo: {id:'',path:''},
    galleryImagesInfo:[],
  });

  projectForm = form(this.projectModel, (validationSchema) => 
  {
    // ID should not be edited
    readonly(validationSchema.id);

    // Basic Information
    required(validationSchema.workFor, { message: "Work for is required" });
    required(validationSchema.category, { message: "Category is required" });
    required(validationSchema.name, { message: "Project name is required" });
    required(validationSchema.role, { message: "Role is required" });
    required(validationSchema.status, { message: "Project status is required" });
    required(validationSchema.start, { message: "Start date is required" });
    required(validationSchema.end, { message: "End date is required" });
    required(validationSchema.shortDescription, { message: "Short description is required" });
    required(validationSchema.longDescription, {
      message: "Long description is required",
      when: ({ valueOf }) => valueOf(validationSchema.longDescriptionEn),
    });
    required(validationSchema.problemStatment, {
      message: "Problem statement is required",
      when: ({ valueOf }) => valueOf(validationSchema.problemStatmentEn),
    });

    // Responsibilities / My Role
    applyEach(validationSchema.responsibilities, (responsibility) => {
      required(responsibility, { message: "Responsibility is required", when: ({ valueOf }) => valueOf(validationSchema.responsibilitiesEn) });
    });

    // Skills / Tech Stack
    applyEach(validationSchema.skills, (skill) => {
      required(skill, { message: "Skill is required", when: ({ valueOf }) => valueOf(validationSchema.skillsEn) });
    });

    // Features
    applyEach(validationSchema.features, (feature) => {
      required(feature, { message: "Feature is required", when: ({ valueOf }) => valueOf(validationSchema.featuresEn) });
    });

    // Challenges
    applyEach(validationSchema.challenges, (challenge) => {
      required(challenge, { message: "Challenge is required", when: ({ valueOf }) => valueOf(validationSchema.challengesEn) });
    });

    // Decisions
    applyEach(validationSchema.decisions, (decision) => {
      required(decision, { message: "Decision is required", when: ({ valueOf }) => valueOf(validationSchema.decisionsEn) });
    });

    // Code Snippets
    applyEach(validationSchema.codeSnippets, (snippet) => {
      required(snippet.title, { message: "Code snippet title is required", when: ({ valueOf }) => valueOf(validationSchema.codeSnippetsEn) });
      required(snippet.language, { message: "Code snippet language is required", when: ({ valueOf }) => valueOf(validationSchema.codeSnippetsEn) });
      required(snippet.code, { message: "Code snippet code is required", when: ({ valueOf }) => valueOf(validationSchema.codeSnippetsEn) });
    });

    // Log Updates
    applyEach(validationSchema.logUpdates, (logUpdate) => {
      required(logUpdate, { message: "Log update is required", when: ({ valueOf }) => valueOf(validationSchema.logUpdatesEn) });
    });

    // Future Updates
    applyEach(validationSchema.futureUpdates, (futureUpdate) => {
      required(futureUpdate, { message: "Future update is required", when: ({ valueOf }) => valueOf(validationSchema.futureUpdatesEn) });
    });

    // Resource Paths
    required(validationSchema.imageFileInfo, { message: "Image URL is required" });
    // required(validationSchema.liveDemoPath, { message: "Live demo path is required" });
    // required(validationSchema.liveDemoUrl, { message: "Live demo URL is required" });
    // required(validationSchema.githubUrl, { message: "GitHub URL is required" });
    // required(validationSchema.videoURL, { message: "Video URL is required" });
    // required(validationSchema.sysFlowDiagramPath, { message: "System flow diagram path is required" });

    // Gallery Images
    // applyEach(validationSchema.galleryImages, (galleryImage) => {
    //   required(galleryImage, { message: "Gallery image path is required" });
    // });
  });

  constructor(private apiService:Api, private router:Router){}

  ngOnInit()
  {
    //get id from url
    this.route.paramMap.subscribe(params => 
    {
      this.pageAction = params.get('action');

      if(this.pageAction == "add")
      {
        this.pageTitle = "Add Project";
        console.log("Project "+this.pageAction);

      }
      else if(this.pageAction=="edit")
      {
        this.projectId = params.get('id');

        console.log("Project "+this.pageAction +" page open for id:"+this.projectId);

        this.pageTitle = "Edit Project";

        this.project$ = this.apiService.getProjectById(this.projectId!).pipe(shareReplay(1));

        this.project$.subscribe(
        {
          next:(info)=>
          {
            const project: EditableProject = {
              ...normalizeProject(info),
              // Read from the original API response even if normalizeProject omits status.
              status: this.getSavedProjectStatus(info),
              projectEn: info.projectEn !== false,
              ...projectSectionVisibility(info),
              sectionTitles: projectSectionTitles(info),
            };
            this.projectModel.set(project);
            this.initialResourceIds = this.resourceIds(project);
          }
        })
      }
    });
  }

  //getter ------------------------------------------------------------------------------
  get title()
  {
    return this.pageTitle;

  }

  get mainProjectImgName()
  {
    return this.mainProjectImgFile?.name;
  }

  get projectVideoName()
  {
    return this.projectVideoFile?.name;
  }

  get sysFlowImgName()
  {
    return this.sysFlowImgFile?.name;
  }

  get isEdit()
  {
    if(this.pageAction =="edit") return true;
    else return false;
  }

  //private methods-----------------------------------------------------------------------
  private getSavedProjectStatus(project: Project): ProjectStatus {
    const savedStatus = (project as Project & { status?: string | null }).status;
    // Existing projects without a saved status previously displayed as Live.
    return savedStatus === 'In Dev' || savedStatus === 'Archived' ? savedStatus : 'Live';
  }

  private resourceIds(project: Project): Set<string> {
    return new Set([
      project.imageFileInfo,
      project.videoFileInfo,
      project.sysFlowDiagramFileInfo,
      ...project.galleryImagesInfo,
    ].map(resource => resource.id).filter(id => !!id));
  }

  private async deleteResources(resourceIds: Iterable<string>): Promise<void> {
    const results = await Promise.allSettled(
      Array.from(resourceIds, id => firstValueFrom(this.apiService.deleteFile(id)))
    );
    results.forEach(result => {
      if (result.status === 'rejected') console.warn('Failed to clean up a project resource.', result.reason);
    });
  }

  private addCodeSnippet()
  {
    this.projectModel.update((current) => (
    {
      ...current,
      codeSnippets: [
        ...current.codeSnippets,
        {
          title: "",
          language: "",
          code: ""
        }
      ]
    }));
  }

  private removeCodeSnippet(index:number)
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.codeSnippets.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        codeSnippets: updatedInfo
      };
    }); 
  }

  private addResponsibilities()
  {
    this.projectModel.update((current) => (
    {
      ...current,
      responsibilities: [
        ...current.responsibilities,
        ""
      ]
    }));
  }

  private deleteResponsibilities(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.responsibilities.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        responsibilities: updatedInfo
      };
    });  
  }

  private addSkill(): void {
    this.projectModel.update((current) => ({
      ...current,
      skills: [
        ...current.skills,
        ""
      ]
    }));
  }

  private deleteSkill(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.skills.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        skills: updatedInfo
      };
    });
  }

  private addProjectFeatures(): void {
    this.projectModel.update((current) => ({
      ...current,
      features: [
        ...current.features,
        ""
      ]
    }));
  }

  private deleteProjectFeatures(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.features.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        features: updatedInfo
      };
    });
  }

  private addChallenges(): void {
    this.projectModel.update((current) => ({
      ...current,
      challenges: [
        ...current.challenges,
        ""
      ]
    }));
  }

  private deleteChallenges(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.challenges.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        challenges: updatedInfo
      };
    });
  }

  private addDecisions(): void {
    this.projectModel.update((current) => ({
      ...current,
      decisions: [
        ...current.decisions,
        ""
      ]
    }));
  }

  private deleteDecisions(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.decisions.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        decisions: updatedInfo
      };
    });
  }

  private addLogUpdates(): void {
    this.projectModel.update((current) => ({
      ...current,
      logUpdates: [
        ...current.logUpdates,
        ""
      ]
    }));
  }

  private deleteLogUpdates(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.logUpdates.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        logUpdates: updatedInfo
      };
    });
  }

  private addFutureUpdates(): void {
    this.projectModel.update((current) => ({
      ...current,
      futureUpdates: [
        ...current.futureUpdates,
        ""
      ]
    }));
  }

  private deleteFutureUpdates(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.futureUpdates.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        futureUpdates: updatedInfo
      };
    });
  }

  private deleteProjectInfo(event:Event)
  {
    event.preventDefault();

    if(this.projectId)
    {
      this.apiService.deleteProject(this.projectId).subscribe(
      {
        next:(response)=>
        {
          console.log(response)
          this.router.navigate(['/']);
        },
        error:(error)=>
        {
          console.log(error);
        }
      }
      )
    }

  }

  public cancelEdit() {
    if (!this.isSaving()) this.router.navigate(['/']);
  }

  public async submitProject(event: Event): Promise<void> {
    event.preventDefault();
    if (this.isSaving()) return;
    this.saveError.set('');
    if (!this.projectForm().valid()) {
      this.projectForm().errorSummary().forEach(error => error.fieldTree().markAsTouched());
      this.saveError.set('Please complete the required fields before saving.');
      return;
    }

    const uploads: { field: 'imageFileInfo' | 'videoFileInfo' | 'sysFlowDiagramFileInfo' | 'galleryImagesInfo'; file: File }[] = [];
    if (this.mainProjectImgFile) uploads.push({ field: 'imageFileInfo', file: this.mainProjectImgFile });
    if (this.projectVideoFile) uploads.push({ field: 'videoFileInfo', file: this.projectVideoFile });
    if (this.sysFlowImgFile) uploads.push({ field: 'sysFlowDiagramFileInfo', file: this.sysFlowImgFile });
    uploads.push(...this.galleryFiles().map(file => ({ field: 'galleryImagesInfo' as const, file })));
    if (uploads.reduce((total, upload) => total + upload.file.size, 0) > 200 * 1024 * 1024) {
      this.saveError.set('Select less than 200 MB of files per save. You can add more gallery images in another edit.');
      return;
    }

    this.isSaving.set(true);
    const projectBeforeUpload = this.projectModel();
    const uploadedResources: ResourceInfo[] = [];
    let projectSaved = false;
    try {
      if (uploads.length) {
        const data = new FormData();
        for (const upload of uploads) data.append('files', upload.file, upload.file.name);
        const responses = await firstValueFrom(this.apiService.uploadFiles(data));
        if (responses.length !== uploads.length) throw new Error('The server did not return all uploaded files.');
        this.projectModel.update(current => {
          const updated = { ...current, galleryImagesInfo: [...current.galleryImagesInfo] };
          responses.forEach((response, index) => {
            const resource: ResourceInfo = { id: response.id, path: response.fileUrl };
            uploadedResources.push(resource);
            const field = uploads[index].field;
            if (field === 'galleryImagesInfo') updated.galleryImagesInfo.push(resource);
            else updated[field] = resource;
          });
          return updated;
        });
      }
      this.projectModel.update(current => ({ ...current, sectionTitles: projectSectionTitles(current) }));
      const project = this.projectModel();
      if (this.isEdit) await firstValueFrom(this.apiService.editProjectInfo(this.projectId!, project));
      else await firstValueFrom(this.apiService.addProject(project));
      projectSaved = true;

      const currentResourceIds = this.resourceIds(project);
      await this.deleteResources(
        Array.from(this.initialResourceIds).filter(id => !currentResourceIds.has(id))
      );
      this.initialResourceIds = currentResourceIds;
      this.mainProjectImgFile = this.projectVideoFile = this.sysFlowImgFile = null;
      this.galleryFiles.set([]);
      (event.target as HTMLFormElement).querySelectorAll<HTMLInputElement>('input[type=file]')
        .forEach(input => input.value = '');
      await this.router.navigate(['/']);
    } catch (error: any) {
      if (!projectSaved && uploadedResources.length) {
        await this.deleteResources(uploadedResources.map(resource => resource.id));
        this.projectModel.set(projectBeforeUpload);
      }
      const message = typeof error?.error === 'string' ? error.error : error?.error?.message;
      this.saveError.set(message || error?.message || 'The project could not be saved. Please try again.');
    } finally {
      this.isSaving.set(false);
    }
  }

  private validFile(file: File, video = false): boolean {
    const types = video ? ['video/mp4', 'video/webm', 'video/ogg'] : ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!types.includes(file.type)) {
      this.saveError.set(video ? 'Choose an MP4, WEBM, or OGG video.' : 'Choose JPG, PNG, GIF, or WEBP images.');
      return false;
    }
    if (!file.size || file.size > 100 * 1024 * 1024) {
      this.saveError.set('Each file must contain data and be no larger than 100 MB.');
      return false;
    }
    return true;
  }

  public onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.saveError.set('');
    if (!file) return;
    if (!this.validFile(file, input.id === 'projectVideoName')) {
      input.value = '';
      if (input.id === 'mainProjectImgName') this.mainProjectImgFile = null;
      if (input.id === 'projectVideoName') this.projectVideoFile = null;
      if (input.id === 'sysFlowImgName') this.sysFlowImgFile = null;
      return;
    }
    if (input.id === 'mainProjectImgName') this.mainProjectImgFile = file;
    if (input.id === 'projectVideoName') this.projectVideoFile = file;
    if (input.id === 'sysFlowImgName') this.sysFlowImgFile = file;
  }

  public removeSelectedFile(event: Event): void {
    const id = (event.currentTarget as HTMLButtonElement).id;
    let inputId = '';
    if (id === 'mainProjectImgBtn') { this.mainProjectImgFile = null; inputId = 'mainProjectImgName'; }
    if (id === 'projectVideoBtn') { this.projectVideoFile = null; inputId = 'projectVideoName'; }
    if (id === 'sysFlowImgBtn') { this.sysFlowImgFile = null; inputId = 'sysFlowImgName'; }
    const input = document.getElementById(inputId) as HTMLInputElement | null;
    if (input) input.value = '';
  }

  public removeSavedFile(field: 'imageFileInfo' | 'videoFileInfo' | 'sysFlowDiagramFileInfo'): void {
    // Apply removal with the project save so cancelling leaves the published project intact.
    this.projectModel.update(current => ({ ...current, [field]: { id: '', path: '' } }));
  }

  public deleteProject(event:Event)
  {
     this.deleteProjectInfo(event);
  }
  //
  public addFeature(feature:string)
  {
    switch(feature)
    {
      case "responsibilities": 
        this.addResponsibilities();
        break;

      case "skills": 
        this.addSkill();
        break;

      case "projectFeatures": 
        this.addProjectFeatures();
        break;

      case "challenges": 
        this.addChallenges();
        break;

      case "decisions": 
        this.addDecisions();
        break;

      case "logUpdates": 
        this.addLogUpdates();
        break;

      case "futureUpdates": 
        this.addFutureUpdates();
        break;

      case "codeSnippet": 
        this.addCodeSnippet();
        break;
    }
  }

  public removeFeature(feature:string, index:number)
  {
    switch(feature)
    {
      case "responsibilities": 
        this.deleteResponsibilities(index);
        break;

      case "skills": 
        this.deleteSkill(index);
        break;

      case "projectFeatures": 
        this.deleteProjectFeatures(index);
        break;

      case "challenges": 
        this.deleteChallenges(index);
        break;

      case "decisions": 
        this.deleteDecisions(index);
        break;

      case "logUpdates": 
        this.deleteLogUpdates(index);
        break;

      case "futureUpdates": 
        this.deleteFutureUpdates(index);
        break;

      case "codeSnippet": 
        this.removeCodeSnippet(index);
        break;
    }
  }
  //----------------------------------
  public addToGallery(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    this.saveError.set('');
    if (files.every(file => this.validFile(file))) {
      this.galleryFiles.update(current => [...current, ...files]);
    }
    input.value = '';
  }
  
  public removeGalleryImage(index: number): void {
    this.projectModel.update(current => ({ ...current, galleryImagesInfo: current.galleryImagesInfo.filter((_, i) => i !== index) }));
  }

  public removePendingGalleryImage(index: number): void {
    this.galleryFiles.update(current => current.filter((_, i) => i !== index));
  }

}

