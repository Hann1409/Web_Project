import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreezyComponent } from './breezy.component';

describe('BreezyComponent', () => {
  let component: BreezyComponent;
  let fixture: ComponentFixture<BreezyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BreezyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreezyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
