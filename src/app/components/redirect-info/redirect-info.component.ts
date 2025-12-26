import { Component } from '@angular/core';
import { navConfig, NavItemConfig } from '../nav/nav-config';
import { FOOTER_SOCIAL_CONFIG, FooterSocialConfig } from './footer-social-config';

@Component({
  selector: 'app-redirect-info',
  standalone: false,
  templateUrl: './redirect-info.component.html',
  styleUrl: './redirect-info.component.scss'
})
export class RedirectInfoComponent {
  navItems: NavItemConfig[] = navConfig;
  socialLinks: FooterSocialConfig[] = FOOTER_SOCIAL_CONFIG;

  contactItems = [
    {
      icon: 'images/icons/call.svg',
      alt: 'Phone',
      text: '+91 98140 51184',
      link: 'tel:+919814051184',
    },
    {
      icon: 'images/icons/gps.svg',
      alt: 'Address',
      text: 'Sector 77 Mohali, Mohali, India, Punjab region',
      link: 'https://www.google.com/maps/place/Sector+77,+Sahibzada+Ajit+Singh+Nagar,+Punjab/@30.6902313,76.697195,16z/data=!3m1!4b1!4m6!3m5!1s0x390feee8503954f9:0xffc73ced6f50e8b2!8m2!3d30.6926758!4d76.7047775!16s%2Fg%2F11r9nsjcx?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D', // TODO: replace with Google Maps URL
    },
    {
      icon: 'images/icons/mail.svg',
      alt: 'Email',
      text: 'investorsclubglobal@gmail.com',
      link: 'https://mail.google.com/mail/?view=cm&fs=1&to=investorsclubglobal@gmail.com',
    },
  ];

  onContactClick(contact: { link: string }): void {
    if (!contact?.link) {
      return;
    }

    if (contact.link.startsWith('tel:')) {
      window.location.href = contact.link;
      return;
    }

    if (contact.link.startsWith('mailto:')) {
      window.open(contact.link, '_blank');
      return;
    }

    window.open(contact.link, '_blank', 'noopener,noreferrer');
  }
}
