import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  public readonly text = input.required<string>();
  public readonly buttonClick = output<Button>();
}
