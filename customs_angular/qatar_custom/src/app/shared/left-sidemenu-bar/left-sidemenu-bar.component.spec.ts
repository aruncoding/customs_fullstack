import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeftSidemenuBarComponent } from './left-sidemenu-bar.component';

describe('LeftSidemenuBarComponent', () => {
  let component: LeftSidemenuBarComponent;
  let fixture: ComponentFixture<LeftSidemenuBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeftSidemenuBarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeftSidemenuBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
