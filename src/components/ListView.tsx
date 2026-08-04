import { useQuery } from '@apollo/client/react';
import { GET_PRODUCT_FOOTPRINTS } from '../queries';

type ListViewProps = {
    status?: string;
    onSelect: (id: string) => void;
  };

export function ListView({ status, onSelect }: ListViewProps) {
    const { data, loading, error } = useQuery(GET_PRODUCT_FOOTPRINTS, {
        variables: { status },
      });
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data?.productFootprints.length) return <p>No submissions found.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Supplier</th>
          <th>Status</th>
          <th>Emissions</th>
          <th>Uncertainty</th>
        </tr>
      </thead>
      <tbody>
        {data.productFootprints.map((item) => (
           <tr key={item.id} onClick={() => onSelect(item.id)}>
            <td>{item.productName}</td>
            <td>{item.supplierName}</td>
            <td>{item.status}</td>
            <td>{item.emissionsValue} {item.emissionsUnit}</td>
            <td>{item.uncertainty}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}