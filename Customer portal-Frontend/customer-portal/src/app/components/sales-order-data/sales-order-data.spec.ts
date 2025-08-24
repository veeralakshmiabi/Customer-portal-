import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesOrderData } from './sales-order-data';

describe('SalesOrderData', () => {
  let component: SalesOrderData;
  let fixture: ComponentFixture<SalesOrderData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesOrderData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesOrderData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
