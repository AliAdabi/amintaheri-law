import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', href, onClick, type = 'button', fullWidth = false }) {
  const cls = [
    styles.btn,
    styles[variant],
    fullWidth ? styles.full : '',
  ].join(' ');

  if (href) {
    return <a href={href} className={cls}>{children}</a>;
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
