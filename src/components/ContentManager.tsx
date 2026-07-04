interface Props {
    items: string[];
    className?: string;
}

const ContentManager: React.FC<Props> = ({ items, className = '' }) => {
    return (
        <div className={className}>
            {items.map((node, index) => (
                <p key={index}>{node}</p>
            ))}
        </div>
    );
};

export default ContentManager;