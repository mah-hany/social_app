import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Feedpage } from './feedpage';

describe('Feedpage', () => {
  let component: Feedpage;
  let fixture: ComponentFixture<Feedpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Feedpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Feedpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
