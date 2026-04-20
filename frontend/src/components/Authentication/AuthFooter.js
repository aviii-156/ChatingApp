import React from 'react';

const AuthFooter = () => {
    return (
        <footer className="w-full py-12 px-8 bg-surface-container-low flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
                <span className="font-headline font-black text-on-surface tracking-tighter">Talk-Space</span>
                <span className="hidden md:block w-px h-4 bg-outline-variant opacity-30"></span>
                <p className="font-body text-xs uppercase tracking-widest text-on-surface-variant">© 2024 Talk-Space. Designed for human connection.</p>
            </div>
            <div className="flex gap-8">
                <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/">Privacy Policy</a>
                <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/">Terms of Service</a>
                <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/">Help Center</a>
            </div>
        </footer>
    );
};

export default AuthFooter;