import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/$locale/$userslug')({
  component: UserSlugLayout,
  beforeLoad: async ({ params }) => {
    // userslug validation - DB'den kontrol vs.
  },
})

function UserSlugLayout() {
  const { locale, userslug } = Route.useParams()
  const { requestContext } = Route.useRouteContext();

  return (
    <div>
      <div>locale: {locale}</div>
      <div>userslug: {userslug}</div>

      <div>domainConfiguration type: {requestContext?.domainConfiguration.type}</div>
      <div>domainConfiguration profileSlug: {requestContext?.domainConfiguration.type === "custom-domain" && requestContext.domainConfiguration.profileSlug}</div>

      <div>path: {requestContext?.path.join(" / ")}</div>
      <div>original path: {requestContext?.originalPath.join(" / ")}</div>

      <Outlet />
    </div>
  )
}
