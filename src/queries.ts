import { gql } from '@apollo/client';
import type { TypedDocumentNode } from '@apollo/client';

export type ProductFootprint = {
  id: string;
  productName: string;
  supplierName: string;
  emissionsValue: number;
  emissionsUnit: string;
  uncertainty: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reviewComment: string | null;
  submittedAt: string;
};

type ProductFootprintListItem = Pick<
  ProductFootprint,
  'id' | 'productName' | 'supplierName' | 'emissionsValue' | 'emissionsUnit' | 'uncertainty' | 'status'
>;

export const GET_PRODUCT_FOOTPRINTS: TypedDocumentNode<
  { productFootprints: ProductFootprintListItem[] },
  { status?: string; search?: string }
> = gql`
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

export const GET_PRODUCT_FOOTPRINT: TypedDocumentNode<
  { productFootprint: ProductFootprint | null },
  { id: string }
> = gql`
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