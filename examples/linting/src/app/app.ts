import { AsyncPipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { TickerService } from "./demos/ticker.service";

@Component({
  standalone: true,
  selector: "app-root",
  imports: [AsyncPipe],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly ticker = inject(TickerService);
  protected readonly tick$ = this.ticker.tick$();
}
