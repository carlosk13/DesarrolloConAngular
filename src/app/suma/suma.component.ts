import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-suma',
  imports: [FormsModule],
  templateUrl: './suma.component.html',
  styleUrl: './suma.component.css'
})
export class SumaComponent {
  numero1 = signal<number | null>(null);
  numero2 = signal<number | null>(null);
  resultado = signal<number | null>(null);

  sumar(): void {
    const n1 = this.numero1();
    const n2 = this.numero2();
    if (n1 !== null && n2 !== null) {
      this.resultado.set(n1 + n2);
    }
  }

  limpiar(): void {
    this.numero1.set(null);
    this.numero2.set(null);
    this.resultado.set(null);
  }
}
