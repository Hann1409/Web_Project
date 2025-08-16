import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotitemComponent } from './hotitem.component';

describe('HotitemComponent', () => {
  let component: HotitemComponent;
  let fixture: ComponentFixture<HotitemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HotitemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HotitemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
