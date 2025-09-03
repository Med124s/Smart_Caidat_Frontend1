import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Correspondance } from './correspondance';

describe('Correspondance', () => {
  let component: Correspondance;
  let fixture: ComponentFixture<Correspondance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Correspondance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Correspondance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
