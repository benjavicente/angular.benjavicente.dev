// @ts-nocheck

function injectDelayedSetTitle(name: Signal<string>) {
  // Throws NG0952/NG0950: no model/input available yet
  document.title = name();
  effect((onCleanup) => {
    const t = setTimeout(() => {
      document.title = name();
    }, 1000);
    onCleanup(() => {
      clearTimeout(t);
    });
  });
}

class ExampleComponent {
  name = input.required();
  constructor() {
    injectDelayedSetTitle(this.name);
  }
}
