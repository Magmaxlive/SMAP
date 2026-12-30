// Storefront GraphQL. Every mutation returns the full cart so client state is replaced, never patched.

export const CART_FIELDS = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    buyerIdentity { countryCode }
    cost { subtotalAmount { amount currencyCode } }
    lines(first: 100) {
      nodes {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            quantityAvailable
            availableForSale
            price { amount currencyCode }
            selectedOptions { name value }
            image { url altText }
            product { title handle featuredImage { url altText } }
          }
        }
      }
    }
  }
`

const USER_ERRORS = 'userErrors { field message code }'

export const CART_CREATE = /* GraphQL */ `
  ${CART_FIELDS}
  mutation CartCreate($lines: [CartLineInput!], $country: CountryCode) {
    cartCreate(input: { lines: $lines, buyerIdentity: { countryCode: $country } }) { cart { ...CartFields } ${USER_ERRORS} }
  }
`

export const GET_CART = /* GraphQL */ `
  ${CART_FIELDS}
  query GetCart($id: ID!) { cart(id: $id) { ...CartFields } }
`

export const CART_SET_COUNTRY = /* GraphQL */ `
  ${CART_FIELDS}
  mutation CartSetCountry($cartId: ID!, $country: CountryCode!) {
    cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: { countryCode: $country }) { cart { ...CartFields } ${USER_ERRORS} }
  }
`

export const CART_LINES_ADD = /* GraphQL */ `
  ${CART_FIELDS}
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ...CartFields } ${USER_ERRORS} }
  }
`

export const CART_LINES_UPDATE = /* GraphQL */ `
  ${CART_FIELDS}
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ...CartFields } ${USER_ERRORS} }
  }
`

export const CART_LINES_REMOVE = /* GraphQL */ `
  ${CART_FIELDS}
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ...CartFields } ${USER_ERRORS} }
  }
`

export const GET_VARIANT_STOCK = /* GraphQL */ `
  query GetVariantStock($id: ID!) {
    node(id: $id) { ... on ProductVariant { availableForSale quantityAvailable } }
  }
`
