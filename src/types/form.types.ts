export interface RegistrationFormData {
  fullName: string
  login: string
  password: string
  confirmPassword: string
  gender: string
  specialization: string[]
  position: string
}

export interface FormErrors {
  fullName?: string
  login?: string
  password?: string
  confirmPassword?: string
  gender?: string
  specialization?: string
  position?: string
}
