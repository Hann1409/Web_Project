import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JollyComponent } from './jolly.component';

describe('JollyComponent', () => {
  let component: JollyComponent;
  let fixture: ComponentFixture<JollyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JollyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JollyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
