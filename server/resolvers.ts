
import { productFootprintFixtures } from './fixtures';

type ProductFootprintsArgs = {
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  search?: string;
};

type ProductFootprintArgs = {
  id: string;
};

type ReviewProductFootprintArgs = {
  id: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  comment?: string;
};

export const resolvers = {
  Query: {
    productFootprints: (_: unknown, args: ProductFootprintsArgs) => {
      const { status, search } = args;
      const filteredArray = productFootprintFixtures.filter((prod) => {
        return (
            (!status || prod.status === status) &&
            (!search ||
              prod.productName.toLowerCase().includes(search.toLowerCase()) ||
              prod.supplierName.toLowerCase().includes(search.toLowerCase()))
          );
        });
        return filteredArray;
    },
    productFootprint: (_: unknown, args: ProductFootprintArgs) => {
        const { id } = args;
        return productFootprintFixtures.find((prod) => {
            return prod.id === id;
        })
      },
  },

  Mutation: {
    reviewProductFootprint: (_: unknown, args: ReviewProductFootprintArgs) => {
      // find the product, and update it with the comment/status
      const { id, comment, status} = args;

      const product = productFootprintFixtures.find((prod) => prod.id === id);
      if(!product) throw new Error(`no product found ${id}`);

      product.status = status;
      product.reviewComment = comment ?? null

      return product

    
    },
  },
};

