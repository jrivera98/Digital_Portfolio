import { Component, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { AboutInfo } from '../../models/AboutInfo';
import { Observable } from 'rxjs/internal/Observable';
import { Api } from '../../services/api';
import { applyEach, form, required,FormField } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Skills } from '../../../assets/data/info';


@Component({
  selector: 'app-edit-personal-info',
  imports: [FormField,AsyncPipe],
  templateUrl: './edit-personal-info.html',
  styleUrl: './edit-personal-info.css',
})
export class EditPersonalInfo 
{
  private aboutInfo$!:Observable<AboutInfo>;
  isInfoLoaded = signal(false);

  infoModel = signal<AboutInfo>({
    id: "about1",

    name: "",
    firstName: "",
    lastName: "",
    greeting: "",
    role: "",
    yearsOfExperience: "",
    startWorkingDate: "",
    desiredRole: "",
    tagline: "",
    shortTagline: "",
    introImgPath: "",
    email: "",
    aboutDescription: "",

    aboutMeFeatures: [
      {
        id: "abfeat1",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "abfeat2",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "abfeat3",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "abfeat4",
        title: "",
        text: "",
        icon: ""
      }
    ],

    metrics: [
      {
        id: "metfeat1",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "metfeat2",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "metfeat3",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "metfeat4",
        title: "",
        text: "",
        icon: ""
      }
    ],

    skills: [
      {
        id: "skill1",
        categoryTitle: "",
        categoryIcon: "",
        skills: [""]
      },
      {
        id: "skill2",
        categoryTitle: "",
        categoryIcon: "",
        skills: [""]
      },
      {
        id: "skill3",
        categoryTitle: "",
        categoryIcon: "",
        skills: [""]
      },
      {
        id: "skill4",
        categoryTitle: "",
        categoryIcon: "",
        skills: [""]
      },
      {
        id: "skill5",
        categoryTitle: "",
        categoryIcon: "",
        skills: [""]
      }
    ],

    engineeringProcess: [
      {
        id: "ep01",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "ep02",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "ep03",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "ep04",
        title: "",
        text: "",
        icon: ""
      },
      {
        id: "ep05",
        title: "",
        text: "",
        icon: ""
      }
    ],

    funFacts: [""]
  });

  infoForm = form(this.infoModel, (validationSchema) => 
  {
    // Basic Information
    required(validationSchema.name, { message: "Name is required" });
    required(validationSchema.firstName, { message: "First name is required" });
    required(validationSchema.lastName, { message: "Last name is required" });
    required(validationSchema.greeting, { message: "Greeting is required" });
    required(validationSchema.role, { message: "Role is required" });
    required(validationSchema.yearsOfExperience, { message: "Years of experience is required" });
    required(validationSchema.startWorkingDate, { message: "Start working date is required" });
    required(validationSchema.desiredRole, { message: "Desired role is required" });
    required(validationSchema.tagline, { message: "Tagline is required" });
    required(validationSchema.shortTagline, { message: "Short tagline is required" });
    required(validationSchema.introImgPath, { message: "Intro image path is required" });
    required(validationSchema.email, { message: "Email is required" });
    required(validationSchema.aboutDescription, { message: "About description is required" });

    // About Me Features
    applyEach(validationSchema.aboutMeFeatures, (feature) => 
    {
      required(feature.title, { message: "Feature title is required" });
      required(feature.text, { message: "Feature text is required" });
      required(feature.icon, { message: "Feature icon is required" });
    });

    // Metrics
    applyEach(validationSchema.metrics, (metric) => 
    {
      required(metric.title, { message: "Metric title is required" });
      required(metric.text, { message: "Metric text is required" });
      required(metric.icon, { message: "Metric icon is required" });
    });

    // Skills
    applyEach(validationSchema.skills, (skillCategory) => 
    {
      required(skillCategory.categoryTitle, { message: "Skill category title is required" });
      required(skillCategory.categoryIcon, { message: "Skill category icon is required" });

      applyEach(skillCategory.skills, (skill) => 
      {
        required(skill, { message: "Skill is required" });
      });
    });

    // Engineering Process
    applyEach(validationSchema.engineeringProcess, (processStep) => 
    {
      required(processStep.title, { message: "Engineering process title is required" });
      required(processStep.text, { message: "Engineering process text is required" });
      required(processStep.icon, { message: "Engineering process icon is required" });
    });

    // Fun Facts
    // required(validationSchema.funFacts, { message: "Fun fact 1 is required" });
    // required(validationSchema.funFacts[1], { message: "Fun fact 2 is required" });
    // required(validationSchema.funFacts[2], { message: "Fun fact 3 is required" });
    // required(validationSchema.funFacts[3], { message: "Fun fact 4 is required" });
    // Fun Facts
    applyEach(validationSchema.funFacts, (funFact) => 
    {
      required(funFact, { message: "Fun fact is required" });
    });
  });


