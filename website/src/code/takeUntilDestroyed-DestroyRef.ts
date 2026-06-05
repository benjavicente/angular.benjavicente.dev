// @ts-nocheck

@Component({
  selector: 'app-demo',
  template: `<button (click)="onClick()">Start</button>`,
})
class DemoComponent {
  destroyRef = inject(DestroyRef);

  count$ = interval(1000).pipe(
    takeUntilDestroyed(this.destroyRef)
  );

  onClick(): void {
    interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(value => console.log(value));
  }
}
