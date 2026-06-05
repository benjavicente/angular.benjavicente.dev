import { Component, signal } from "@angular/core";

@Component({
  selector: "app-only-html-suffix",
  imports: [],
  templateUrl: "./only-html-suffix.html",
  styleUrl: "./only-html-suffix.css",
})
export class OnlyHtmlSuffix {
  readonly show = signal(true);
  readonly items = signal([
    { id: 1, label: "alpha" },
    { id: 2, label: "beta" },
  ]);

  onRowClick(): void {
    // demo hook for template probe
  }
}
