import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewActionLogComponent } from './new-action-log.component';

describe('NewActionLogComponent', () => {
  let component: NewActionLogComponent;
  let fixture: ComponentFixture<NewActionLogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewActionLogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewActionLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
