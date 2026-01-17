import { isLoopback } from "./ips";

import type { DomainConfiguration } from "@/shared/request-context";

export const DOMAIN_CONFIGURATIONS: Record<string, DomainConfiguration> = {
  "localhost": { type: "main", allowsWwwPrefix: false },
  "aya.is": { type: "main", allowsWwwPrefix: false },
  "eser.dev": {
    type: "custom-domain",
    profileSlug: "eser",
    allowsWwwPrefix: false,
  },
};

export const defaultDomainConfiguration: DomainConfiguration = {
  type: "main",
  allowsWwwPrefix: false,
};

export function getDomainConfigurationFor(
  hostname: string | undefined,
): DomainConfiguration {
  if (hostname === undefined) {
    return defaultDomainConfiguration;
  }

  if (hostname in DOMAIN_CONFIGURATIONS) {
    return DOMAIN_CONFIGURATIONS[hostname];
  }

  if (isLoopback(hostname)) {
    return defaultDomainConfiguration;
  }

  return {
    type: "not-configured",
  };
}

// import { createServerFn } from "@tanstack/react-start";

// export const getCustomDomainUserslug = createServerFn({ method: "GET" })
//   .handler(async () => {
//     const host = getRequestHeader("host") ?? "";
//     const hostname = process.env.CUSTOM_DOMAIN ?? host.split(":")[0];

//     return DOMAIN_TO_USERSLUG[hostname] ?? null;
//   });
