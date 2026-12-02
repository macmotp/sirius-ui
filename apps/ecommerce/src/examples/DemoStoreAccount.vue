<script setup lang="ts">
import { ref } from 'vue'
import { SLoginForm, SRegisterForm, type SLoginValue, type SRegisterValue } from '@macmotp/sirius-ui-auth'
import { SButton, SDialog, SIcon } from '@macmotp/sirius-ui-vue'

defineProps<{ label: string }>()

const open = ref(false)
const registering = ref(false)
const status = ref('')
const login = ref<SLoginValue>({ email: '', password: '', remember: false })
const registration = ref<SRegisterValue>({ name: '', email: '', password: '', passwordConfirmation: '' })

function reset() {
  registering.value = false
  status.value = ''
  login.value = { email: '', password: '', remember: false }
  registration.value = { name: '', email: '', password: '', passwordConfirmation: '' }
}

function switchForm() {
  status.value = ''
  registering.value = !registering.value
}
</script>

<template>
  <SButton variant="ghost" size="sm" icon-only :aria-label="label" aria-haspopup="dialog" @click="open = true">
    <SIcon name="user" />
  </SButton>
  <SDialog v-model:open="open" :title="registering ? 'Create an account' : 'Sign in'" description="Account preview. Use sample details here." size="sm" lang="en" @close="reset">
    <SRegisterForm v-if="registering" v-model="registration" :status="status" @submit="status = 'Demo submission complete.'" />
    <SLoginForm v-else v-model="login" :status="status" @submit="status = 'Demo submission complete.'" />
    <template #footer>
      <SButton variant="ghost" size="sm" @click="switchForm">{{ registering ? 'Sign in' : 'Create an account' }}</SButton>
    </template>
  </SDialog>
</template>
