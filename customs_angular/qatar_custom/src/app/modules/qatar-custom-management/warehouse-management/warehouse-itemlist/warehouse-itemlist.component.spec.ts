import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseItemlistComponent } from './warehouse-itemlist.component';

describe('WarehouseItemlistComponent', () => {
  let component: WarehouseItemlistComponent;
  let fixture: ComponentFixture<WarehouseItemlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WarehouseItemlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarehouseItemlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
