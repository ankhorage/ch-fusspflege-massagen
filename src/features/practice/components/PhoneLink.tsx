import { practice } from '../constants/catalogue';

/*** Render the canonical telephone action with an accessible decorative handset icon. */
export function PhoneLink({ className, label }: { className?: string; label?: string }) {
  return (
    <a aria-label={label ?? practice.phone} className={className} href={practice.tel}>
      <TelephoneIcon />
      <span>{label ?? practice.phone}</span>
    </a>
  );
}

/*** Render the lightweight outline handset icon used by canonical telephone actions. */
function TelephoneIcon() {
  return (
    <svg aria-hidden="true" className="phone-icon" fill="none" viewBox="0 0 24 24">
      <path
        d="M5.1 3.9c.6-.6 1.6-.6 2.2 0l1.6 1.6c.5.5.6 1.2.3 1.8L8 9.4a14.2 14.2 0 0 0 6.6 6.6l2.1-1.2c.6-.3 1.3-.2 1.8.3l1.6 1.6c.6.6.6 1.6 0 2.2l-1.1 1.1c-.9.9-2.3 1.2-3.5.7A18.7 18.7 0 0 1 3.3 8.5C2.8 7.3 3.1 5.9 4 5l1.1-1.1Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}
