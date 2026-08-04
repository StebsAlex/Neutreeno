
import { gql } from 'graphql-tag';

export const typeDefs = gql`
    type ProductFootprint {
        id: ID!
        productName: String!
        supplierName: String!
        emissionsValue: Float!
        emissionsUnit: String!   # e.g. "kgCO2e" — kept explicit rather than assumed
        uncertainty: Float!      # e.g. 0.15 = ±15%
        reviewComment: String   # nullable — no comment until reviewed
        submittedAt: String!    # ISO date string
        status: ReviewStatus!
    }
    
    enum ReviewStatus {
        PENDING
        APPROVED
        REJECTED
    }

    type Query {
        productFootprints(status: ReviewStatus, search: String): [ProductFootprint!]!
        productFootprint(id: ID!): ProductFootprint
    }

    type Mutation {
        reviewProductFootprint(
            id: ID!
            status: ReviewStatus!
            comment: String
        ): ProductFootprint!
}
`

