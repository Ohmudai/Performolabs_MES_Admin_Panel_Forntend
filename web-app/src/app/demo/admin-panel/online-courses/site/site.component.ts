// angular import
import { Component, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';
import { CdkStepperModule } from '@angular/cdk/stepper';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { SiteDetailsComponent } from './site-details/site-details.component';

// third party
import { FileUploadControl, FileUploadModule, FileUploadValidators } from '@iplab/ngx-file-upload';
import { QuillModule } from 'ngx-quill';

// third party
import { ColorPickerDirective } from 'ngx-color-picker';

// rxjs
import { BehaviorSubject, Subscription } from 'rxjs';

// bootstrap
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-site',
  imports: [SharedModule, SiteDetailsComponent, CdkStepperModule, FileUploadModule, QuillModule, ColorPickerDirective],
  templateUrl: './site.component.html',
  styleUrl: './site.component.scss'
})
export class SiteComponent implements OnInit, OnDestroy {
  private modalService = inject(NgbModal);

  // public props
  fileSub = new Subscription();
  uploadedFiles: Array<File> = [];
  newUploadFile: Array<File> = [];
  selectFontFamily: string = 'open-sans';
  fontFamily!: string;

  // private props
  // eslint-disable-next-line
  uploadedFile: BehaviorSubject<any> = new BehaviorSubject(null);

  control = new FileUploadControl({ listVisible: true, accept: ['image/*'], discardInvalid: true, multiple: false }, [
    FileUploadValidators.accept(['image/*']),
    FileUploadValidators.filesLimit(1)
  ]);

  // life cycle
  ngOnInit(): void {
    this.fileSub = this.control.valueChanges.subscribe((values: Array<File>) => this.getImage(values[0]));
  }

  ngOnDestroy(): void {
    this.fileSub.unsubscribe();
  }

  onSelectedFontFamily() {
    switch (this.selectFontFamily) {
      case 'open-sans':
      default:
        this.fontFamily = "'Open sans', sans-serif";
        break;
      case 'inter':
        this.fontFamily = "'Inter', sans-serif";
        break;
      case 'poppins':
        this.fontFamily = "'Poppins', sans-serif";
        break;
      case 'roboto':
        this.fontFamily = "'Roboto', sans-serif";
        break;
    }
  }

  // private method
  private getImage(file: File): void {
    if (FileReader && file) {
      const fr = new FileReader();
      fr.onload = (e) => this.uploadedFile.next(e.target!.result);
      fr.readAsDataURL(file);
    } else {
      this.uploadedFile.next(null);
    }
  }

  presetColors = [
    {
      name: 'Preset 1',
      color_type: [
        {
          color: '#25ad92'
        },
        {
          color: '#58e0c5'
        },
        {
          color: '#abefe2'
        }
      ]
    },
    {
      name: 'Preset 2',
      color_type: [
        {
          color: '#cc923e'
        },
        {
          color: '#ffc571'
        },
        {
          color: '#ffe2b8'
        }
      ]
    },
    {
      name: 'Preset 3',
      color_type: [
        {
          color: '#337acc'
        },
        {
          color: '#66adff'
        },
        {
          color: '#b3d6ff'
        }
      ]
    },
    {
      name: 'Preset 4',
      color_type: [
        {
          color: '#5b6b79'
        },
        {
          color: '#bec8d0'
        },
        {
          color: '#f3f5f7'
        }
      ]
    }
  ];

  layoutsColor = [
    {
      name: 'Nav Bar & Footer Background',
      subTitle: 'Fixed, scrolling & email',
      color: '#58E0C5'
    },
    {
      name: 'Navigation Bar Link',
      subTitle: 'Links when nav bar is fixed',
      color: '#FF5370'
    },
    {
      name: 'Navigation Bar',
      subTitle: 'Links when nav bar is scrolling',
      color: '#ABEFE2'
    },
    {
      name: 'Homepage Headings & Subtitle',
      subTitle: 'When a background is set',
      color: '#BCE8D0'
    },
    {
      name: 'Course Page Heading & Subtitle',
      subTitle: 'When a background is set',
      color: '#F3F5F7'
    },
    {
      name: 'Headings',
      subTitle: '<h1> to <h5>',
      color: '#8996A4'
    },
    {
      name: 'Body text',
      subTitle: '<body>, <p>',
      color: '#1D2630'
    },
    {
      name: 'Buttons & Links',
      subTitle: '<a>, <button>',
      color: '#2ED8B6'
    }
  ];

  userList = [
    {
      image: 'assets/images/user/avatar-1.jpg',
      name: 'Airi Satou',
      date: '2023/09/12',
      time: '09:05 PM'
    },
    {
      image: 'assets/images/user/avatar-2.jpg',
      name: 'Ashton Cox',
      date: '2023/12/24',
      time: '09:05 PM'
    },
    {
      image: 'assets/images/user/avatar-3.jpg',
      name: 'Bradley Greer',
      date: '2022/09/19',
      time: '09:05 PM'
    },
    {
      image: 'assets/images/user/avatar-4.jpg',
      name: 'Brielle Williamson',
      date: '2022/08/22',
      time: '09:05 PM'
    },
    {
      image: 'assets/images/user/avatar-5.jpg',
      name: 'Airi Satou',
      date: '2023/09/12',
      time: '09:05 PM'
    },
    {
      image: 'assets/images/user/avatar-1.jpg',
      name: 'Ashton Cox',
      date: '2023/12/24',
      time: '09:05 PM'
    },
    {
      image: 'assets/images/user/avatar-2.jpg',
      name: 'Bradley Greer',
      date: '2022/09/19',
      time: '09:05 PM'
    }
  ];

  schoolPage = [
    {
      title: 'Main Page',
      url: '/main.page',
      status: 'Published',
      background: 'badge-light-success'
    },
    {
      title: 'Login Page',
      url: '/login-page.design',
      status: 'Published',
      background: 'badge-light-success'
    },
    {
      title: 'Privacy Policy',
      url: '/privacy-policy',
      status: 'Unpublished',
      background: 'badge-light-danger'
    },
    {
      title: 'Main Page',
      url: '/main.page',
      status: 'Published',
      background: 'badge-light-success'
    },
    {
      title: 'Login Page',
      url: '/login-page.design',
      status: 'Published',
      background: 'badge-light-success'
    },
    {
      title: 'Privacy Policy',
      url: '/privacy-policy',
      status: 'Unpublished',
      background: 'badge-light-danger'
    },
    {
      title: 'Main Page',
      url: '/main.page',
      status: 'Published',
      background: 'badge-light-success'
    },
    {
      title: 'Login Page',
      url: '/login-page.design',
      status: 'Published',
      background: 'badge-light-success'
    },
    {
      title: 'Privacy Policy',
      url: '/privacy-policy',
      status: 'Unpublished',
      background: 'badge-light-danger'
    }
  ];

  bioModal(bioDetails: ElementRef) {
    this.modalService.open(bioDetails);
  }
}
