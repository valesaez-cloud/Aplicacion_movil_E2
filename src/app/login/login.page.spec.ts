import { ComponentFixture, TestBed } from "@angular/core/testing";
import { LoginPage } from "./login.page";

import { FormsModule } from "@angular/forms";
import { IonicModule, NavController, AlertController } from "@ionic/angular";
import { RouterTestingModule } from "@angular/router/testing";

//entorno
describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;
  let alertCtrlSpy: jasmine.SpyObj<AlertController>;
  
//recorremos login
  beforeEach(async () => {
    alertCtrlSpy = jasmine.createSpyObj('AlertController', ['create']);
    alertCtrlSpy.create.and.returnValue(
      Promise.resolve({
        present: jasmine.createSpy('present'),
        onDidDismiss: jasmine.createSpy('onDidDismiss')
      } as any)
    );

//modulo
    await TestBed.configureTestingModule({
      declarations: [LoginPage],
      imports: [IonicModule.forRoot(), FormsModule],
      providers: [
        { provide: AlertController, useValue: alertCtrlSpy }
      ]
    }).compileComponents();

// obj a las variables
    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

//Mock
  alertCtrlSpy = jasmine.createSpyObj('AlertController', ['create']);
  alertCtrlSpy.create.and.returnValue(
    Promise.resolve({
      present: jasmine.createSpy('present'),
      onDidDismiss: jasmine.createSpy('onDidDismiss')
  } as any)
);

  // PRUEBA 1
  it('debería crear el componente correctamente', () => {
    expect(component).toBeTruthy();
  });

  // PRUEBA 2
  it('debería mostrar alerta si el email está vacío', async () => {
    component.email = '';
    component.password = '123456';
    await component.login();
    expect(alertCtrlSpy.create).toHaveBeenCalled();
  });

  // PRUEBA 3
  it('debería mostrar alerta si la contraseña está vacía', async () => {
    component.email = 'test@mail.com';
    component.password = '';
    await component.login();
    expect(alertCtrlSpy.create).toHaveBeenCalled();
  });
});


/*import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginPage } from './login.page';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

*/
