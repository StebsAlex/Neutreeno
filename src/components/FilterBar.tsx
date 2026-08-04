type FilterBarProps = {
    status: string | undefined;
    onChange: (status: string | undefined) => void;
  };
  
  export function FilterBar({ status, onChange }: FilterBarProps) {
    return (
      <select
        value={status ?? ''}
        onChange={(e) => onChange(e.target.value || undefined)}
      >
        <option value="">All</option>
        <option value="PENDING">Pending</option>
        <option value="APPROVED">Approved</option>
        <option value="REJECTED">Rejected</option>
      </select>
    );
  } 