import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import App from './App'

function renderApp(initialPath = '/') {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialPath]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('App', () => {
  it('renders the InvoiceGuard overview', () => {
    renderApp()

    expect(
      screen.getByRole('heading', {
        name: /verify supplier invoices before payment approval/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: /check system status/i }),
    ).toBeInTheDocument()
  })

  it('renders the not-found page for an unknown route', () => {
    renderApp('/missing-page')

    expect(
      screen.getByRole('heading', { name: /page not found/i }),
    ).toBeInTheDocument()
  })
})
