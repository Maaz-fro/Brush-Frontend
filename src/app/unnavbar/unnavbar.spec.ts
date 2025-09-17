import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unnavbar } from './unnavbar';

describe('Unnavbar', () => {
  let component: Unnavbar;
  let fixture: ComponentFixture<Unnavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unnavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Unnavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
