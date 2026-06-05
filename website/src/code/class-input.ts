// @ts-nocheck

@Component({
  selector: 'example-component',
  template: `<div>{{ name }}</div>`,
})
class ExampleComponent {
  name = input.required();
}
