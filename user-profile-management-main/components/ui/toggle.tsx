interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  id?: string
  'aria-label'?: string
}

export function Toggle({ checked, onChange, disabled = false, id, 'aria-label': ariaLabel }: ToggleProps) {
  return (
      <button
          type="button"
          role="switch"
          id={id}
          aria-checked={checked}
          aria-label={ariaLabel}
          disabled={disabled}
          onClick={() => !disabled && onChange(!checked)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
        disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0`}
          style={{
            background: checked ? '#8352A5' : '#D1C4DB',
            outlineColor: '#8352A5',
          }}
      >
      <span
          className="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-300"
          style={{ transform: checked ? 'translateX(26px)' : 'translateX(4px)' }}
      />
      </button>
  )
}