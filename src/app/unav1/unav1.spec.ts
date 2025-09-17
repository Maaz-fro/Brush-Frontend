import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unav1 } from './unav1';

describe('Unav1', () => {
  let component: Unav1;
  let fixture: ComponentFixture<Unav1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unav1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Unav1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
