import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { MainSectionComponent } from './components/main-section/main-section.component';
import { CardsComponent } from './components/cards/cards.component';
import { HomeComponent } from './components/home/home.component';
import { NavComponent } from './components/nav/nav.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ContactComponent } from './components/contact/contact.component';
import { CommunityComponent } from './components/community/community.component';
import { RedirectInfoComponent } from './components/redirect-info/redirect-info.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutUsComponent },
  { path: 'portfolio', component: PortfolioComponent },
  { path: 'community', component: CommunityComponent },
  { path: 'contact', component: ContactComponent },
  // news route can be added later
];

@NgModule({
  declarations: [
    AppComponent,
    MainSectionComponent,
    CardsComponent,
    HomeComponent,
    NavComponent,
    AboutUsComponent,
    ContactComponent,
    CommunityComponent,
    RedirectInfoComponent,
    PortfolioComponent,
  ],
  imports: [BrowserModule, RouterModule.forRoot(routes)],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
