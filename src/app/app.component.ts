import { Component, OnInit } from '@angular/core';
import { localData } from './local-data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'igx-combo-without-checkbox';
  lData: any[];

  ngOnInit() {
    this.lData = localData;
  }
}
