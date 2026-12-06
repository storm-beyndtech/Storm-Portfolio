type IconProps = { className?: string }

export function DownloadIcon({ className = "ar-icon" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
    </svg>
  )
}

export function ExternalIcon({ className = "ar-icon" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
      <path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
    </svg>
  )
}

export function NextIcon({ className = "ar-icon" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
      <path d="M2.5 8h10M9 4.5 12.5 8 9 11.5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
    </svg>
  )
}

export function GithubIcon({ className = "ar-icon" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M8 1.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.46-.15.46-.33v-1.16c-1.89.41-2.29-.91-2.29-.91-.31-.79-.76-.99-.76-.99-.62-.43.05-.42.05-.42.69.05 1.05.71 1.05.71.61 1.04 1.6.74 1.99.57.06-.44.24-.74.43-.91-1.51-.17-3.1-.76-3.1-3.36 0-.74.26-1.35.7-1.83-.07-.17-.3-.87.07-1.81 0 0 .57-.18 1.86.7a6.45 6.45 0 0 1 3.38 0c1.29-.88 1.86-.7 1.86-.7.37.94.14 1.64.07 1.81.44.48.7 1.09.7 1.83 0 2.61-1.6 3.19-3.11 3.36.25.21.47.62.47 1.25v1.86c0 .18.12.39.47.33A6.8 6.8 0 0 0 8 1.2Z"
      />
    </svg>
  )
}

export function XIcon({ className = "ar-icon" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.3 1.5h2.3l-5 5.7 5.9 7.8h-4.6l-3.6-4.7-4.1 4.7H1l5.4-6.1L.8 1.5h4.7l3.3 4.4 3.5-4.4Zm-.8 12.1h1.3L4.1 2.8H2.7l8.8 10.8Z"
      />
    </svg>
  )
}
