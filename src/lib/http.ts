import ky, { HTTPError } from 'ky'

const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'api'

function hasErrorMessage(value: unknown): value is { message: string } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    typeof value.message === 'string'
  )
}

export const api = ky.create({
  prefix: apiUrl,
  timeout: 10_000,
  headers: {
    Accept: 'application/json',
  },
  retry: {
    limit: 2,
    methods: ['get'],
    statusCodes: [408, 429, 500, 502, 503, 504],
  },
  hooks: {
    beforeError: [
      async ({ error }) => {
        if (error instanceof HTTPError) {
          const body: unknown = await error.response
            .clone()
            .json()
            .catch(() => null)

          if (hasErrorMessage(body)) {
            error.message = body.message
          }
        }

        return error
      },
    ],
  },
})
