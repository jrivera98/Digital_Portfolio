import { Component,input,OnInit  } from '@angular/core';
// import { About,Metrics,Intro } from '../../../assets/data/info';
import { AboutInfo } from '../../models/AboutInfo';



@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.css',
})
export class AboutMe 
{
  aboutInfo = input.required<AboutInfo>();

  get aboutMeText()
  {
    // console.log("about test 1:"+this.aboutInfo());
    //will calcu the experience in years
    // return "A "+this.aboutInfo().role+" with "+this.aboutInfo().yearsOfExperience+" years of experience "+ this.aboutInfo().aboutDescription;
    return this.aboutInfo().aboutDescription;

  }

  get personalInfoText()
  {
    //will calcu the experience in years
    return this.aboutInfo();
  }
}
