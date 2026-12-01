import { Component, input, output } from '@angular/core';
import { JobExperience } from '../../../assets/data/info';
import { JobExperienceItem } from '../../models/job-experience-item.model';

@Component({
  selector: 'app-job-exp',
  imports: [],
  templateUrl: './job-exp.html',
  styleUrl: './job-exp.css',
})
export class JobExp
{
  // jobs = JobExperience;
  duration = "";

  job = input.required<JobExperienceItem>();
  isCancel = output<boolean>();

  ngOnInit()
  {
    console.log("job-exp open");

  }

  //getters------------------------------------------------------------------------------------------
  get getJobInfo()
  {
    return this.job();
  }

  //public methods -----------------------------------------------------------------------------------
  onCancelBtn()
  {
    return this.isCancel.emit(true);
  }
}
