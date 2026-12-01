import { Component, input } from '@angular/core';
import { Project } from '../../../models/project.model';

interface ChatHistorySchema{
  userInput:string;
  output:string;
}

@Component({
  selector: 'app-live-demo',
  imports: [],
  templateUrl: './live-demo.html',
  styleUrl: './live-demo.css',
})
export class LiveDemo 
{
  project = input.required<Project>();
  private isChatStarted:boolean = false;
  private chatHistory:Array<ChatHistorySchema> = [];

  get projectInfo()
  {
    return this.project;
  }
  
  get getIsChatStarted()
  {
    return this.isChatStarted;
  }

  get getChatHistory()
  {
    return this.chatHistory;
  }

  //methods
  toggelStart()
  {
    this.isChatStarted = !this.isChatStarted;
    console.log("chat started");
  }
}
