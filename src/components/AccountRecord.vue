<template>
  <div class="account-record">
      <div class="field-group">
        <label for="labels">Метка</label>
        <InputText
          id="labels"
          v-model="localLabelsInput"
          @blur="handleLabelsBlur"
          placeholder="Введите метки через ;"
          :maxlength="50"
          class="full-width"
        />
        <small class="field-info">Максимум 50 символов</small>
      </div>

      <div class="field-group">
        <label for="recordType">Тип записи <span class="required">*</span></label>
        <Select
          id="recordType"
          v-model="localRecordType"
          :options="recordTypeOptions"
          @change="handleRecordTypeChange"
          placeholder="Выберите тип"
          class="full-width"
        />
      </div>

      <div class="field-group">
        <label for="login">Логин <span class="required">*</span></label>
        <InputText
          id="login"
          v-model="localLogin"
          @blur="handleLoginBlur"
          :class="{ 'p-invalid': errors.login }"
          placeholder="Введите логин"
          :maxlength="100"
          class="full-width"
        />
        <small class="field-info">Максимум 100 символов</small>
      </div>

      <div v-if="localRecordType === 'Локальная'" class="field-group">
        <label for="password">Пароль <span class="required">*</span></label>
        <Password
          id="password"
          v-model="localPassword"
          @blur="handlePasswordBlur"
          :class="{ 'p-invalid': errors.password }"
          placeholder="Введите пароль"
          :maxlength="100"
          :feedback="false"
          toggleMask
          class="full-width"
        />
        <small class="field-info">Максимум 100 символов</small>
      </div>
    <Button
      icon="pi pi-trash"
      @click="handleDelete"
      severity="danger"
      text
      rounded
      aria-label="Удалить"
      class="account-button"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import Password from 'primevue/password';
import Button from 'primevue/button';
import type { Account, RecordType, LabelTag, ValidationErrors } from '../types/account';

interface Props {
  account: Account;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  delete: [id: string];
  update: [id: string, data: Partial<Account>];
}>();

const recordTypeOptions: RecordType[] = ['LDAP', 'Локальная'];

const localLabelsInput = ref(props.account.labelsInput || '');
const localRecordType = ref(props.account.recordType);
const localLogin = ref(props.account.login);
const localPassword = ref(props.account.password || '');

const errors = ref<ValidationErrors>({
  login: false,
  password: false
});

watch(() => props.account, (newAccount) => {
  localLabelsInput.value = newAccount.labelsInput || '';
  localRecordType.value = newAccount.recordType;
  localLogin.value = newAccount.login;
  localPassword.value = newAccount.password || '';
}, { deep: true });

function parseLabels(input: string): LabelTag[] {
  if (!input.trim()) return [];

  return input
    .split(';')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
    .map(tag => ({ text: tag }));
}

function validateAndSave() {
  errors.value.login = !localLogin.value.trim();
  errors.value.password = localRecordType.value === 'Локальная' && !localPassword.value.trim();

  if (!errors.value.login && !errors.value.password) {
    const updateData: Partial<Account> = {
      labels: parseLabels(localLabelsInput.value),
      labelsInput: localLabelsInput.value,
      recordType: localRecordType.value,
      login: localLogin.value,
      password: localRecordType.value === 'LDAP' ? null : localPassword.value
    };

    emit('update', props.account.id, updateData);
  }
}

function handleLabelsBlur() {
  validateAndSave();
}

function handleRecordTypeChange() {
  if (localRecordType.value === 'LDAP') {
    localPassword.value = '';
    errors.value.password = false;
  }
  validateAndSave();
}

function handleLoginBlur() {
  validateAndSave();
}

function handlePasswordBlur() {
  validateAndSave();
}

function handleDelete() {
  emit('delete', props.account.id);
}
</script>

<style scoped>
.account-record {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  position: relative;
  transition: box-shadow 0.2s;
  display: flex;
  gap: 1rem;
  align-items: start;
  justify-content: space-between;
}

.account-record:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.account-button {
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  flex: 1;
}

.field-group label {
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
}

.required {
  color: #ef4444;
}

.full-width {
  width: 100%;
}

.field-info {
  color: #6b7280;
  font-size: 0.75rem;
}


:deep(.p-invalid) {
  border-color: #ef4444 !important;
}

:deep(.p-password) {
  width: 100%;
}

:deep(.p-password input) {
  width: 100%;
}

@media (max-width: 768px) {
  .account-record  {
    flex-direction: column;
  }
}
</style>
