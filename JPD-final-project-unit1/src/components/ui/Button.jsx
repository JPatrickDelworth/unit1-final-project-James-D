import './Button.css';

function Button({ children, className = "", type = "button", ...props }) {
    const buttonClassName = `reuse-button ${className}`.trim();

    return (
        <button type={type} className={buttonClassName} {...props}>
            {children}
        </button>
    );
}

export default Button;
