import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxComboComponent } from '@infragistics/igniteui-angular/combo';
import { localData } from '../local-data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxComboComponent],
})
export class Home {
  protected readonly lData = localData;
}
