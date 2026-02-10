import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierMotPasseComponent } from './modifier-mot-passe.component';

describe('ModifierMotPasseComponent', () => {
  let component: ModifierMotPasseComponent;
  let fixture: ComponentFixture<ModifierMotPasseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierMotPasseComponent]
    });
    fixture = TestBed.createComponent(ModifierMotPasseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
