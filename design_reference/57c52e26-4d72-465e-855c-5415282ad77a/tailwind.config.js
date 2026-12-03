// Every color resolves to a CSS variable from index.css (light + [data-theme="dark"]).
export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        surface: 'var(--surface)',
        primary: 'var(--primary)',
        accent: 'var(--accent)',
        'accent-light': 'var(--accent-light)',
        text: 'var(--text)',
        'text-secondary': 'var(--text-secondary)',
        border: 'var(--border)',
        'on-accent': 'var(--on-accent)',
        'primary-hover': 'var(--primary-hover)',
        'primary-pressed': 'var(--primary-pressed)',
        'primary-light': 'var(--primary-light)',
        'accent-hover': 'var(--accent-hover)',
        'accent-pressed': 'var(--accent-pressed)',
        'text-muted': 'var(--text-muted)',
        'text-subtle': 'var(--text-subtle)',
        muted: 'var(--text-muted)',
        subtle: 'var(--text-subtle)',
        divider: 'var(--divider)',
        'on-primary': 'var(--on-primary)',
        success: 'var(--success)',
        'success-light': 'var(--success-light)',
        warning: 'var(--warning)',
        'warning-light': 'var(--warning-light)',
        error: 'var(--error)',
        'error-light': 'var(--error-light)',
        scrim: 'var(--scrim)',
        'color-primary': 'var(--primary)',
        'color-accent': 'var(--accent)',
        'color-accent-light': 'var(--accent-light)',
        'color-background': 'var(--background)',
        'color-surface': 'var(--surface)',
        'color-text-primary': 'var(--text)',
        'color-text-secondary': 'var(--text-secondary)',
        'color-border': 'var(--border)',
        'color-divider': 'var(--divider)',
        'color-on-primary': 'var(--on-primary)',
        'color-on-accent': 'var(--on-accent)',
        'color-success': 'var(--success)',
        'color-success-light': 'var(--success-light)',
        'color-warning': 'var(--warning)',
        'color-warning-light': 'var(--warning-light)',
        'color-error': 'var(--error)',
        'color-error-light': 'var(--error-light)'
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        sheet: 'var(--shadow-sheet)',
        fab: 'var(--shadow-fab)'
      },
      fontFamily: {
        heading: ['Cairo', 'Tahoma', 'Arial', 'sans-serif'],
        body: ['Cairo', 'Tahoma', 'Arial', 'sans-serif']
      },
      width: {
        device: 'var(--device-width)'
      },
      height: {
        device: 'var(--device-height)'
      }
    }
  }
}
