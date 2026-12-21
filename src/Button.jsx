import './Button.css'
function Button({ children, variant = 'primary', onClick, disabled, style, type = 'button' }) {
  return (
    <button
      type={type}
      className={`btn btn--${variant}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  )
}
export default Button