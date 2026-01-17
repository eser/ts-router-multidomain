import { AsyncLocalStorage } from "node:async_hooks";

import type { RequestContext } from "@/shared/request-context";

export const requestContextBinder = new AsyncLocalStorage<RequestContext>();
