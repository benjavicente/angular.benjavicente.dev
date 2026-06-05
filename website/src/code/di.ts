// @ts-nocheck

const parentCreatesIt = true;

@Injectable()
class Service {
  parent = parentCreatesIt ? { name: "Service" } : inject(Parent)
}

@Component({
  selector: 'app-child',
  template: `{{ service.parent.name }}`,
})
class Child {
  service = inject(Service)
}

@Component({
  selector: 'app-parent',
  template: `The one above all is the <app-child/>`,
  imports: [Child],
  providers: [Service],
})
class Parent {
  name = "Parent"
  service: any = parentCreatesIt ? inject(Service) : undefined
}
