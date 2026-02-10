import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidbarEmployeeComponent } from './sidbar-employee.component';

describe('SidbarEmployeeComponent', () => {
  let component: SidbarEmployeeComponent;
  let fixture: ComponentFixture<SidbarEmployeeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SidbarEmployeeComponent]
    });
    fixture = TestBed.createComponent(SidbarEmployeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
