import { Component, signal } from "@angular/core";
import { ComponentHtml } from "./demos/component-html/component-html.component";
import { OnlyHtmlSuffix } from "./demos/only-html-suffix/only-html-suffix";
import { InlineShell } from "./demos/inline-shell/inline-shell";

@Component({
  selector: "app-root",
  imports: [OnlyHtmlSuffix, ComponentHtml, InlineShell],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class App {
  protected readonly title = signal("formatting");
}
