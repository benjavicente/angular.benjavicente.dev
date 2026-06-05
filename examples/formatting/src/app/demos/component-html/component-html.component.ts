import { Component, signal } from "@angular/core";

@Component({
  selector: "app-component-html",
  imports: [],
  templateUrl: "./component-html.component.html",
  styleUrl: "./component-html.component.css",
})
export class ComponentHtml {
  readonly open = signal(true);
  readonly rows = signal([
    { id: 10, name: "east" },
    { id: 20, name: "west" },
  ]);

  pick(): void {
    // demo hook for template probe
  }
}
