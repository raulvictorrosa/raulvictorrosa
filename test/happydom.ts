import { GlobalRegistrator } from '@happy-dom/global-registrator';

// A real origin, so that localStorage and relative links work.
GlobalRegistrator.register({
  url: 'http://localhost/',
  // Vercel Analytics adds a script tag. Tests must not fetch it.
  settings: { disableJavaScriptFileLoading: true, handleDisabledFileLoadingAsSuccess: true },
});
