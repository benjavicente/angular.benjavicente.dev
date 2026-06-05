// @ts-nocheck
const guardWithEffect: CanActivateFn = () => {
  effect(() => {
    const interval = setInterval(() => {
      console.log('interval running from guard effect');
    }, 1000);
    onCleanup(() => {
      clearInterval(interval);
    });
  });
  return true;
};

const routes: Routes = [
  {
    path: 'guarded',
    component: GuardedPage,
    canActivate: [guardWithEffect],
  },
];
