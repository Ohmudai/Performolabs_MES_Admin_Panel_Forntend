// angular import
import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-best-layout',
  imports: [SharedModule, RouterModule],
  templateUrl: './best-layout.component.html',
  styleUrl: './best-layout.component.scss'
})
export class BestLayoutComponent {
  imageUrl = input<string>('');
  linkUrl = input<string>('');
  title = input<string>('');
  description = input<string>('');
  reviewLinkUrl = input<string>('');
  externalLink = input<boolean>(false);
}
