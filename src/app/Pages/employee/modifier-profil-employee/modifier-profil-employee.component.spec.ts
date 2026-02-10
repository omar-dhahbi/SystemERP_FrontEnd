import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierProfilEmployeeComponent } from './modifier-profil-employee.component';

describe('ModifierProfilEmployeeComponent', () => {
  let component: ModifierProfilEmployeeComponent;
  let fixture: ComponentFixture<ModifierProfilEmployeeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierProfilEmployeeComponent]
    });
    fixture = TestBed.createComponent(ModifierProfilEmployeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
