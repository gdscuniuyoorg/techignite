import LumaCheckoutScript from '@/components/molecules/Luma';
import Footer from '@/components/sections/Footer';
import appCss from '@/styles/globals.css?url';
import '@fontsource-variable/inter';
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Tech Ignite' },
      { name: 'description', content: 'Built by GDSC Uniuyo' },
      { name: 'theme-color', content: '#f5f9fe' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      { rel: 'icon', href: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { rel: 'icon', href: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#f5f9fe]">
        <Outlet />
        <Footer />
        <LumaCheckoutScript />
        <Scripts />
      </body>
    </html>
  );
}
