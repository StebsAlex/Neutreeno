import { useQuery } from '@apollo/client/react';
import { GET_PRODUCT_FOOTPRINT } from '../queries';

type DetailViewProps = {
  id: string;
  onBack: () => void;
};

export function DetailView({ id, onBack }: DetailViewProps) {
  const { data, loading, error } = useQuery(GET_PRODUCT_FOOTPRINT, {
    variables: { id },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data?.productFootprint) return <p>Submission not found.</p>;

  const item = data.productFootprint;

  return (
    <div>
      <button onClick={onBack}>Back</button>
      <h2>{item.productName}</h2>
      <p>Supplier: {item.supplierName}</p>
      <p>Status: {item.status}</p>
      <p>Emissions: {item.emissionsValue} {item.emissionsUnit}</p>
      <p>Uncertainty: {item.uncertainty}</p>
      <p>Submitted: {item.submittedAt}</p>
      <p>Review comment: {item.reviewComment ?? 'None'}</p>
    </div>
  );
}