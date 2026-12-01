import { Component, input } from '@angular/core';
import { Intro } from '../../../assets/data/revised_info';
import { Observable } from 'rxjs';
import { AboutInfo } from '../../models/AboutInfo';

@Component({
  selector: 'app-introduction',
  imports: [],
  templateUrl: './introduction.html',
  styleUrl: './introduction.css',
})
export class Introduction {
  
  introInfo = input.required<AboutInfo>();

//getters------------------------------------------------------------------------------------------------------------------
  get introInfoText()
  {
    return this.introInfo();
  }
  
//public methods ---------------------------------------------------------------------------------------------------------

  onEditReq()
  {

  }

}
