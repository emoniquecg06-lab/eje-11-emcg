import { Component } from '@angular/core';
import { MascotaComponent } from './components/mascota/mascota.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MascotaComponent],
  template: `<app-mascota></app-mascota>`
})
export class AppComponent {}
