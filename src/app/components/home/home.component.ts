import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { HOME_CONFIG, HomeCardConfig } from './home-config';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements AfterViewInit {
  cards: HomeCardConfig[] = HOME_CONFIG;

  @ViewChildren('cardRow')
  cardRows!: QueryList<ElementRef<HTMLElement>>;

  ngAfterViewInit(): void {
    if (!this.cardRows || this.cardRows.length === 0) {
      return;
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.2,
        }
      );

      this.cardRows.forEach((row) => {
        observer.observe(row.nativeElement);
      });
    } else {
      // Fallback: if IntersectionObserver not supported, show all cards
      this.cardRows.forEach((row) => {
        row.nativeElement.classList.add('in-view');
      });
    }
  }
}
