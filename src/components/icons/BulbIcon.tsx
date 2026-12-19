type IconProps = {
  className?: string;
};

export function BulbIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M12 2.5C8.41 2.5 5.5 5.41 5.5 9c0 2.3 1.2 4.32 3.02 5.47.4.25.68.68.68 1.16V17h5.6v-1.37c0-.48.28-.91.68-1.16A6.48 6.48 0 0 0 18.5 9c0-3.59-2.91-6.5-6.5-6.5Z"
        fill="currentColor"
      />
      <path
        d="M9.4 18.2h5.2c.33 0 .6.27.6.6s-.27.6-.6.6H9.4a.6.6 0 1 1 0-1.2Zm.7 2.1h3.8c.33 0 .6.27.6.6s-.27.6-.6.6h-3.8a.6.6 0 1 1 0-1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
