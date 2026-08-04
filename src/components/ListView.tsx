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
    <div className="card-grid">
    {data.productFootprints.map((item) => (
      <div key={item.id} className="card" onClick={() => onSelect(item.id)}>
        <div className="card-header">
          <p style={{ fontWeight: 500, margin: 0 }}>{item.productName}</p>
          <span className={`badge badge-${item.status.toLowerCase()}`}>{item.status}</span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text)', margin: '0 0 8px' }}>{item.supplierName}</p>
        <p style={{ fontSize: 18, fontWeight: 500, margin: '0 0 4px' }}>
          {item.emissionsValue} <span style={{ fontSize: 12, fontWeight: 400 }}>{item.emissionsUnit}</span>
        </p>
        <p style={{ fontSize: 12, color: 'var(--text)', margin: 0 }}>±{item.uncertainty * 100}% uncertainty</p>
      </div>
    ))}
  </div>
  );
}