import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePassword3Component } from './update-password3.component';

describe('UpdatePassword3Component', () => {
  let component: UpdatePassword3Component;
  let fixture: ComponentFixture<UpdatePassword3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdatePassword3Component]
    });
    fixture = TestBed.createComponent(UpdatePassword3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
