import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import * as TanstackQuery from "./integrations/tanstack-query/root-provider";

import type { RequestContext } from "@/shared/request-context";

// Import the generated route tree
import { routeTree } from "./routeTree.gen";

// globalThis injection
declare global {
  var __REQUEST_CONTEXT__: RequestContext | undefined;
}

async function getRequestContext(): Promise<RequestContext | undefined> {
  // read injected (client-side)
  if (globalThis.__REQUEST_CONTEXT__ !== undefined) {
    return globalThis.__REQUEST_CONTEXT__;
  }

  // read from AsyncLocalStorage (server-side)
  const { requestContextBinder } = await import("./server/request-context-binder");
  const requestContext = requestContextBinder.getStore();

  return requestContext;
}

// Create a new router instance
export const getRouter = async () => {
  const rqContext = TanstackQuery.getContext();
  const requestContext = await getRequestContext();

  const customDomainProfileSlug = (requestContext?.domainConfiguration.type === "custom-domain" && requestContext.domainConfiguration.profileSlug) || undefined;

  const router = createRouter({
    routeTree,
    context: { ...rqContext, requestContext },
    defaultPreload: "intent",

    rewrite: customDomainProfileSlug !== undefined
    ? {
        input: ({ url }) => {
          // /en/about → /en/eser/about
          const pathParts = url.pathname.split("/").filter(Boolean);
          pathParts.splice(1, 0, customDomainProfileSlug);
          url.pathname = `/${pathParts.join("/")}`

          return url
        },
        output: ({ url }) => {
          // /en/eser/about → /en/about
          const pathParts = url.pathname.split('/').filter(Boolean)
          if (pathParts[1] === customDomainProfileSlug) {
            pathParts.splice(1, 1);
            url.pathname = `/${pathParts.join("/")}`
          }

          return url
        },
      }
    : undefined,

    Wrap: (props: { children: React.ReactNode }) => {
      return (
        <TanstackQuery.Provider {...rqContext}>
          {props.children}
        </TanstackQuery.Provider>
      );
    },
  });

  setupRouterSsrQueryIntegration({
    router,
    queryClient: rqContext.queryClient,
  });

  return router;
};
