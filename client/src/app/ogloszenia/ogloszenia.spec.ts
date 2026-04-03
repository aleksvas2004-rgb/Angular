import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ogloszenia } from './ogloszenia';

describe('Ogloszenia', () => {
  let component: Ogloszenia;
  let fixture: ComponentFixture<Ogloszenia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ogloszenia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ogloszenia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
