import { CardProvider, useCardContext } from '../../../contexts/CardContext';

const MainCard = ({ children, className = '', padding = true, hover = false }) => {
    const { isNested } = useCardContext();

    // Base classes with dynamic styles based on nesting
    const baseClasses = isNested
        ? ''
        : 'rounded-lg bg-bg_light_main_2/50 dark:bg-bg_dark_main_2  shadow-light_shadow_1 dark:shadow-dark_shadow_1 ';

    const paddingClasses = padding ? 'py-3' : '';
    const hoverClasses = hover ? 'hover:shadow-md transition-shadow duration-200' : '';

    return (
        <CardProvider>
            <div className={`${baseClasses} ${paddingClasses} ${hoverClasses} ${className}`}>
                {children}
            </div>
        </CardProvider>
    );
};

export default MainCard;
