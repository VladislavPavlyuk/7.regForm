import { useState } from 'react'
import type { RegistrationFormData } from './types/form.types'
import RegistrationForm from './components/RegistrationForm'
import ResultsTable from './components/ResultsTable'
import './App.css'

function App() {
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null)

  const handleFormSubmit = (data: RegistrationFormData) => {
    setSubmittedData(data)
  }

  const handleClear = () => {
    setSubmittedData(null)
  }

  return (
    <div className="app">
      <h1>Registration Form</h1>
      <RegistrationForm onSubmit={handleFormSubmit} onClear={handleClear} />
      {submittedData && <ResultsTable data={submittedData} />}
    </div>
  )
}

export default App
