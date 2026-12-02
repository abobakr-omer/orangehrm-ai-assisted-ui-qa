import { ENV } from './env';

const PREFIX = 'AIQA';
// OrangeHRM enforces a 30-character max on First/Last Name fields.
const MAX_NAME_LENGTH = 30;

function uniqueSuffix(): string {
  // Base36 timestamp + short random tail keeps the suffix compact while staying unique.
  return `${Date.now().toString(36)}${Math.floor(Math.random() * 36 ** 2).toString(36)}`;
}

export function uniqueEmployeeName(label = 'Employee'): { firstName: string; lastName: string } {
  const suffix = uniqueSuffix();
  const firstName = `${PREFIX}_${suffix}`;
  const lastName = `${PREFIX}_${label}_${suffix}`.slice(0, MAX_NAME_LENGTH);
  return { firstName, lastName };
}

export const VALID_ADMIN_CREDENTIALS = {
  username: ENV.adminUsername,
  password: ENV.adminPassword,
};

export const TEST_PREFIX = PREFIX;
