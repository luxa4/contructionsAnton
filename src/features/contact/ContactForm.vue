<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { ContactFormData } from '@/types'
import { useFormValidation } from '@/composables'
import { useAppStore } from '@/store'
import AppButton from '@/components/ui/AppButton.vue'

const emit = defineEmits<{ submit: [data: ContactFormData] }>()
const store = useAppStore()

const formData = reactive<ContactFormData>({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
})

const rules = {
  name: { required: true, minLength: 2, maxLength: 100 },
  email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  phone: { maxLength: 20 },
  subject: { required: true, minLength: 2, maxLength: 200 },
  message: { required: true, minLength: 10, maxLength: 2000 },
}

const { errors, validate, setTouched, resetValidation } = useFormValidation(
  rules,
  formData as unknown as Record<string, unknown>
)

const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref<string | null>(null)

async function onSubmit() {
  submitError.value = null
  if (!validate(formData as unknown as Record<string, unknown>)) return

  isSubmitting.value = true
  try {
    // Simulate API call - replace with real endpoint
    await new Promise((r) => setTimeout(r, 800))
    emit('submit', { ...formData })
    submitSuccess.value = true
    store.setContactFormSubmitted(true)
    Object.assign(formData, { name: '', email: '', phone: '', subject: '', message: '' })
    resetValidation()
  } catch (e) {
    submitError.value = 'Не удалось отправить. Попробуйте позже.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form
    class="contact-form"
    method="post"
    @submit.prevent="onSubmit"
  >
    <p v-if="submitSuccess" class="contact-form__success" role="status">
      Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
    </p>
    <p v-if="submitError" class="contact-form__error" role="alert">
      {{ submitError }}
    </p>

    <div class="contact-form__grid">
      <div class="contact-form__field">
        <label for="contact-name" class="contact-form__label">
          Имя <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          v-model="formData.name"
          type="text"
          name="name"
          autocomplete="name"
          required
          aria-required="true"
          :aria-invalid="!!errors.name"
          :aria-describedby="errors.name ? 'contact-name-error' : undefined"
          class="contact-form__input"
          :class="{ 'contact-form__input--error': errors.name }"
          @blur="setTouched('name')"
        />
        <span
          v-if="errors.name"
          id="contact-name-error"
          class="contact-form__error-msg"
          role="alert"
        >
          {{ errors.name }}
        </span>
      </div>

      <div class="contact-form__field">
        <label for="contact-email" class="contact-form__label">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          v-model="formData.email"
          type="email"
          name="email"
          autocomplete="email"
          required
          aria-required="true"
          :aria-invalid="!!errors.email"
          :aria-describedby="errors.email ? 'contact-email-error' : undefined"
          class="contact-form__input"
          :class="{ 'contact-form__input--error': errors.email }"
          @blur="setTouched('email')"
        />
        <span
          v-if="errors.email"
          id="contact-email-error"
          class="contact-form__error-msg"
          role="alert"
        >
          {{ errors.email }}
        </span>
      </div>

      <div class="contact-form__field">
        <label for="contact-phone" class="contact-form__label">Телефон</label>
        <input
          id="contact-phone"
          v-model="formData.phone"
          type="tel"
          name="phone"
          autocomplete="tel"
          :aria-invalid="!!errors.phone"
          class="contact-form__input"
          :class="{ 'contact-form__input--error': errors.phone }"
          @blur="setTouched('phone')"
        />
        <span v-if="errors.phone" class="contact-form__error-msg" role="alert">
          {{ errors.phone }}
        </span>
      </div>

      <div class="contact-form__field contact-form__field--full">
        <label for="contact-subject" class="contact-form__label">
          Тема <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-subject"
          v-model="formData.subject"
          type="text"
          name="subject"
          required
          aria-required="true"
          :aria-invalid="!!errors.subject"
          class="contact-form__input"
          :class="{ 'contact-form__input--error': errors.subject }"
          @blur="setTouched('subject')"
        />
        <span v-if="errors.subject" class="contact-form__error-msg" role="alert">
          {{ errors.subject }}
        </span>
      </div>

      <div class="contact-form__field contact-form__field--full">
        <label for="contact-message" class="contact-form__label">
          Сообщение <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          v-model="formData.message"
          name="message"
          rows="5"
          required
          aria-required="true"
          :aria-invalid="!!errors.message"
          :aria-describedby="errors.message ? 'contact-message-error' : undefined"
          class="contact-form__input contact-form__textarea"
          :class="{ 'contact-form__input--error': errors.message }"
          @blur="setTouched('message')"
        />
        <span
          v-if="errors.message"
          id="contact-message-error"
          class="contact-form__error-msg"
          role="alert"
        >
          {{ errors.message }}
        </span>
      </div>
    </div>

    <div class="contact-form__actions">
      <AppButton type="submit" :loading="isSubmitting" :disabled="isSubmitting">
        Отправить
      </AppButton>
    </div>
  </form>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.contact-form {
  max-width: 36rem;
}

.contact-form__success {
  padding: $space-4;
  margin-bottom: $space-4;
  background: rgba(52, 211, 153, 0.2);
  color: #a7f3d0;
  border: 1px solid $color-success;
  border-radius: 6px;
}

.contact-form__error {
  padding: $space-4;
  margin-bottom: $space-4;
  background: rgba(248, 113, 113, 0.2);
  color: $color-error;
  border: 1px solid $color-error;
  border-radius: 6px;
}

.contact-form__grid {
  display: grid;
  gap: $space-4;
  margin-bottom: $space-6;

  @include tablet {
    grid-template-columns: 1fr 1fr;
  }
}

.contact-form__field--full {
  @include tablet {
    grid-column: 1 / -1;
  }
}

.contact-form__label {
  display: block;
  margin-bottom: $space-2;
  font-weight: $font-weight-medium;
  color: $color-text;
}

.contact-form__input {
  width: 100%;
  padding: $space-2 $space-3;
  font-size: $font-size-base;
  color: $color-text;
  border: 1px solid $color-border;
  border-radius: 6px;
  background: $color-background-alt;
  transition: border-color $transition-fast, box-shadow $transition-fast;

  &:focus-visible {
    border-color: $color-primary;
    box-shadow: 0 0 0 3px $color-primary-light;
  }

  &.contact-form__input--error {
    border-color: $color-error;
  }
}

.contact-form__textarea {
  min-height: 8rem;
  resize: vertical;
}

.contact-form__error-msg {
  display: block;
  margin-top: $space-1;
  font-size: $font-size-sm;
  color: $color-error;
}

.contact-form__actions {
  margin-top: $space-4;
}
</style>
