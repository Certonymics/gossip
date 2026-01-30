import React, { Suspense } from 'react';
import { CheckCircle } from 'react-feather';
import { ErrorBoundary } from 'react-error-boundary';
import { useCertonymisedStatus } from '../../hooks/useCertonymisedStatus';

interface CertonymisedBadgeProps {
  accountId?: string | null;
  size?: keyof typeof sizeClasses;
  className?: string;
}

const sizeClasses = {
  sm: 'size-3.5',
  md: 'size-4',
  lg: 'size-5',
} as const;

const CertonymisedBadgeContent: React.FC<CertonymisedBadgeProps> = ({
  accountId,
  size = 'md',
  className = '',
}) => {
  const isCertonymised = useCertonymisedStatus(accountId);

  if (!isCertonymised) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center ${className}`}
      title="Certonymised"
    >
      <CheckCircle
        className={`${sizeClasses[size]} text-blue-500 shrink-0`}
        aria-hidden="true"
      />
      <span className="sr-only">Certonymised</span>
    </span>
  );
};

const CertonymisedBadge: React.FC<CertonymisedBadgeProps> = props => (
  <ErrorBoundary
    fallbackRender={() => null}
    onError={error => {
      console.error('Failed to load certonymised status:', error);
    }}
  >
    <Suspense fallback={null}>
      <CertonymisedBadgeContent {...props} />
    </Suspense>
  </ErrorBoundary>
);

export default CertonymisedBadge;
