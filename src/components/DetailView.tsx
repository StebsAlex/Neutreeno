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
    <div className="detail-card">
      <button onClick={onBack} style={{ marginBottom: 16 }}>Back</button>
      <div className="detail-header">
        <h2 style={{ margin: 0 }}>{item.productName}</h2>
        <span className={`badge badge-${item.status.toLowerCase()}`}>{item.status}</span>
      </div>
      <p className="detail-field">Supplier: {item.supplierName}</p>
      <p className="detail-field">Emissions: {item.emissionsValue} {item.emissionsUnit}</p>
      <p className="detail-field">Uncertainty: ±{item.uncertainty * 100}%</p>
      <p className="detail-field">Submitted: {item.submittedAt}</p>
      <p className="detail-field">Review comment: {item.reviewComment ?? 'None'}</p>
  
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Optional comment"
        style={{ width: '100%', marginTop: 8, marginBottom: 12 }}
      />
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn-approve" disabled={reviewing} onClick={() => handleReview('APPROVED')}>Approve</button>
        <button className="btn-reject" disabled={reviewing} onClick={() => handleReview('REJECTED')}>Reject</button>
      </div>
    </div>
  );
}