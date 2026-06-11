import { ApolloClient, InMemoryCache, HttpLink, split } from '@apollo/client/core'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { createClient } from 'graphql-ws'
import { getMainDefinition } from '@apollo/client/utilities'

const adminSecret = import.meta.env.VITE_HASURA_ADMIN_SECRET
const hasuraRole = import.meta.env.VITE_HASURA_ROLE

const baseHeaders = {
  'x-hasura-role': hasuraRole,
}
if (adminSecret) {
  baseHeaders['x-hasura-admin-secret'] = adminSecret
}

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_HASURA_HTTP,
  headers: baseHeaders,
})

const wsLink = new GraphQLWsLink(
  createClient({
    url: import.meta.env.VITE_HASURA_WS,
    connectionParams: () => ({
      headers: baseHeaders,
    }),
  }),
)

const link = split(
  ({ query }) => {
    const definition = getMainDefinition(query)
    return definition.kind === 'OperationDefinition' && definition.operation === 'subscription'
  },
  wsLink,
  httpLink,
)

export const apolloClient = new ApolloClient({
  link,
  cache: new InMemoryCache(),
})
