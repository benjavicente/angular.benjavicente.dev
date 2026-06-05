// @ts-nocheck

// Class body and constructor runs
c = runInInjectionContext(injector, () => new ExampleComponent());
// Inputs are attached post construction
for (const [attributeName, attribute] of Object.entries(c)) {
  if (isInput(attribute)) {
    bindInputValue(inputs, attributeName, attribute);
  }
}
// Component ends initialization
c?.ngOnInit();
