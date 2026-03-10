/**
 * Contact form and related types
 */

export interface ContactFormData {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

export interface ContactFormErrors {
  name?: string
  email?: string
  phone?: string
  subject?: string
  message?: string
}
