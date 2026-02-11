type SocialLinkProps = {
    href: string;
    label: string;
    children: React.ReactNode;
};

export default function SocialLink({href, label, children}: SocialLinkProps){
    return (
        <a 
        href={href}
        target="_blank" 
        rel="noopener noreferrer"
        aria-label={label}>
        <div className={`p-4 flex justify-center text-5xl`}>
            {children}
        </div>
    </a>
    )
}