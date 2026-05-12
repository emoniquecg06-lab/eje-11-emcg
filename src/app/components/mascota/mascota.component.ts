import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Mascota {
  id: number;
  nombre: string;
  edad: number;
}

@Component({
  selector: 'app-mascota',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mascota.component.html',
  styleUrls: ['./mascota.component.css']
})
export class MascotaComponent {

  mascotas: Mascota[] = [
    { id: 1, nombre: 'Pluto', edad: 20 },
    { id: 2, nombre: 'Mickey', edad: 120 },
    { id: 3, nombre: 'Mark', edad: 20 }
  ];

  mascota: Mascota = { id: 0, nombre: '', edad: 0 };
  modoEdicion = false;
  nextId = 4;

  guardar(): void {
    if (!this.mascota.nombre || this.mascota.edad <= 0) return;

    if (this.modoEdicion) {
      const index = this.mascotas.findIndex(m => m.id === this.mascota.id);
      if (index !== -1) {
        this.mascotas[index] = { ...this.mascota };
      }
      this.modoEdicion = false;
    } else {
      this.mascotas.push({ ...this.mascota, id: this.nextId++ });
    }

    this.limpiar();
  }

  editar(mascota: Mascota): void {
    this.mascota = { ...mascota };
    this.modoEdicion = true;
  }

  eliminar(id: number): void {
    // https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
    this.mascotas = this.mascotas.filter(m => m.id !== id);
  }

  limpiar(): void {
    this.mascota = { id: 0, nombre: '', edad: 0 };
    this.modoEdicion = false;
  }
}
