export default function ContentWrapper({ children, className = "" }) {
    return (
        <div className={`content-wrapper ${className}`}>
            {children}
        </div>
    )
}