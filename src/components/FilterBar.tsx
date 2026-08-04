type FilterBarProps = {
    status: string | undefined;
    onChange: (status: string | undefined) => void;
  };
  
  const OPTIONS = [
    { label: 'All', value: undefined },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Approved', value: 'APPROVED' },
    { label: 'Rejected', value: 'REJECTED' },
  ];

  export function FilterBar({ status, onChange }: FilterBarProps) {
    return (
      <div className="filter-bar">
      {OPTIONS.map((option) => (
        <button
          key={option.label}
          className={`filter-pill ${status === option.value ? 'active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
    );
  } 