import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { GET_PRODUCT_FOOTPRINT } from '../queries';
import { REVIEW_PRODUCT_FOOTPRINT } from '../mutations.ts';

type DetailViewProps = {
  id: string;
  onBack: () => void;
};

export function DetailView({ id, onBack }: DetailViewProps) {
  const { data, loading, error } = useQuery(GET_PRODUCT_FOOTPRINT, {
    variables: { id },
  });

  const [reviewProductFootprint, { loading: reviewing }] = useMutation(REVIEW_PRODUCT_FOOTPRINT);
  const [comment, setComment] = useState('');

  const handleReview = (status: 'APPROVED' | 'REJECTED') => {
    reviewProductFootprint({ variables: { id, status, comment: comment || undefined } });
  };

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
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Optional comment"
      />
      <button disabled={reviewing} onClick={() => handleReview('APPROVED')}>Approve</button>
      <button disabled={reviewing} onClick={() => handleReview('REJECTED')}>Reject</button>
    </div>
  );
}