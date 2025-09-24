import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayHabilitationComponent } from './day-habilitation.component';

describe('DayHabilitationComponent', () => {
  let component: DayHabilitationComponent;
  let fixture: ComponentFixture<DayHabilitationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayHabilitationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DayHabilitationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
