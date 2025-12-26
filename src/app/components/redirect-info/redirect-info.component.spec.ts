import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedirectInfoComponent } from './redirect-info.component';

describe('RedirectInfoComponent', () => {
  let component: RedirectInfoComponent;
  let fixture: ComponentFixture<RedirectInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RedirectInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedirectInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
