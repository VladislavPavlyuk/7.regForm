import type { RegistrationFormData } from '../types/form.types'
import './ResultsTable.css'

interface ResultsTableProps {
  data: RegistrationFormData
}

const ResultsTable = ({ data }: ResultsTableProps) => {
  const getGenderLabel = (gender: string): string => {
    return gender === 'male' ? 'Male' : 'Female'
  }

  const getSpecializationLabels = (specializations: string[]): string => {
    const labels: Record<string, string> = {
      frontend: 'Frontend Developer',
      backend: 'Backend Developer',
      fullstack: 'Fullstack Developer',
      mobile: 'Mobile Developer',
      devops: 'DevOps Engineer'
    }
    return specializations.map((spec) => labels[spec] || spec).join(', ')
  }

  const getPositionLabel = (position: string): string => {
    return position.charAt(0).toUpperCase() + position.slice(1)
  }

  return (
    <div className="results-table">
      <h2>Submitted Data</h2>
      <table>
        <tbody>
          <tr>
            <td>Full Name</td>
            <td>{data.fullName}</td>
          </tr>
          <tr>
            <td>Login</td>
            <td>{data.login}</td>
          </tr>
          <tr>
            <td>Password</td>
            <td>{'*'.repeat(data.password.length)}</td>
          </tr>
          <tr>
            <td>Gender</td>
            <td>{getGenderLabel(data.gender)}</td>
          </tr>
          <tr>
            <td>Specialization</td>
            <td>{getSpecializationLabels(data.specialization)}</td>
          </tr>
          <tr>
            <td>Position</td>
            <td>{getPositionLabel(data.position)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default ResultsTable

