import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistroPage } from './registro.page';

import { IonicModule, AlertController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';


describe('RegistroPage', () => {
  let component: RegistroPage;
  let fixture: ComponentFixture<RegistroPage>;
  let alertCtrlSpy: jasmine.SpyObj<AlertController>;

  beforeEach(async () => {
    const alertSpy = jasmine.createSpyObj('AlertController', ['create']);

    await TestBed.configureTestingModule({
      declarations: [RegistroPage],
      imports: [IonicModule.forRoot(), FormsModule],
      providers: [
        { provide: AlertController, useValue: alertSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroPage);
    component = fixture.componentInstance;
    alertCtrlSpy = TestBed.inject(AlertController) as jasmine.SpyObj<AlertController>;

    alertCtrlSpy.create.and.returnValue(Promise.resolve({
      present: jasmine.createSpy('present')
    } as any));

    fixture.detectChanges();
  });

  it('debería mostrar alerta si el correo es inválido', async () => {
    component.nombre = 'Juan';
    component.email = 'correo_invalido';
    component.telefono = '123456789';
    component.password = '123456';
    component.password2 = '123456';
    component.acepta = true;

    await component.registrar();

    expect(alertCtrlSpy.create).toHaveBeenCalled();
  });
});


/* import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistroPage } from './registro.page';

describe('RegistroPage', () => {
  let component: RegistroPage;
  let fixture: ComponentFixture<RegistroPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistroPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
*/