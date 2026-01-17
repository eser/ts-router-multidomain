import { physical, rootRoute, route } from "@tanstack/virtual-file-routes";

export const routes = rootRoute("__root.tsx", [
  // /$locale/$userslug altında mevcut route'ları mount et
  route("$locale", "_layout-locale.tsx", [
    route("$userslug", "_layout-userslug.tsx", [
      // Mevcut file-based route'larını buraya mount et
      physical("/", "app"), // app/ klasörü altındaki route'lar
    ]),
  ]),
]);
