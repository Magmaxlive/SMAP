import { PRODUCT_FIELDS } from './product'

const COLLECTION_FIELDS = /* GraphQL */ `
  fragment CollectionFields on Collection {
    id
    handle
    title
    description
    descriptionHtml
    seo { title description }
    image { url altText width height }
  }
`

export const GET_COLLECTIONS = /* GraphQL */ `
  ${COLLECTION_FIELDS}
  query GetCollections($first: Int!, $after: String) {
    collections(first: $first, after: $after, sortKey: TITLE) {
      nodes { ...CollectionFields }
      pageInfo { hasNextPage endCursor }
    }
  }
`

export const GET_COLLECTION_BY_HANDLE = /* GraphQL */ `
  ${COLLECTION_FIELDS}
  ${PRODUCT_FIELDS}
  query GetCollectionByHandle($handle: String!) {
    shop { currencyCode }
    collection: collectionByIdentifier(identifier: { handle: $handle }) {
      ...CollectionFields
      products(first: 100, sortKey: COLLECTION_DEFAULT) { nodes { ...ProductFields } }
    }
  }
`
