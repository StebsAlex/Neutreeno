import { gql } from '@apollo/client';

export const GET_PRODUCT_FOOTPRINTS = gql`
  query GetProductFootprints($status: ReviewStatus, $search: String) {
    productFootprints(status: $status, search: $search) {
      id
      productName
      supplierName
      emissionsValue
      emissionsUnit
      uncertainty
      status
    }
  }
`;

export const GET_PRODUCT_FOOTPRINT = gql`
  query GetProductFootprint($id: ID!) {
    productFootprint(id: $id) {
      id
      productName
      supplierName
      emissionsValue
      emissionsUnit
      uncertainty
      status
      reviewComment
      submittedAt
    }
  }
`;