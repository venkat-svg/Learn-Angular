import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mysortpipe } from './mysortpipe';

describe('Mysortpipe', () => {
  let component: Mysortpipe;
  let fixture: ComponentFixture<Mysortpipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mysortpipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mysortpipe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
