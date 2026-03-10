/**
 * useFormValidation - reusable validation for forms
 * Returns errors ref and validate function
 */

import { ref, type Ref } from 'vue'
import { useDebounceFn } from '@vueuse/core'

export interface ValidationRule<T = string> {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  validator?: (value: T) => boolean | string
}

export type ValidationRules<T> = {
  [K in keyof T]?: ValidationRule<T[K]>
}

export function useFormValidation<T extends Record<string, unknown>>(
  rules: ValidationRules<T>,
  initialValues: T
) {
  const errors = ref<Partial<Record<keyof T, string>>>({}) as Ref<
    Partial<Record<keyof T, string>>
  >
  const touched = ref<Partial<Record<keyof T, boolean>>>({}) as Ref<
    Partial<Record<keyof T, boolean>>
  >

  function validateField<K extends keyof T>(name: K, value: T[K]): string | undefined {
    const rule = rules[name] as ValidationRule<T[K]> | undefined
    if (!rule) return undefined

    const str = value as string
    if (rule.required && (str === undefined || str === null || String(str).trim() === '')) {
      return 'Обязательное поле'
    }
    if (rule.minLength != null && String(str).length < rule.minLength) {
      return `Минимум ${rule.minLength} символов`
    }
    if (rule.maxLength != null && String(str).length > rule.maxLength) {
      return `Максимум ${rule.maxLength} символов`
    }
    if (rule.pattern && !rule.pattern.test(String(str))) {
      return 'Неверный формат'
    }
    if (rule.validator) {
      const result = rule.validator(value)
      if (result !== true) return typeof result === 'string' ? result : 'Ошибка'
    }
    return undefined
  }

  function validate(values: T): boolean {
    const next: Partial<Record<keyof T, string>> = {}
    let valid = true
    for (const key of Object.keys(rules) as (keyof T)[]) {
      const err = validateField(key, values[key])
      if (err) {
        next[key] = err
        valid = false
      }
    }
    errors.value = next
    return valid
  }

  const validateDebounced = useDebounceFn(validate, 300)

  function setTouched(name: keyof T) {
    touched.value = { ...touched.value, [name]: true }
  }

  function resetValidation() {
    errors.value = {}
    touched.value = {}
  }

  return {
    errors,
    touched,
    validate,
    validateDebounced,
    validateField,
    setTouched,
    resetValidation,
  }
}
