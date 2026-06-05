import { Component, signal } from "@angular/core";

@Component({
  selector: "app-inline-shell",
  imports: [],
  template: `
    <section class="probe-inline">
      @if (active()) {
        <button type="button" (click)="toggle()" [class.is-on]="active()">{{ label() }}</button>
      } @else {
        <span>off</span>
      }
    </section>
  `,
  styles: `
    .probe-inline {
      display: flex;
      gap: 4px;
    }
    button.is-on {
      color: rgb(0 128 0);
      font-weight: 700;
    }
    @media (min-width: 1px) {
      .probe-inline {
        padding: 2px;
      }
    }
  `,
})
export class InlineShell {
  readonly active = signal(true);
  readonly label = signal("toggle");

  toggle(): void {
    this.active.update((v) => !v);
  }
}
