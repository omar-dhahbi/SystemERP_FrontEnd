import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierMotdePasseEmployeeComponent } from './modifier-motde-passe-employee.component';

describe('ModifierMotdePasseEmployeeComponent', () => {
  let component: ModifierMotdePasseEmployeeComponent;
  let fixture: ComponentFixture<ModifierMotdePasseEmployeeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierMotdePasseEmployeeComponent]
    });
    fixture = TestBed.createComponent(ModifierMotdePasseEmployeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
