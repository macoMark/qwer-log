function Switch({ on, onChange, ...rest }) {
  return <button type="button" className="switch" role="switch" aria-checked={on} onClick={() => onChange(!on)} {...rest}><span /></button>
}

export default Switch
