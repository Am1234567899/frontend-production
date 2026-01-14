import { useState, forwardRef, memo } from "react";
import classNames from "classnames";
import { CrossIcon } from "../../../assets/SVGIcons/CommonIcon";

const ButtonWithIcon = forwardRef(({
            className = "",
            text = "Button",
            Icon = null,
            iconSize = 16,
            isSelected = false,
            showClearButton = false,
            onClearHandler = () => { },
            ...props
        },
        ref
    ) => {
        const [isHovered, setIsHovered] = useState(false);
        return (
            <div className="relative w-fit">
                <div
                    ref={ref}
                    role="tab"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    aria-selected={isSelected}
                    className={classNames(
                        "inline-flex items-center justify-center gap-x-[5px] px-2 py-1 cursor-pointer rounded border-[0.5px] transition-all duration-200",
                        {
                            // Normal state
                            "text-gray-600 dark:text-gray-400 border-gray-300 dark:border-dark-200 ": !isSelected && !isHovered,
                            // Selected state
                            "text-primary-600 dark:text-primary-400 border-primary-500 dark:border-primary-600 bg-inherit ": isSelected,
                            // Hover state (only when not selected)
                            "text-primary-600 dark:text-primary-400 border-gray-300 dark:border-dark-200 ": isHovered && !isSelected,
                        },
                        className
                    )}
                    {...props}
                >
                    {/* Icon */}
                    {Icon && (
                        <Icon
                            width={iconSize}
                            height={iconSize}
                            className={classNames({
                                "text-gray-600 dark:text-gray-400": !isSelected && !isHovered,
                                "text-primary-600 dark:text-primary-400": isSelected || isHovered,
                            })}
                        />
                    )}

                    {/* Text */}
                    {text && (
                        <span
                            className={classNames(
                                "capitalize font-normal text-sm leading-4 tracking-[0.034px]",
                                {
                                    "flex items-center gap-x-[5px] h-full": showClearButton,
                                }
                            )}
                        >
                            {text}
                            {showClearButton && (
                                <span
                                    className="pl-[5px] relative flex items-center h-full"
                                    onClick={onClearHandler}
                                >
                                    <CrossIcon
                                        className={classNames({
                                            "text-gray-600 dark:text-gray-400": !isSelected && !isHovered,
                                            "text-primary-600 dark:text-primary-400": isSelected || isHovered,
                                        })}
                                    />
                                    <span
                                        className={classNames(
                                            "absolute right-full -top-1 w-px h-[calc(100%+8px)]",
                                            {
                                                "bg-gray-300 dark:bg-dark-200": !isSelected && !isHovered,
                                                "bg-primary-500 dark:bg-primary-600": isSelected,
                                            }
                                        )}
                                    />
                                </span>
                            )}
                        </span>
                    )}
                </div>
            </div>
        );
    }
);

ButtonWithIcon.displayName = "ButtonWithIcon";
export default memo(ButtonWithIcon);
