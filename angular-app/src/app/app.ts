import { Component, signal } from '@angular/core';
import { Importer } from './shared/importer/importer';

@Component({
  selector: 'app-root',
  imports: [Importer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-app');
}
