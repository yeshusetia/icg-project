import { Component } from '@angular/core';
import { PORTFOLIO_CONFIG, PortfolioCardConfig } from './portfolio-config';

@Component({
  selector: 'app-portfolio',
  standalone: false,
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
})
export class PortfolioComponent {
  cards: PortfolioCardConfig[] = PORTFOLIO_CONFIG;

  // Track which image is currently visible for each card
  currentImageIndex: number[] = this.cards.map(() => 0);

  showPrevImage(cardIndex: number): void {
    const card = this.cards[cardIndex];
    if (!card || !card.images?.length) {
      return;
    }

    const total = card.images.length;
    const current = this.currentImageIndex[cardIndex] ?? 0;
    this.currentImageIndex[cardIndex] = (current - 1 + total) % total;
  }

  showNextImage(cardIndex: number): void {
    const card = this.cards[cardIndex];
    if (!card || !card.images?.length) {
      return;
    }

    const total = card.images.length;
    const current = this.currentImageIndex[cardIndex] ?? 0;
    this.currentImageIndex[cardIndex] = (current + 1) % total;
  }

  getCardImage(cardIndex: number, card: PortfolioCardConfig): string {
    const images = card.images ?? [];
    if (!images.length) {
      return '';
    }

    const total = images.length;
    const current = this.currentImageIndex[cardIndex] ?? 0;
    const index = ((current % total) + total) % total;
    return images[index];
  }
}
