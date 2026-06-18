import type { getRouter } from '../router'

type StackSignalRequestContext = {
  env?: unknown
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
    server: {
      requestContext: StackSignalRequestContext
    }
  }
}

declare module '@tanstack/router-core' {
  interface Register {
    server: {
      requestContext: StackSignalRequestContext
    }
  }
}

declare module '@tanstack/react-start' {
  interface Register {
    server: {
      requestContext: StackSignalRequestContext
    }
  }
}
