import { gql } from '@apollo/client';

export const REVIEW_PRODUCT_FOOTPRINT = gql`
  mutation ReviewProductFootprint($id: ID!, $status: ReviewStatus!, $comment: String) {
    reviewProductFootprint(id: $id, status: $status, comment: $comment) {
      id
      status
      reviewComment
    }
  }
`;