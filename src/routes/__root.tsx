import type { ReactNode } from 'react'
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import appStyles from '../styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'StackSignal — Repository health signals for developers' },
      {
        name: 'description',
        content:
          'StackSignal is a free, open-source tool that analyzes public GitHub repositories and surfaces transparent activity, maintenance, release, community, and risk signals.'
      },
      { property: 'og:title', content: 'StackSignal' },
      { property: 'og:description', content: 'Know if a project is alive before you depend on it.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: '/og-default.png' },
      { property: 'og:image:alt', content: 'StackSignal repository signals preview' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'StackSignal' },
      { name: 'twitter:description', content: 'Know if a project is alive before you depend on it.' }
    ],
    links: [{ rel: 'stylesheet', href: appStyles }]
  }),
  component: RootComponent
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
