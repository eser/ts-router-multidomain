import { createMiddleware, createStart } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import type { RequestContext } from "@/shared/request-context";
import { getDomainConfigurationFor } from "./server/domain-configurations";
import { requestContextBinder } from "./server/request-context-binder";

const customDomainMiddleware = createMiddleware()
  .server(async ({ request, next }) => {
    const hostname = process.env.CUSTOM_DOMAIN ??
      getRequestHeader("host")?.split(":")[0];

    const domainConfiguration = getDomainConfigurationFor(hostname);

    const url = new URL(request.url);
    const originalPathParts = url.pathname.split("/").filter(Boolean);

    const pathParts = [...originalPathParts];
    if (domainConfiguration.type === "custom-domain") {
      pathParts.splice(1, 0, domainConfiguration.profileSlug);
    }

    const requestContext: RequestContext = {
      domainConfiguration: domainConfiguration,
      path: pathParts,
      originalPath: originalPathParts,
    };

    return requestContextBinder.run(requestContext, () => {
      return next({ context: { requestContext } });
    });
  });

export const startInstance = createStart(() => {
  return {
    requestMiddleware: [customDomainMiddleware],
  };
});
