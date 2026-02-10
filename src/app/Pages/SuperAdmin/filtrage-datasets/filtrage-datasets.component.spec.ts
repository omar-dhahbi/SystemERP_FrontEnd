import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltrageDatasetsComponent } from './filtrage-datasets.component';

describe('FiltrageDatasetsComponent', () => {
  let component: FiltrageDatasetsComponent;
  let fixture: ComponentFixture<FiltrageDatasetsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FiltrageDatasetsComponent]
    });
    fixture = TestBed.createComponent(FiltrageDatasetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
