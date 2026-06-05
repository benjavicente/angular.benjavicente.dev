import { DestroyRef, Injectable, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Observable, interval, map } from "rxjs";

@Injectable({ providedIn: "root" })
export class TickerService {
  private readonly destroyRef = inject(DestroyRef);

  /** Emits incrementing integers every second; completes when the injector is destroyed. */
  tick$(): Observable<number> {
    return interval(1000).pipe(
      map((n) => n + 1),
      takeUntilDestroyed(this.destroyRef),
    );
  }
}
