import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-factorial',
  imports: [FormsModule],
  templateUrl: './factorial.component.html',
  styleUrl: './factorial.component.css'
})
export class FactorialComponent {
  numero = signal<number | null>(null);
  resultado = signal<number | null>(null);
  error = signal<string>('');

  calcular(): void {
    const n = this.numero();
    if (n === null) {
      this.error.set('Ingresa un número.');
      return;
    }
    if (!Number.isInteger(n) || n < 0) {
      this.error.set('Ingresa un entero positivo o cero.');
      return;
    }
    if (n > 20) {
      this.error.set('Ingresa un número entre 0 y 20.');
      return;
    }
    this.error.set('');
    this.resultado.set(this.factorial(n));
  }

  limpiar(): void {
    this.numero.set(null);
    this.resultado.set(null);
    this.error.set('');
  }

  private factorial(n: number): number {
    if (n === 0 || n === 1) return 1;
    return n * this.factorial(n - 1);
  }
}
