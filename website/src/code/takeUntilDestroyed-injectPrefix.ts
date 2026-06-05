// @ts-nocheck

@Component({
  selector: 'app-demo',
  template: `<button (click)="onClick()">Start</button>`,
})
class DemoComponent {
  count$ = interval(1000).pipe(
    injectTakeUntilDestroyed()
  );

  onClick(): void {
    interval(1000)
      .pipe(injectTakeUntilDestroyed())
      .subscribe(value => console.log(value));
  }
}
