import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JourFerierEmpComponent } from './jour-ferier-emp.component';

describe('JourFerierEmpComponent', () => {
  let component: JourFerierEmpComponent;
  let fixture: ComponentFixture<JourFerierEmpComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JourFerierEmpComponent]
    });
    fixture = TestBed.createComponent(JourFerierEmpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
