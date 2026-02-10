import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultatCongeComponent } from './resultat-conge.component';

describe('ResultatCongeComponent', () => {
  let component: ResultatCongeComponent;
  let fixture: ComponentFixture<ResultatCongeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResultatCongeComponent]
    });
    fixture = TestBed.createComponent(ResultatCongeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