  constructor(private infoService:Api, private router:Router){}
  
  ngOnInit()
  {
    this.isInfoLoaded.set(false);
    console.log("isinfoLoaded:"+ this.isInfoLoaded);

    this.aboutInfo$ = this.infoService.getPersonalInfo();
    this.aboutInfo$.subscribe(
    {
      next:(info)=>
      {
        console.log("res");
        console.log(info);

        this.infoModel.set(info);

        this.isInfoLoaded.set(true);
        console.log("isinfoLoaded:"+ this.isInfoLoaded);
      }
    });

  }

  //public methods------------------------------------------------------------------
  public cancelEdit()
  {
    //back to home
    this.router.navigate(['/']);
  }

  public submitPersonalInfo(event:Event)
  {
    this.editPersonalInfo(event);
  }

  public addFeatures(id:string, categoryIndex:number)
  {

    switch(id)
    {
      case "skills": 
        this.addSkill(categoryIndex);
        break;

      case "funFacts": //categoryIndex:0
        this.addFunFact();
        break;
    }
  }

  public removeFeatures(id:string,categoryIndex:number, index:number)
  {
    switch(id)
    {
      case "skills": 
        this.deleteSkill(categoryIndex,index);
        break;

      case "funFacts": //categoryIndex:0
        this.deleteFunFact(index);
        break;
    }
  }

  //private methods---------------------------------------------------------------

  private editPersonalInfo(event:Event)
  {
    event.preventDefault();

    if(this.infoForm().valid())
    {
      const formData = this.infoForm().value();
      console.log("formData");
      console.log(formData);

      // call edit service
      this.infoService.editPersonalInfo(this.infoForm().value()).subscribe({
        next: (response) => {
          this.infoForm().reset();

          alert('Info was updated!');
          console.log(response);

          this.router.navigate(['/']);
        },
        error: (error) => 
        {
          alert('An error occurred.');
          console.error(error);
        }
      });
    }
  }

  private addSkill(categoryIndex: number): void 
  {
    this.infoModel.update((current) => ({
    ...current,

    skills: current.skills.map((category, index) => {
      if (index !== categoryIndex) 
      {
        return category;
      }
      
      return {
        ...category,
        skills: [
          ...(category.skills ?? []),
          ""
        ]
      };
    })
  }));
  }

  private deleteSkill(categoryIndex: number,skillIndex:number): void 
  {

    this.infoModel.update((current) => (
    {
      ...current,

      skills: current.skills.map((category, index) => {
        // if (index !== categoryIndex) {
        //   return category;
        // }

        const updatedSkills = category.skills.filter(
          (_, indexToCheck) => indexToCheck !== skillIndex
        );

        return {
          ...category,

          //keep one blank skill input when the final skill is removed
          skills: updatedSkills.length > 0
            ? updatedSkills
            : [""]
        };
      })
    }));
  }

  private addFunFact(): void {
  this.infoModel.update((current) => ({
    ...current,

    funFacts: [
      ...(current.funFacts ?? []),
      ""
    ]
  }));
}

private deleteFunFact(factIndex: number): void {
  this.infoModel.update((current) => {
    const updatedFunFacts = current.funFacts.filter(
      (_, indexToCheck) => indexToCheck !== factIndex
    );

    return {
      ...current,

      // Keep one blank fun-fact textarea after deleting the last one.
      funFacts: updatedFunFacts.length > 0
        ? updatedFunFacts
        : [""]
    };
  });
}

  //getter-------------------------------------------------------------------------

  get checkInfoLoaded()
  {
    return this.isInfoLoaded;
  }

  get editableInfo()
  {
    return this.aboutInfo$;
  }

}
