const Icon = ({ size, width = 2.4, children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{children}</svg>
)

export const Prev = () => <Icon size={20}><path d="m15 6-6 6 6 6" /></Icon>
export const Next = () => <Icon size={20}><path d="m9 6 6 6-6 6" /></Icon>
export const Check = ({ size, ...rest }) => <Icon size={size} width={3} {...rest}><path d="m5 12.5 4.5 4.5L19 7.5" /></Icon>
export const Go = ({ width }) => <Icon size={19} width={width}><path d="m9 5 7 7-7 7" /></Icon>
export const Pin = ({ size, width }) => <Icon size={size} width={width}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Icon>
export const Day = () => <Icon size={18} width={2}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></Icon>
export const Clock = () => <Icon size={18} width={2}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Icon>
export const Filter = () => <Icon size={16} width={2.2}><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></Icon>
export const Eye = () => <Icon size={22} width={2}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></Icon>
export const Tube = () => <Icon size={18} width={2}><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" /></Icon>
export const Play = () => <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2v9.6L10.6 6z" fill="#dc2626" /></svg>
