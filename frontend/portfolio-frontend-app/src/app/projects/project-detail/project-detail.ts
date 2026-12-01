import { Component, inject,AfterViewInit, input, output, signal } from '@angular/core';
import { Project } from '../../models/project.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProjectsInfo } from '../../../assets/data/info';
import { resolve } from '@angular/compiler-cli';
import sizeOf from 'image-size';
import { convertToObject } from 'typescript';
import { LiveDemo } from './live-demo/live-demo';
import { Observable, shareReplay } from 'rxjs';
import { Api } from '../../services/api';
import { normalizeExtraEntryPoints } from '@angular-devkit/build-angular/src/tools/webpack/utils/helpers';
import { NgClass } from '@angular/common';

interface ImgDimensions{
  height:number;
  width:number;
  type?: string;
}

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink,LiveDemo,NgClass],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail {

  //signals
  // projectDetailInfo = input.required<Project>();
  private projectId:string|null = "";
  private projectCategory:string|null = "";
  private isLandscape:boolean = false;
  private route = inject(ActivatedRoute);
  private selected$!:Observable<Project>;
  private selectedProject?:Project;
  private isProjectLoaded = signal(false);
  private activeGalleryIndex = signal(0);

  testPro = "assets/projects/pro.png"
  testLand = "assets/projects/process.png"

  private allProjects = ProjectsInfo;
  // project: any;

  // private setProjectDetailInfo()
  // {
  //   //return project value not the signal
  //   // return this.projectDetailInfo();

  //   //return this.users.find((user)=>user.id ===this.selectedId)!;

  //   let currentProjectGroup = this.allProjects.find((projectGroup)=>projectGroup.projectCategory === this.projectCategory)!; 

  //   this.selectedProject = currentProjectGroup.projects.find((project)=> project.id === this.projectId);
  // }

  constructor(private projectService:Api){};

  ngOnInit()
  {
    console.log("detail page open!");
    // console.log(this.projectDetailInfo());

    this.isProjectLoaded.set(false);


    //get id from url
    this.route.paramMap.subscribe(params => 
    {
      this.projectCategory = params.get('Category');
      this.projectId = params.get('id');
      //this.projectId = this.route.snapshot.paramMap.get('id');
    });

    console.log(this.projectCategory);
    console.log(this.projectId);

    // this.setProjectDetailInfo();
    //set selected project details
    // this.selectedProject =
    this.selected$ = this.projectService.getProjectById(this.projectId!).pipe(shareReplay(1));
    
    this.selected$.subscribe(
    {
      next: (selection)=>
      {
        console.log("selection");
        console.log(selection);

        this.selectedProject ={...selection};

        console.log(this.selectedProject);

        this.isProjectLoaded.set(true);
      }
    });

    // this.isArchitectureLandscape();
    this.isArchitectureLandscape();

  }
  // export class ProjectDetail implements AfterViewInit {
  // constructor(private route: ActivatedRoute) {}

  ngAfterViewInit() 
  {
  
    this.route.fragment.subscribe(fragment => 
    {
      if (fragment) 
      {
          // Scroll to the element smoothly
          document.getElementById(fragment)
            ?.scrollIntoView({ behavior: 'smooth' });
      } 
      else 
      {
          // No fragment → start at top
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

// private methods----------------------------------------------------------------------
  private isArchitectureLandscape(): void 
  {
    const imagePath = this.selectedProject?.sysFlowDiagramFileInfo;

    console.log('selected project:', this.selectedProject);
    console.log('image path:', imagePath);

    // if (!imagePath || imagePath.trim() === '') 
    if (imagePath?.path== '') 
    {
      console.warn('No architecture image path found.');
      this.isLandscape = false;
      return;
    }

    const img = new Image();

    img.onload = () => {
      console.log('IMAGE LOADED');
      console.log('Width:', img.naturalWidth);
      console.log('Height:', img.naturalHeight);

      this.isLandscape = img.naturalWidth > img.naturalHeight;
    };

    img.onerror = (error) => {
      console.error('IMAGE FAILED TO LOAD:', imagePath);
      console.error(error);
      this.isLandscape = false;
    };

    if (imagePath?.path != undefined)
    {
      img.src = imagePath.path;
      console.log('image src set to:', img.src);

    }
  }

  //getter ----------------------------------------------------------------------------
  get getisLandscape ():boolean
  {

    // this.isLandscape = true;
    // this.isLandscape = false;

    console.log("getisLandscape"+this.isLandscape)
    return this.isLandscape;
  }

  get isVideoDemoAvailable():boolean
  {
    const videoDemoPath = this.selectedProject?.videoFileInfo?.path;

    if (!videoDemoPath) return false;
    else return true;
  }

  get getProjectDetailInfo()
  {
     return this.selectedProject;
  }

  get shouldStackLogsandPlans():boolean
  {
    if (!this.getProjectDetailInfo) 
    {
      return false;
    }

    const logUpdates = this.getProjectDetailInfo.logUpdates || [];
    const futureUpdates = this.getProjectDetailInfo.futureUpdates || [];

    const totItems = logUpdates.length + futureUpdates.length;

    const totTextLength = logUpdates.join(' ').length + futureUpdates.join(' ').length;

    return totItems > 10 || totTextLength > 650;
  }

  get codeSnippets()
  {
    // const codeSnippets = this.selectedProject?.codeSnippets;

    return this.selectedProject?.codeSnippets;
  }

  get checkProjectLoaded()
  {
    return this.isProjectLoaded;
  }

  //public methods -------------------------------------------------------

  previousGalleryImage(): void 
  {
    const images = this.selectedProject?.imageFileInfo.path;

    if (!images || images.length <= 1) return;

    this.activeGalleryIndex.update((currentIndex) =>
      currentIndex === 0 ? images.length - 1 : currentIndex - 1
    );
  }

  nextGalleryImage(): void 
  {
    const images = this.selectedProject?.imageFileInfo.path;

    if (!images || images.length <= 1) return;

    this.activeGalleryIndex.update((currentIndex) =>
      currentIndex === images.length - 1 ? 0 : currentIndex + 1
    );
  }

  getGalleryCardClass(index: number): string 
  {
    const images = this.selectedProject?.imageFileInfo.path;

    if (!images || images.length === 0) {
      return 'gallery-card-hidden';
    }

    const total = images.length;
    const activeIndex = this.activeGalleryIndex();

    let offset = index - activeIndex;

    // Wrap the offset so the carousel loops cleanly
    if (offset > total / 2) {
      offset -= total;
    }

    if (offset < -total / 2) {
      offset += total;
    }

    if (offset === 0) return 'gallery-card-active';
    if (offset === -1) return 'gallery-card-left';
    if (offset === 1) return 'gallery-card-right';
    if (offset === -2) return 'gallery-card-far-left';
    if (offset === 2) return 'gallery-card-far-right';

    return 'gallery-card-hidden';
  }

}
