import { useState } from 'react'
import { FilterBar } from './components/FilterBar'
import { ListView } from './components/ListView'
import { DetailView } from './components/DetailView'
import './App.css'

function App() {
  const [status, setStatus] = useState<string | undefined>(undefined);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  if (selectedId) {
    return <DetailView id={selectedId} onBack={() => setSelectedId(undefined)} />;
  }

  return (
    <>
      <FilterBar status={status} onChange={setStatus} />
      <ListView status={status} onSelect={setSelectedId}  />
    </>
  )
}

export default App