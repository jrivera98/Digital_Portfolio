import { Component, input, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { About, Intro,Skills,JobExperience,learningExperience,ProjectsInfo,EngineeringProcess } from '../../../assets/data/info';
import { JobExperienceItem } from '../../models/job-experience-item.model';
import { Api } from '../../services/api';
import { shareReplay } from 'rxjs';
import { AboutInfo } from '../../models/AboutInfo';
import { Project } from '../../models/project.model';
import { ProjectsList } from '../home-component';
import { Experience } from '../../models/experience.model';

interface CmdHistorySchema{
  command:string;
  output:string;
}

@Component({
  selector: 'app-interactive-terminal',
  imports: [FormField],
  templateUrl: './interactive-terminal.html',
  styleUrl: './interactive-terminal.css',
})

export class InteractiveTerminal 
{
  // private cmdVal:string = "";
  aboutInfo = input.required<AboutInfo>();
  projectsInfo = input.required<ProjectsList[]>();
  experienceInfo = input.required<Experience[]>();

  private terminalVal:any;
  private terminalCmdOutput:string="";
  termInputModel =signal<{ cmdVal: string }>
  ({
    cmdVal: ''
  });
  termInputForm = form(this.termInputModel);

  private terminalTextHistory=signal<CmdHistorySchema[]>([
    {
      command:'',
      output:'',
     }
  ]);

  constructor(private terminalService: Api){}
  
  ngOnInit()
  {
    this.terminalTextHistory.set([]);
  }

  //private methods----------------------------------------------------------------------

  private getRandomIndex(arrayLen:number):number
  {
    if (arrayLen ===0) return -1;

    return Math.floor(Math.random()*arrayLen); //array index
  }

  // public methods----------------------------------------------------------------------
  public onSubmit(event:Event)
  {
    event.preventDefault();

    let cmd = this.termInputModel().cmdVal.toLowerCase();
    const cmd2 = this.termInputForm.cmdVal().value().trim().toLowerCase();//toLowerCase();

    console.log("cmd1:"+cmd);
    console.log("cmd2:"+cmd2);

    //blank input
    if (!cmd) return;

    //run cmd and get output
    const output = this.runCommand(cmd);
    this.terminalCmdOutput = output;

    //check if cmd is clear
    if (cmd !== 'clear' && cmd !== 'clears')
    {
      //update history if not cleared
      this.terminalTextHistory.update(history =>
      [
        ...history,
        {command:cmd, output:output}
      ]);
    }

    //update cmdVal to blank waiting for next val
    this.termInputForm.cmdVal().value.set("");
    this.terminalCmdOutput = "";

    console.log(this.terminalTextHistory());
  }

  public runCommand(cmd: string): string
  {
    // will create a runCmdService() that will acces the back end
    // let output = runCmdService(cmd);
    // return output
    //for now
    let output = "";
    let line = "";

    switch (cmd) 
    {
      case 'about':
        // load about response
        const role = this.aboutInfo().role;
        const desiredRole = this.aboutInfo().desiredRole;
        const name =  this.aboutInfo().name;
        const tagLine = this.aboutInfo().tagline;
        const yearsOfExperience = this.aboutInfo().yearsOfExperience+" years of experience.";
        const features = this.aboutInfo().aboutMeFeatures;
        
        let feats = "";

        features.forEach((feat, index:number)=>
        {
          feats = feats + feat.title.toLowerCase();

          if (index==features.length-1) feats = feats+".";
          else feats = feats+", ";
        });

        line = "I'm "+name+", a "+role+"with "+yearsOfExperience+
                    "\n\n"+tagLine+"\n\nWith a desire to focuse on "+desiredRole+
                    "roles.\n\nHow I work: "+feats;

        output = line;
        break;

      case 'skills':
        // load skills response
        const skills = this.aboutInfo().skills;

        skills.forEach((skill)=>
        {
          line = line+ skill.categoryTitle+ ": "+skill.skills.join(", ")+ "\n\n";
        });

        output = line;
        break;

      case 'experience':
      case 'experiences':
        // load experience response
        const jobExps = this.experienceInfo();
        
        jobExps.forEach((job:Experience)=>
        {
          let line = job.expTitle + "("+job.start+"-"+job.end+") @ " + job.workFor;

          output = output + line+"\n";
        });
        break;

      case 'projects':
        // load projects response
        const projectInfo = this.projectsInfo();
        const fullProjectList:Array<{name:String, description:string}> = []

        line = "Here are a few projects I’ve built:"
        projectInfo.forEach((projectTypes)=>
        {
          let projects = projectTypes.projects;

          projects.forEach(prj=>
          {
            fullProjectList.push({name:prj.name,description:prj.shortDescription});
          });
        });
        // console.log(fullProjectList);

        const projectList = [...fullProjectList];

        //add 3 random proj to output
        for(let i:number =0; i<3; i++)
        {
          // console.log("len:"+fullProjectList.length);
          let projectIndex = this.getRandomIndex(projectList.length);
          line = line+"\n\n\t* "+ projectList[projectIndex].name + " - " + projectList[projectIndex].description;
          projectList.splice(projectIndex,1)
          // console.log(fullProjectList);
        }
        output = line;        
        break;

      case 'contact':
      case 'contacts':
        // load contact response
        const email = this.aboutInfo().email;
        line =  "You can contact me at: " + email + "\n\nYou can also scroll to the contact form below, or click any email icon on the top bar or footer to open email directly!\n"

        output = line;
        break;

      case 'clear':
      case 'clears':
        // clear terminal
        this.terminalTextHistory.set([]);
        break;

      case 'fun-fact':
      case 'fun-facts':
        const funFacts = this.aboutInfo().funFacts;
        let tempList = [...funFacts];
        console.log(funFacts);

        line = "Here are some interesting tid bits about me:";

        //add 3 random fun facts to output
        for(let i:number =0; i<3; i++)
        {
          // console.log("len:"+fullProjectList.length);
          let index = this.getRandomIndex(tempList.length);
          line = line+"\n\t* "+ tempList[index];
          tempList.splice(index,1)
          console.log(tempList);
        }
        output = line;
        break;
      default:
        // unknown command response
        output = "Unknow command please load one of the following:\n about, skills, experiences, projects, contacts, fun-facts, or clear"
        break;
    }
    
    return output
  }

  public enterQuickCmd(cmd:string)
  {
    // this.cmdVal = cmd;

    this.termInputForm.cmdVal().value.set(cmd);  //('');
    this.onSubmit(new Event('submit'));
  }

  public setInputPlaceholder()
  {
    if(this.termInputForm.cmdVal().value()) 
    {
      console.log("op1"+this.termInputForm.cmdVal().value());
      return this.termInputForm.cmdVal().value;
    }
    else 
    {
      console.log("op2"+this.termInputForm.cmdVal().value());
      return "type a command....";
    }
  }

  //getters------------------------------------------------------------------------------
  get getCmdVal()
  {
    // return this.cmdVal;
    return this.termInputForm.cmdVal().value;
  }

  get getTerminalCmdOutput()
  {
    return this.terminalCmdOutput;
  }

  get getTerminalHistory()
  {
    return this.terminalTextHistory;
  }  
}
