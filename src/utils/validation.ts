import type { RegistrationFormData, FormErrors } from '../types/form.types'

export const validateForm = (formData: RegistrationFormData): FormErrors => {
  const errors: FormErrors = {}

  // Check if all fields are filled
  if (!formData.fullName.trim()) {
    errors.fullName = 'Full Name is required'
  }

  if (!formData.login.trim()) {
    errors.login = 'Login is required'
  }

  if (!formData.password) {
    errors.password = 'Password is required'
  } else if (formData.password.length < 3 || formData.password.length > 10) {
    errors.password = 'Password length must be between 3 and 10 characters'
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Password confirmation is required'
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  if (!formData.gender) {
    errors.gender = 'Please select gender'
  }

  if (!formData.specialization || formData.specialization.length === 0) {
    errors.specialization = 'Please select at least one specialization'
  }

  if (!formData.position) {
    errors.position = 'Please select position'
  }

  return errors
}

export const hasErrors = (errors: FormErrors): boolean => {
  return Object.keys(errors).length > 0
}

