import { productFootprintFixtures } from './fixtures';

type ProductFootprintsArgs = {
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  search?: string;
};

type ProductFootprintArgs = {
  id: string;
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
};
