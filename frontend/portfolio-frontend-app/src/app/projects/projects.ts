import { Component,signal, output, DestroyRef, inject, computed } from '@angular/core';
import { projectMediaUrl } from '../models/project-media';
import { Project } from '../models/project.model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { debounceTime,distinctUntilChanged, map, Observable, shareReplay  } from 'rxjs';
import { Router, RouterLink } from "@angular/router";
import { Api } from '../services/api';
import { AuthService } from '../security/auth.service';

interface btnFilterSchema
{
  id:number;
  name:string;
  active:boolean
}

interface filterSchema
{
  searchText:string;
  // projectType:Array<string> 
}
@Component({
  selector: 'app-projects',
  imports: [FormField, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects 
{
  mediaUrl = projectMediaUrl;

  private projectInfoList$!: Observable<Project[]>;
  projectList:Project[] = [];
  categoryList:Array<string> = [];
  private pgheaderImgPath = "assets/projects/title_image.png";
  private isProjectedSelected:boolean = false;
  filteredProjects:Array<Project>=[];
  projectFilterBtnCount:number = 0;
  private destroyRef = inject(DestroyRef);

  isProjectsLoaded = signal(false);

  activeProjectFilters:Array<btnFilterSchema>=[
  {
    id: 0,
    name: 'all',
    active: true
  }];


  searchModel = signal<filterSchema>({
    searchText:""
    // projectType:[]

  });
  searchForm = form(this.searchModel);

  searchText = computed(() => this.searchModel().searchText);

  searchSub = toObservable(this.searchText).pipe(
    debounceTime(300),
    distinctUntilChanged(),
    takeUntilDestroyed(this.destroyRef)
  ).subscribe(value => 
    {
      console.log('debounced search:', value);

      // call your filter/search method here
      this.filteredResults([value]);
    });

  selectedProject = signal<Project>(
  {
    id: "",
    workFor: "",
    category: "",
    name: "",
    role: "",
    start: "",
    end: "",
    shortDescription: "",
    longDescription: "",
    problemStatment: "",
    responsibilities: [],
    skills: [],
    features: [],
    challenges: [],
    decisions: [],
    codeSnippets: [],
    logUpdates: [],
    futureUpdates: [],

    // resource paths
    liveDemoPath: "",
    liveDemoUrl: "",
    githubUrl: "",
    imageFileInfo: {
      "id":"",
    "path":""
    },
    videoFileInfo: {
      "id":"",
    "path":""
    },
    sysFlowDiagramFileInfo:  {
      "id":"",
    "path":""
    },
    galleryImagesInfo:[]
  });

  constructor(private projectsService: Api, private authService:AuthService,private router:Router){}
  
  ngOnInit()
  {
    //get projects from backend
    this.projectInfoList$ = this.projectsService.getAllProjectsItems();//.pipe(shareReplay(1));

    this.isProjectsLoaded.set(false);
    console.log("isProjectsLoaded:"+ this.isProjectsLoaded);

    //get all unqic project categories
    // this.projectCategoryList$ = this.projectInfoList$.pipe(map((projects) =>
    //   Array.from( new Set(
    //     projects
    //       .map((project) => project.category?.trim())
    //       .filter((category): category is string => !!category))
    //   )),shareReplay(1));

    //display all projects
    // this.projectList = [];
    // for (const [index,categoryGroup] of this.projectInfoList$.entries())
    // {
      
    //   let projectCategory = categoryGroup.projectCategory.toLowerCase().toString();
    //   //console.log("projectCategory:"+projectCategory);

    //   this.activeProjectFilters.push(
    //   {
    //     id:index+1,
    //     name:projectCategory,
    //     active:false          
    //   });

    //   for (const project of categoryGroup.projects)
    //   {
    //     const prj: Project = 
    //     {
    //     ...project
    //     };

    //     // console.log(prj);

    //     this.projectList.push(prj);
    //   }
    // }

    // for (const [index,categoryGroup] of this.projectInfoList$.entries())
    //------
    // this.projectCategoryList$.forEach((categoryGroups)=>
    // {
    //   categoryGroups.forEach((category:string,index: number)=>
    //   {
    //     let projectCategory = category.toLowerCase().toString();
    //     this.categoryList.push(projectCategory);
    //     // console.log("projectCategory:"+projectCategory);

    //     this.activeProjectFilters.push(
    //     {
    //       id:index+1,
    //       name:projectCategory,
    //       active:false          
    //     });

    //     // for (const project of categoryGroup.projects)
    //     // {
    //     //   const prj: Project = 
    //     //   {
    //     //   ...project
    //     //   };

    //     //   // console.log(prj);

    //     //   this.projectList.push(prj);
    //     // }
    //   })

    //   this.projectFilterBtnCount = this.activeProjectFilters.length;
    //   console.log("projectFilterBtnCount:"+this.projectFilterBtnCount);

    //   // this.activeProjectFilters.forEach(i=>
    //   // {
    //   //   console.log(i.name+":"+i.active);
    //   // })

    //   console.log("activeProjectFilters:");   
    //   console.log(this.activeProjectFilters); 
    // });

    // this.projectInfoList$.forEach((projectInfoList)=>
    // {
    //   projectInfoList.forEach((project)=>
    //   {
    //     // console.log("project");
    //     // console.log(project);
    //     this.projectList.push(project);
    //   })

    //    this.filteredResults(['all']);
    // }); 

    // subscribe once to fill your regular class arrays
    this.projectInfoList$.subscribe(
    {
      next: (projects) => 
      {
        console.log("projects from backend:");
        console.log(projects);
      
        //fill full project list
        this.projectList = [...projects];

        console.log("projects from projectList:");
        console.log(this.projectList);

        //get unique categories
        const uniqueCategories = Array.from(
          new Set(
            projects
              .map((project) => project.category?.trim())
              .filter((category): category is string => !!category)
          )
        );

        this.categoryList = uniqueCategories.map((category) => category.toLowerCase());

        //add category filters
        this.activeProjectFilters = [
        {
          id: 0,
          name: 'all',
          active: true
        },
          ...this.categoryList.map((category, index) => (
          {
            id: index + 1,
            name: category,
            active: false
          }))
        ];

        this.projectFilterBtnCount = this.activeProjectFilters.length;

        // console.log("categoryList:");
        // console.log(this.categoryList);

        // console.log("activeProjectFilters:");
        // console.log(this.activeProjectFilters);

        // console.log("projectFilterBtnCount:");
        // console.log(this.projectFilterBtnCount);

        // console.log("projectList:");
        // console.log(this.projectList);

        //now that projectList is filled, apply default filter
        this.filteredResults(["all"]);

        // this.updateFilterToggle(0);

        this.isProjectsLoaded.set(true);
        console.log("isProjectsLoaded:"+ this.isProjectsLoaded);


        console.log('filteredProjects after load:', this.filteredProjects);
      },
      error: (error) => 
      {
        console.error("Failed to load project info", error);
      }
    });
  }

//getter---------------------------------------------------------------------------------------
  
  get getFilteredProjects()
  {
    // return this.projectList;
    return this.filteredProjects;
  }

  get projectCategories():Array<string>
  {
    // let categoryList:Array<string>=[];
    // this.projectCategoryList$.forEach((list)=>
    // {
    //   list.forEach((category)=>
    //   {
    //     categoryList.push(category);
    //   })
    // });

    return this.categoryList;
  }

  get headerImage()
  {
    return this.pgheaderImgPath;
  }

  isProjectSelected()
  {
    return this.isProjectedSelected;

  }

  get getSelectedProject()
  {
    return this.selectedProject;
  }

  get checkProjectsLoaded()
  {
    return this.isProjectsLoaded;
  }

  get canEdit()
  {
    return this.authService.isAdmin;
  }

// public methods----------------------------------------------------------------------------------
  // onProjectPgClick
  onProjectSelection(selProject:Project)
  {
    this.isProjectedSelected = true;
    // this.selectedProject = selProject;
    this.selectedProject.set(selProject);
    console.log(this.selectedProject);
    console.log("clicked");
    console.log(this.isProjectedSelected);
  }

  isFilterActive(index:number):boolean
  {
    //check if index pos is 0|1
    // if(this.activeProjectFilters.at(index) === true) return true;
    // else return false;

    // return this.activeProjectFilters[index].active!;'
    console.log("isFilterActive:");
    console.log(index);
    console.log(this.activeProjectFilters[index]);
    console.log(this.activeProjectFilters[index]?.active ?? false);
    console.log(this.categoryList);

    return this.activeProjectFilters[index]?.active ?? false;
  }
  
  updateFilterToggle(id:number)
  {
    let updated = [];

    //if id-0 is set turn all other indexs off
    if (id === 0)
    {
      //set id-0 to 1
      this.activeProjectFilters[0].active = true;

      //set all other filters to 0
      //updated = this.activeProjectFilters.fill({active:false},1,this.projectFilterBtnCount-1)
      //this.activeProjectFilters = updated;
      this.activeProjectFilters = this.activeProjectFilters.map(
        (filter, index) => (
        {
          ...filter,
          active: index === 0 ? filter.active : false
        }));
    }
    else
    {
      //toggle id-#
      this.activeProjectFilters[id].active = !this.activeProjectFilters[id].active;

      //check if any of the filter are active
      const hasActiveCategoryFilter = this.activeProjectFilters.slice(1).some(filter => filter.active);
      if(!hasActiveCategoryFilter)
      {
        this.activeProjectFilters[0].active= true; // turn all btn on
      }
      //if other are on make sure all btn is off
      else if (this.isFilterActive(0))
      {
        this.activeProjectFilters[0].active= false;
      }
    }

    //console.log("updated id"+id+this.activeProjectFilters)

    const activeFilters = this.activeProjectFilters.filter(obj=> obj.active);
    const filterTexts:Array<string>=[];

    activeFilters.forEach((obj)=>{
      filterTexts.push(obj.name);
    });
    //onSearch(new Event('submit'))
    
    this.filteredResults(filterTexts);
  }

  onSearch(event:Event)
  {
    console.log("on search active");

    event.preventDefault();

    const searchText = this.searchForm.searchText().value().trim().toLowerCase().toString();
    console.log(searchText);
    
    // this.filters.push(searchVal)
    //call searchService
  }

  // filteredResults(textList:Array<string>)
  // {
  //   console.log("filterResults");
  //   console.log(textList);

  //   if(textList.includes('') || textList.includes("all"))
  //   {
  //     console.log("check1");

  //     this.filteredProjects = this.projectList;
  //     return;
  //   }

  //   let filtered:Array<any> = [];
  //   textList.forEach((text)=>
  //   {
  //     filtered.push(this.projectList.filter((project)=>

  //       // const skillsString = project.skills.join();
  
  //       project.category?.toLowerCase().includes(text.toLowerCase())
  //       || project.name?.toLowerCase().includes(text.toLowerCase())
  //       || project.role?.toLowerCase().includes(text.toLowerCase())
  //       || project.skills?.some(skill=>
  //         skill.toLowerCase().includes(text.toLowerCase())
  //       )

        
  //       // console.log("project");
  //       // console.log(text);
  //       // console.log(project);
  //       ))
  //   });
  //   // console.log(this.projectList);

    
  //   this.filteredProjects = filtered.flat();

  //   console.log(this.filteredProjects);
  // }

  filteredResults(textList: Array<string>) 
  {
    console.log("filterResults");
    console.log(textList);

    const cleanedTextList = textList
      .map((text) => text?.trim().toLowerCase())
      .filter((text) => !!text);

    // If projectList is not filled yet, do not filter
    if (!this.projectList || this.projectList.length === 0) {
      this.filteredProjects = [];
      return;
    }

    // Show all projects
    if (
      cleanedTextList.length === 0 ||
      cleanedTextList.includes("all")
    ) {
      this.filteredProjects = [...this.projectList];
      console.log("filteredProjects all:");
      console.log(this.filteredProjects);
      return;
    }

    // Filter projects and prevent duplicates
    const filteredProjectMap = new Map<string, Project>();

    this.projectList.forEach((project) => {
      const isMatch = cleanedTextList.some((text) =>
        project.category?.toLowerCase().includes(text) ||
        project.name?.toLowerCase().includes(text) ||
        project.role?.toLowerCase().includes(text) ||
        project.workFor?.toLowerCase().includes(text) ||
        project.shortDescription?.toLowerCase().includes(text) ||
        project.skills?.some((skill) =>
          skill.toLowerCase().includes(text)
        )
      );

      if (isMatch) {
        filteredProjectMap.set(project.id, project);
      }
    });

    this.filteredProjects = Array.from(filteredProjectMap.values());

    console.log("filteredProjects:");
    console.log(this.filteredProjects);
  }

  onProjectEdit(id:string)
  {
    console.log(id);
    this.router.navigate(['admin/edit/project/'+id])
  }

}
