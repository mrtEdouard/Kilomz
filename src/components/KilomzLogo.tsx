type KilomzLogoProps = {
  animated?: boolean
  className?: string
}

function KilomzLogo({ animated = false, className = '' }: KilomzLogoProps) {
  return (
    <div
      className={`kilomz-logo ${animated ? 'kilomz-logo--animated' : ''} ${className}`}
      aria-label="Kilomz"
    >
      <span className="kilomz-logo__letters">kil</span>
      <span className="kilomz-logo__wheel" aria-hidden="true">
        <span className="kilomz-logo__hub" />
        <span className="kilomz-logo__spoke kilomz-logo__spoke--one" />
        <span className="kilomz-logo__spoke kilomz-logo__spoke--two" />
        <span className="kilomz-logo__spoke kilomz-logo__spoke--three" />
      </span>
      <span className="kilomz-logo__letters">m</span>
      <span className="kilomz-logo__road-letter" aria-hidden="true">
        z
        <span className="kilomz-logo__road" />
      </span>
    </div>
  )
}

export default KilomzLogo
