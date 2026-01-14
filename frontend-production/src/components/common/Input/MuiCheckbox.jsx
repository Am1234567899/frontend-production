import { useState, forwardRef } from 'react';
import { Checkbox } from '@mui/material';
import classNames from 'classnames';

// Unchecked icon - rounded rectangle
const CheckBoxBefore = ({ className = '' }) => (
    <svg
        width="19"
        height="19"
        viewBox="0 0 19 19"
        fill="none"
        className={className}
    >
        <rect
            x="0.5"
            y="0.5"
            width="18"
            height="18"
            rx="5.5"
            stroke="currentColor"
            strokeOpacity="0.7"
        />
    </svg>
);

// Checked icon - rounded rectangle with checkmark
const CheckBoxAfter = ({ className = '' }) => (
    <svg
        width="21"
        height="21"
        viewBox="0 0 21 21"
        fill="none"
        className={className}
    >
        <rect
            x="1"
            y="1"
            width="19"
            height="19"
            rx="6"
            stroke="currentColor"
        />
        <path
            d="M5 10.6667L8.3871 14L15.5 7"
            stroke="currentColor"
            strokeWidth="2"
        />
    </svg>
);

const MuiCheckbox = forwardRef(({
    checked = false,
    onChange,
    disabled = false,
    className = '',
}, ref) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={classNames('inline-flex items-center', className)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Checkbox
                ref={ref}
                checked={checked}
                disabled={disabled}
                onChange={onChange}
                sx={{
                    p: 0,
                    width: '20px',
                    height: '20px',
                    '& .MuiSvgIcon-root': {
                        fontSize: '20px',
                    },
                    '&.MuiButtonBase-root': {
                        minWidth: '0',
                        minHeight: '0',
                        p: 'unset',
                    },
                    '&:hover': {
                        backgroundColor: 'transparent',
                    },
                }}
                icon={
                    <CheckBoxBefore
                        className={classNames(
                            'transition-colors duration-200',
                            {
                                'text-primary-500': isHovered && !disabled,
                                'text-gray-400 dark:text-gray-500': !isHovered || disabled,
                                'opacity-50': disabled,
                            }
                        )}
                    />
                }
                checkedIcon={
                    <CheckBoxAfter
                        className={classNames(
                            'transition-colors duration-200 text-primary-500',
                            {
                                'opacity-50': disabled,
                            }
                        )}
                    />
                }
                className={classNames({
                    'cursor-not-allowed': disabled,
                    'cursor-pointer': !disabled,
                })}
            />
        </div>
    );
});

MuiCheckbox.displayName = 'MuiCheckbox';

export default MuiCheckbox;
