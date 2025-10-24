export interface LabelTag {
  text: string;
}

export type RecordType = 'LDAP' | 'Локальная';

export interface Account {
  id: string;
  labels: LabelTag[];
  recordType: RecordType;
  login: string;
  password: string | null;
  labelsInput?: string;
}

export interface ValidationErrors {
  login: boolean;
  password: boolean;
}
