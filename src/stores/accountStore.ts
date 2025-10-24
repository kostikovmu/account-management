import { defineStore } from 'pinia';
import type { Account } from '../types/account';

interface AccountState {
  accounts: Account[];
}

export const useAccountStore = defineStore('accounts', {
  state: (): AccountState => ({
    accounts: []
  }),

  actions: {
    addAccount(account: Account) {
      this.accounts.push(account);
    },

    updateAccount(id: string, updatedAccount: Partial<Account>) {
      const index = this.accounts.findIndex(acc => acc.id === id);
      if (index !== -1) {
        this.accounts[index] = { ...this.accounts[index], ...updatedAccount };
      }
    },

    deleteAccount(id: string) {
      const index = this.accounts.findIndex(acc => acc.id === id);
      if (index !== -1) {
        this.accounts.splice(index, 1);
      }
    }
  },

  persist: true
});
