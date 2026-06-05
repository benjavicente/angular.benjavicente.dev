import { Component, effect } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  CanActivateFn,
  provideRouter,
  RouterLink,
  RouterOutlet,
  Routes,
  withExperimentalAutoCleanupInjectors,
} from '@angular/router';

const guardWithEffect: CanActivateFn = () => {
  effect((onCleanup) => {
    const interval = setInterval(() => {
      console.log('interval running from guard effect');
    }, 1000);
    onCleanup(() => {
      clearInterval(interval);
    });
  });
  return true;
};

@Component({
  standalone: true,
  template: `
    <h2>Guarded page</h2>
    <p>This route runs a guard that creates an effect.</p>
  `,
})
class GuardedPage { }

@Component({
  standalone: true,
  template: `
    <h2>Plain page</h2>
    <p>This route has no guard.</p>
  `,
})
class PlainPage { }

@Component({
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  template: `
    <h1>Guard effect demo</h1>

    <nav style="display: flex; gap: 12px; margin-bottom: 16px;">
      <a routerLink="/guarded">Guarded route</a>
      <a routerLink="/plain">Plain route</a>
    </nav>

    <router-outlet />
  `,
})
class App { }

const routes: Routes = [
  {
    path: 'guarded',
    component: GuardedPage,
    providers: [],
    canActivate: [guardWithEffect],
  },
  {
    path: 'plain',
    component: PlainPage,
  },
  {
    path: '',
    redirectTo: 'plain',
    pathMatch: 'full',
  },
];

bootstrapApplication(App, {
  providers: [provideRouter(routes, withExperimentalAutoCleanupInjectors())],
});
