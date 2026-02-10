import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichierComponent } from './fichier.component';

describe('FichierComponent', () => {
  let component: FichierComponent;
  let fixture: ComponentFixture<FichierComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FichierComponent]
    });
    fixture = TestBed.createComponent(FichierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
