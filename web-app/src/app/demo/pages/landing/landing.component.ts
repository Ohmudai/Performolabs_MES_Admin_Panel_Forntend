// Angular import
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { BestLayoutComponent } from './best-layout/best-layout.component';
import { DOCS_LINK } from 'src/app/app-config';

// third party
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-landing',
  imports: [SharedModule, RouterModule, BestLayoutComponent, CarouselModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit, OnDestroy {
  // public props
  isCollapsed = true;
  isScrolled: boolean = false;
  customerReview!: OwlOptions;
  docs_link = DOCS_LINK;

  // life cycle event
  ngOnInit() {
    document.querySelector('body')?.classList.add('landing-page');

    this.customerReview = {
      loop: true,
      margin: 20,
      nav: false,
      autoplay: true,
      stagePadding: 30,
      dots: false,
      responsive: {
        0: {
          items: 1,
          stagePadding: 20
        },
        992: {
          items: 1,
          stagePadding: 30
        },
        1000: {
          items: 3
        }
      }
    };
  }

  ngOnDestroy() {
    document.querySelector('body')?.classList.remove('landing-page');
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // logic to check scroll position
    if (window.pageYOffset > 0) {
      this.isScrolled = true;
      document.querySelector('.navbar')?.classList.add('landing-nav');
      document.querySelector('.navbar')?.classList.remove('default');
    } else {
      this.isScrolled = false;
      document.querySelector('.navbar')?.classList.add('default');
      document.querySelector('.navbar')?.classList.remove('landing-nav');
    }
  }

  // public methods
  features = [
    {
      icon: 'ti ti-leaf',
      title: 'Clean and Clear Design',
      description: 'Eye catchy clean design with 5+ prebuilt color combinations.'
    },
    {
      icon: 'ti ti-separator-vertical',
      title: 'Error-free Code',
      description: 'Well tested code with 0 errors even on W3 validator.'
    },
    {
      icon: 'ti ti-headset',
      title: 'On Time Support',
      description: 'Problem? Write to us – using our support desk. 99% query resolution in first response.'
    },
    {
      icon: 'ti ti-dashboard',
      title: 'Made for Performance',
      description: 'Speed, Easy to customize, Flexible to use are 3 top most key factors for Gradient Able Admin Template.',
      delay: '0.4s'
    },
    {
      icon: 'ti ti-cloud-upload',
      title: 'Always Updated',
      description:
        'Stay current with the latest technology trends. We ensure that our admin template is consistently updated with the latest plugins, features, and security patches.'
    },
    {
      icon: 'ti ti-notebook',
      title: 'Effective Documentation',
      description: 'Online video tutorial series and helper document files.'
    }
  ];

  counters = [
    {
      value: '54+',
      label: 'Components'
    },
    {
      value: '5+',
      label: 'Layouts'
    },
    {
      value: '100+',
      label: 'Pages'
    }
  ];

  productCards = [
    {
      icon: 'ph ph-cube',
      title: 'Alerts',
      link: '/basic/alert'
    },
    {
      icon: 'ph ph-article',
      title: 'List',
      link: '/basic/list-group'
    },
    {
      icon: 'ph ph-cards',
      title: 'Cards',
      link: '/basic/cards'
    },
    {
      icon: 'ph ph-caret-circle-right',
      title: 'Carousel',
      link: '/basic/carousel'
    },
    {
      icon: 'ph ph-circle-notch',
      title: 'Progress Bar',
      link: '/basic/progress'
    },
    {
      icon: 'ph ph-textbox',
      title: 'Typography',
      link: '/basic/basic/typography'
    }
  ];

  appCards = [
    {
      imgSrc: 'assets/images/landing/Log-in.png',
      href: '/login',
      icon: 'ph ph-lock-key',
      title: 'Authentication'
    },
    {
      imgSrc: 'assets/images/landing/404.png',
      href: 'maintenance/error',
      icon: 'ph ph-gear-six',
      title: 'Maintenance'
    },
    {
      imgSrc: 'assets/images/landing/app-3.png',
      href: '/',
      icon: 'ph ph-rocket',
      title: 'Landing page'
    },
    {
      imgSrc: 'assets/images/landing/Calender.png',
      href: '/full-calendar',
      icon: 'ph ph-calendar',
      title: 'Calendar'
    },
    {
      imgSrc: 'assets/images/landing/Online-course.png',
      href: 'online-course/dashboard',
      icon: 'ph ph-chats-circle',
      title: 'Online Course'
    },
    {
      imgSrc: 'assets/images/landing/Pricing.png',
      href: '/online-course/pricing',
      icon: 'ph ph-currency-circle-dollar',
      title: 'Price'
    },
    {
      imgSrc: 'assets/images/landing/Membership.png',
      href: 'membership/dashboard',
      icon: 'ph ph-shopping-cart-simple',
      title: 'Membership'
    },
    {
      imgSrc: 'assets/images/landing/Gallery.png',
      href: 'gallery/grid',
      icon: 'ph ph-images',
      title: 'Gallery'
    },
    {
      imgSrc: 'assets/images/landing/Invoice.png',
      href: 'invoice/basic',
      icon: 'ph ph-clipboard-text',
      title: 'Invoice'
    },
    {
      imgSrc: 'assets/images/landing/User-profile.png',
      href: 'users/profile',
      icon: 'ph ph-graduation-cap',
      title: 'User Profile'
    },
    {
      imgSrc: 'assets/images/landing/User-card.png',
      href: 'users/card',
      icon: 'ph ph-user-circle-gear',
      title: 'User Card'
    },
    {
      imgSrc: 'assets/images/landing/Finance.png',
      href: 'dashboard/finance',
      icon: 'ph ph-currency-dollar',
      title: 'Finance Dashboard'
    }
  ];

  pricingPlans = [
    {
      title: 'Single Use',
      price: '$35',
      features: ['Use for single site', '1 year Support', '1 year updates'],
      buttonClass: 'btn-outline-light',
      buttonLabel: 'Buy Now',
      isPopular: false,
      url: 'https://codedthemes.com/item/gradient-able-angular-admin-template/'
    },
    {
      title: 'Multiple Use',
      price: '$49',
      features: ['Unlimited sites', '1 year Support', '1 year updates'],
      buttonClass: 'btn-primary',
      buttonLabel: 'Buy Now',
      isPopular: true,
      url: 'https://codedthemes.com/item/gradient-able-angular-admin-template/'
    },
    {
      title: 'Extended Use',
      price: '$299',
      features: ['Use for single site (1 SaaS Product)', '1 year Support', '1 year updates'],
      buttonClass: 'btn-outline-light',
      buttonLabel: 'Buy Now',
      isPopular: false,
      url: 'https://codedthemes.com/item/gradient-able-angular-admin-template/'
    },
    {
      title: 'Multi Extended Use',
      price: '$399',
      features: ['Unlimited sites (1 SaaS Product)', '1 year Support', '1 year updates'],
      buttonClass: 'btn-outline-light',
      buttonLabel: 'Buy Now',
      isPopular: false,
      url: 'https://codedthemes.com/item/gradient-able-angular-admin-template/'
    }
  ];

  reviewers = [
    {
      quote:
        'This is a quality team with quality support. Number of available modules is incredible. Anytime I thought "oh I wish it had this" I was able to find exactly that already pre-made in the template.',
      quality: 'Design Quality',
      image: 'assets/images/user/avatar-1.jpg',
      name: 'karanveer s.',
      role: 'Administrator'
    },
    {
      quote:
        'Very good customer service! I liked the design and there was nothing wrong, but found out after testing that it did not quite match the functionality and overall design that I needed for my type of software. I therefore contacted customer service and it was no problem even though the deadline for refund had actually expired.',
      quality: 'Code Quality',
      image: 'assets/images/user/avatar-2.jpg',
      name: 'john d.',
      role: 'Developer'
    },
    {
      quote:
        'One of the better themes I have used. Beautiful and clean design. Also included a NextJS project. Ultimately it didnt work out for my specific use case, but this is a well organized theme. Definitely keeping it in mind for future projects.',
      quality: 'Design Quality',
      image: 'assets/images/user/avatar-3.jpg',
      name: 'karanveer s.',
      role: 'Administrator'
    },
    {
      quote:
        'Fantastic design and good code quality. It is a great starting point for any new project. They provide plenty of premade components, page views, and authentication options. Definitely the best I have found for Material UI in Typescript',
      quality: 'Code Quality',
      image: 'assets/images/user/avatar-4.jpg',
      name: 'john d.',
      role: 'Developer'
    }
  ];

  clients = [
    {
      src: 'assets/images/landing/client-eagames.svg',
      alt: 'img'
    },
    {
      src: 'assets/images/landing/client-haswent-2.svg',
      alt: 'img'
    },
    {
      src: 'assets/images/landing/client-crystal-1.svg',
      alt: 'img'
    },
    {
      src: 'assets/images/landing/client-vodafone.svg',
      alt: 'img'
    },
    {
      src: 'assets/images/landing/client-montecito-4.svg',
      alt: 'img'
    }
  ];

  socialLinks = [
    { href: 'https://fb.com/Codedthemes', icon: 'ti ti-brand-facebook' },
    { href: 'https://www.instagram.com/codedthemes/', icon: 'ti ti-brand-instagram' },
    { href: 'https://x.com/codedthemes', icon: 'ti ti-brand-twitter' },
    { href: 'https://github.com/codedthemes', icon: 'ti ti-brand-github' },
    { href: 'https://discord.com/invite/p2E2WhCb6s', icon: 'ti ti-brand-discord' }
  ];
}
