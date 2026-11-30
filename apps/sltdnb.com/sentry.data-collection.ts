import type { init } from '@sentry/nextjs'

type DataCollection = NonNullable<Parameters<typeof init>[0]['dataCollection']>

const PII_HEADER_DENYLIST = ['forwarded', '-ip', 'remote-', 'via', '-user']

export const dataCollection: DataCollection = {
  userInfo: false,
  cookies: false,
  httpHeaders: {
    request: { deny: PII_HEADER_DENYLIST },
    response: { deny: PII_HEADER_DENYLIST }
  },
  httpBodies: [],
  urlQueryParams: { deny: PII_HEADER_DENYLIST },
  genAI: { inputs: false, outputs: false },
  databaseQueryData: false,
  graphQL: { document: false, variables: false }
}
