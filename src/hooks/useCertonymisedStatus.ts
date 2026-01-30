import { use, useMemo } from 'react';
import { getCertonymisedStatus } from '../services/certonymisation';

export function useCertonymisedStatus(accountId?: string | null): boolean {
  const statusPromise = useMemo(() => {
    if (!accountId) {
      return Promise.resolve(false);
    }
    return getCertonymisedStatus(accountId);
  }, [accountId]);

  return use(statusPromise);
}
