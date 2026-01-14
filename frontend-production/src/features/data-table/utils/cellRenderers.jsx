import { format } from 'date-fns';

/**
 * Pre-built cell renderers for common data types
 */

export const TextRenderer = ({ getValue }) => {
  const value = getValue();
  return value ?? '-';
};

export const NumberRenderer = ({ getValue, options = {} }) => {
  const value = getValue();
  if (value == null) return '-';
  return new Intl.NumberFormat(options.locale, options).format(value);
};

export const CurrencyRenderer = ({ getValue, currency = 'USD', locale = 'en-US' }) => {
  const value = getValue();
  if (value == null) return '-';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(value);
};

export const PercentRenderer = ({ getValue, decimals = 0 }) => {
  const value = getValue();
  if (value == null) return '-';
  return `${(value * 100).toFixed(decimals)}%`;
};

export const DateRenderer = ({ getValue, dateFormat = 'MMM dd, yyyy' }) => {
  const value = getValue();
  if (!value) return '-';
  try {
    return format(new Date(value), dateFormat);
  } catch {
    return value;
  }
};

export const DateTimeRenderer = ({ getValue, dateFormat = 'MMM dd, yyyy HH:mm' }) => {
  return DateRenderer({ getValue, dateFormat });
};

export const BooleanRenderer = ({ getValue, trueLabel = 'Yes', falseLabel = 'No' }) => {
  const value = getValue();
  return (
    <span
      className={
        value
          ? 'text-green-600 dark:text-green-400'
          : 'text-gray-400 dark:text-gray-500'
      }
    >
      {value ? trueLabel : falseLabel}
    </span>
  );
};

export const BadgeRenderer = ({ getValue, variantMap = {} }) => {
  const value = getValue();
  const config = variantMap[value] || { label: value, variant: 'default' };
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    primary: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    danger: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[config.variant] || variantClasses.default
        }`}
    >
      {config.label || value}
    </span>
  );
};

export const LinkRenderer = ({ getValue, row, href, target = '_self', label }) => {
  const value = getValue();
  const linkHref = typeof href === 'function' ? href(row.original) : href || value;
  const linkLabel = typeof label === 'function' ? label(row.original) : label || value;

  return (
    <a
      href={linkHref}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline"
    >
      {linkLabel}
    </a>
  );
};

export const TruncateRenderer = ({ getValue, maxLength = 50 }) => {
  const value = getValue();
  if (!value) return '-';
  const stringValue = String(value);
  if (stringValue.length <= maxLength) return stringValue;
  return (
    <span title={stringValue}>{stringValue.substring(0, maxLength)}...</span>
  );
};

export const ImageRenderer = ({ getValue, alt = '', size = 32 }) => {
  const src = getValue();
  if (!src) return '-';
  return (
    <img
      src={src}
      alt={alt}
      className="rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  );
};

export const AvatarRenderer = ({ getValue, row, nameKey = 'name', size = 32 }) => {
  const src = getValue();
  const name = row?.original?.[nameKey] || '';
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className="rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 flex items-center justify-center font-medium text-xs"
      style={{ width: size, height: size }}
    >
      {initials || '?'}
    </div>
  );
};

export const ProgressRenderer = ({ getValue, max = 100, showLabel = true }) => {
  const value = getValue();
  if (value == null) return '-';
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary-500 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-gray-500 dark:text-gray-400 w-10 text-right">
          {percentage.toFixed(0)}%
        </span>
      )}
    </div>
  );
};

export default {
  TextRenderer,
  NumberRenderer,
  CurrencyRenderer,
  PercentRenderer,
  DateRenderer,
  DateTimeRenderer,
  BooleanRenderer,
  BadgeRenderer,
  LinkRenderer,
  TruncateRenderer,
  ImageRenderer,
  AvatarRenderer,
  ProgressRenderer,
};
