// Cache certonymisation checks for a short window to avoid repeated requests.
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

type CertonymisedCacheEntry = {
  value?: boolean;
  updatedAt?: number;
  inFlight?: Promise<boolean>;
};

const certonymisedCache = new Map<string, CertonymisedCacheEntry>();

/**
 * Fetch certonymisation status for an account.
 * Replace with a real backend lookup when available.
 */
async function fetchCertonymisedStatus(_accountId: string): Promise<boolean> {
  // TODO: Replace with real certonymisation status lookup.
  return true;
}

/**
 * Return cached certonymisation status or fetch it if missing/expired.
 * Deduplicates in-flight requests per account id.
 */
export async function getCertonymisedStatus(
  accountId: string
): Promise<boolean> {
  const now = Date.now();
  const cached = certonymisedCache.get(accountId);

  if (
    cached?.value !== undefined &&
    cached.updatedAt !== undefined &&
    now - cached.updatedAt < CACHE_TTL_MS
  ) {
    return cached.value;
  }

  if (cached?.inFlight) {
    return cached.inFlight;
  }

  const inFlight = fetchCertonymisedStatus(accountId)
    .then(value => {
      certonymisedCache.set(accountId, {
        value,
        updatedAt: Date.now(),
      });
      return value;
    })
    .finally(() => {
      const entry = certonymisedCache.get(accountId);
      if (entry?.inFlight) {
        certonymisedCache.set(accountId, {
          value: entry.value,
          updatedAt: entry.updatedAt,
        });
      }
    });

  certonymisedCache.set(accountId, {
    value: cached?.value,
    updatedAt: cached?.updatedAt,
    inFlight,
  });

  return inFlight;
}

/**
 * Seed the cache with a known certonymisation status.
 */
export function primeCertonymisedStatus(
  accountId: string,
  value: boolean
): void {
  certonymisedCache.set(accountId, {
    value,
    updatedAt: Date.now(),
  });
}

/**
 * Clear cached certonymisation status for one account or all accounts.
 */
export function clearCertonymisedCache(accountId?: string): void {
  if (accountId) {
    certonymisedCache.delete(accountId);
    return;
  }

  certonymisedCache.clear();
}
