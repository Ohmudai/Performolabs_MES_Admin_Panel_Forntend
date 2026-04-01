// Angular Import
import { Component } from '@angular/core';

// project import
import { CardComponent } from 'src/app/theme/shared/components/card/card.component';

// third party
import { NgMapsGoogleModule } from '@ng-maps/google';
import { NgMapsCoreModule } from '@ng-maps/core';

@Component({
  selector: 'app-google-maps',
  imports: [CardComponent, NgMapsGoogleModule, NgMapsCoreModule],
  templateUrl: './google-maps.component.html',
  styleUrls: ['./google-maps.component.scss']
})
export class GoogleMapsComponent {}
