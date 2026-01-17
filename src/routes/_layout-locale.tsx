import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/$locale')({
  component: LocaleLayout,
  beforeLoad: ({ params }) => {
    // locale validation
    const validLocales = ['en', 'tr', 'de']
    if (!validLocales.includes(params.locale)) {
      throw new Error('Invalid locale')
    }
  },
})

function LocaleLayout() {
  const { locale } = Route.useParams()

  return <Outlet />
}
