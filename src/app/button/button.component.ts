import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {
  @Input() rowData: any;
  @Input() onButtonClick: (row: any) => void = () => {}; // Handler from parent
  // @Output() buttonClick = new EventEmitter<any>(); // Still emit for flexibility

  handleClick() {
    // this.buttonClick.emit(this.rowData); // Emit the event
    this.onButtonClick(this.rowData); // Call the handler
  }
}
