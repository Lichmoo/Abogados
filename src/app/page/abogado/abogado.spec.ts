import { ComponentFixture, TestBed } from '@angular/core/testing';
import { abogado } from './abogado';

describe('abogado', () => {
  let component: abogado;
  let fixture: ComponentFixture<abogado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [abogado],
    }).compileComponents();

    fixture = TestBed.createComponent(abogado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
