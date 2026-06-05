// @ts-nocheck

@Component({
  selector: 'app-demo',
  template: `<button (click)="onClick()">Start</button>`,
})
class DemoComponent {
  count$ = interval(1000).pipe(
    takeUntilDestroyed()
  );

  onClick(): void {
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe(value => console.log(value));
  }
}
