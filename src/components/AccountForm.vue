<template>
  <div class="account-form">
    <div class="form-header">
      <h2>Учетные записи</h2>
      <Button 
        icon="pi pi-plus" 
        @click="addNewAccount"
        severity="success"
        rounded
        aria-label="Добавить учетную запись"
      />
    </div>

    <div class="label-hint">
      <small>Подсказка: В поле "Метка" введите теги через точку с запятой (;)</small>
    </div>

    <div v-if="accountStore.accounts.length === 0" class="no-accounts">
      <p>Нет учетных записей. Нажмите "+" чтобы добавить новую.</p>
    </div>

    <div class="accounts-list">
      <AccountRecord
        v-for="account in accountStore.accounts"
        :key="account.id"
        :account="account"
        @delete="deleteAccount"
        @update="updateAccount"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAccountStore } from '../stores/accountStore';
import AccountRecord from './AccountRecord.vue';
import Button from 'primevue/button';
import type { Account } from '../types/account';

const accountStore = useAccountStore();

function addNewAccount() {
  const newAccount: Account = {
    id: crypto.randomUUID(),
    labels: [],
    recordType: 'Локальная',
    login: '',
    password: '',
    labelsInput: ''
  };
  accountStore.addAccount(newAccount);
}

function deleteAccount(id: string) {
  accountStore.deleteAccount(id);
}

function updateAccount(id: string, updatedData: Partial<Account>) {
  accountStore.updateAccount(id, updatedData);
}
</script>

<style scoped>
.account-form {
  width: 100%;
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e5e7eb;
}

.form-header h2 {
  margin: 0;
  color: #1f2937;
  font-size: 1.75rem;
}

.label-hint {
  margin-bottom: 1.5rem;
  padding: 0.75rem;
  background-color: #eff6ff;
  border-left: 4px solid #3b82f6;
  border-radius: 4px;
}

.label-hint small {
  color: #1e40af;
}

.no-accounts {
  text-align: center;
  padding: 3rem 1rem;
  color: #6b7280;
}

.accounts-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
</style>
