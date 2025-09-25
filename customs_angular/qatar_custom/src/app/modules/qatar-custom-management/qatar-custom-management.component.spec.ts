import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QatarCustomManagementComponent } from './qatar-custom-management.component';

describe('QatarCustomManagementComponent', () => {
  let component: QatarCustomManagementComponent;
  let fixture: ComponentFixture<QatarCustomManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QatarCustomManagementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QatarCustomManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
