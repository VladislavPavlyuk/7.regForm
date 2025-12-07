import { useState, type FormEvent } from 'react'
import type { RegistrationFormData, FormErrors } from '../types/form.types'
import { validateForm, hasErrors } from '../utils/validation'
import FormField from './FormField'
import './RegistrationForm.css'

interface RegistrationFormProps {
  onSubmit: (data: RegistrationFormData) => void
  onClear?: () => void
}

const RegistrationForm = ({ onSubmit, onClear }: RegistrationFormProps) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    login: '',
    password: '',
    confirmPassword: '',
    gender: '',
    specialization: [],
    position: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})

  const handleChange = (field: keyof RegistrationFormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when field is changed
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validationErrors = validateForm(formData)
    setErrors(validationErrors)

    if (!hasErrors(validationErrors)) {
      onSubmit(formData)
    }
  }

  const handleClear = () => {
    setFormData({
      fullName: '',
      login: '',
      password: '',
      confirmPassword: '',
      gender: '',
      specialization: [],
      position: ''
    })
    setErrors({})
    // Clear submitted data table if callback provided
    if (onClear) {
      onClear()
    }
  }

  const specializationOptions = [
    { value: 'frontend', label: 'Frontend Developer' },
    { value: 'backend', label: 'Backend Developer' },
    { value: 'fullstack', label: 'Fullstack Developer' },
    { value: 'mobile', label: 'Mobile Developer' },
    { value: 'devops', label: 'DevOps Engineer' }
  ]

  const positionOptions = [
    { value: '', label: 'Select position' },
    { value: 'junior', label: 'Junior' },
    { value: 'middle', label: 'Middle' },
    { value: 'senior', label: 'Senior' },
    { value: 'lead', label: 'Lead' }
  ]

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ]

  return (
    <form onSubmit={handleSubmit} className="registration-form">
      <FormField
        id="fullName"
        label="Full Name:"
        type="text"
        value={formData.fullName}
        onChange={(value) => handleChange('fullName', value)}
        error={errors.fullName}
      />

      <FormField
        id="login"
        label="Login:"
        type="text"
        value={formData.login}
        onChange={(value) => handleChange('login', value)}
        error={errors.login}
      />

      <FormField
        id="password"
        label="Password:"
        type="password"
        value={formData.password}
        onChange={(value) => handleChange('password', value)}
        error={errors.password}
      />

      <FormField
        id="confirmPassword"
        label="Confirm Password:"
        type="password"
        value={formData.confirmPassword}
        onChange={(value) => handleChange('confirmPassword', value)}
        error={errors.confirmPassword}
      />

      <FormField
        id="gender"
        label="Gender:"
        type="radio"
        value={formData.gender}
        onChange={(value) => handleChange('gender', value)}
        error={errors.gender}
        radioOptions={genderOptions}
        name="gender"
      />

      <FormField
        id="specialization"
        label="Specialization:"
        type="checkbox"
        value={formData.specialization}
        onChange={(value) => handleChange('specialization', value as string[])}
        error={errors.specialization}
        checkboxOptions={specializationOptions}
        name="specialization"
      />

      <FormField
        id="position"
        label="Position:"
        type="select"
        value={formData.position}
        onChange={(value) => handleChange('position', value)}
        error={errors.position}
        options={positionOptions}
      />

      <div className="button-group">
        <button type="submit" className="submit-button">
          Register
        </button>
        <button type="button" onClick={handleClear} className="clear-button">
          Clear
        </button>
      </div>
    </form>
  )
}

export default RegistrationForm

