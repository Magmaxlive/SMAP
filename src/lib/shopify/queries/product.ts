// Admin GraphQL. Field names checked against the Admin API docs for 2025-01+;
// re-check them when bumping API_VERSION.

const IMAGE = 'url altText width height'

export const PRODUCT_FIELDS = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    title
    handle
    status
    productType
    tags
    descriptionHtml
    seo { title description }
    options {
      name
      optionValues {
        name
        hasVariants
        swatch { color image { image { url } } }
      }
    }
    collections(first: 10) { nodes { handle title } }
    dimensions: metafield(namespace: "custom", key: "dimensions") { value }
    maxLoad: metafield(namespace: "custom", key: "max_load_kg") { value }
    assembly: metafield(namespace: "custom", key: "assembly_time") { value }
    media(first: 20) {
      nodes {
        mediaContentType
        ... on MediaImage { image { ${IMAGE} } }
        ... on Video { sources { url mimeType format } preview { image { url } } }
      }
    }
    featuredMedia { ... on MediaImage { image { ${IMAGE} } } }
    variants(first: 50) {
      nodes {
        id
        title
        sku
        price
        compareAtPrice
        inventoryPolicy
        inventoryQuantity
        inventoryItem { tracked }
        selectedOptions { name value }
        media(first: 1) { nodes { ... on MediaImage { image { ${IMAGE} } } } }
      }
    }
  }
`

// Active products only. Paginated with a cursor (see products.ts).
export const GET_PRODUCTS = /* GraphQL */ `
  ${PRODUCT_FIELDS}
  query GetProducts($first: Int!, $after: String) {
    shop { currencyCode }
    products(first: $first, after: $after, query: "status:active", sortKey: TITLE) {
      nodes { ...ProductFields }
      pageInfo { hasNextPage endCursor }
    }
  }
`

export const GET_PRODUCT_BY_HANDLE = /* GraphQL */ `
  ${PRODUCT_FIELDS}
  query GetProductByHandle($handle: String!) {
    shop { currencyCode }
    product: productByIdentifier(identifier: { handle: $handle }) { ...ProductFields }
  }
`
