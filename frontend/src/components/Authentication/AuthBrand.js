import React from 'react';

const AuthBrand = () => {
    return (
        <section className="hidden md:flex relative w-1/2 bg-surface-container-low p-12 flex-col justify-between overflow-hidden">
            {/* Brand Logo */}
            <div className="relative z-10">
                <span className="font-headline text-2xl font-bold tracking-tighter text-primary">Talk-Space</span>
            </div>
            {/* Hero Content */}
            <div className="relative z-10 max-w-lg">
                <h1 className="font-headline text-5xl font-extrabold text-on-surface leading-tight text-editorial mb-6">
                    A sanctuary for <span className="text-primary italic">genuine</span> dialogue.
                </h1>
                <p className="text-on-surface-variant text-lg leading-relaxed font-light">
                    Experience conversations in a space designed for human heat, not mechanical efficiency. Every interaction is treated with reverence.
                </p>
            </div>
            {/* Footer-ish branding */}
            <div className="relative z-10">
                <p className="text-on-surface-variant text-xs uppercase tracking-widest font-bold">Editorial No. 04 / Sanctuary Edition</p>
            </div>
            {/* Abstract Background Visual */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <img className="w-full h-full object-cover" alt="abstract organic shapes with soft flowing lines in warm beige and blue tones with subtle paper texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYhOs3ybPC1qfhNbykGKokPzKF9QgrzPXaqqbGaAZdMTdcmaNDZDYqmG_YXI8eyg_puMx7gkCSyFrCaN9NjNG0zVg7SDuXFhUcu6bNKlsyQqXaBmSn8BE4yK00pk2ckWUwHtOo4xscAWPylZTHwlgMtZknN-8VmE2w6103fhkc_yr0KHQZviNFncnJwL7Vq8oRKJ2EA-Nyxl6d1H_xCfhY4ABUN4n18h99yjJFsE3dtVAu8UfedEme_o0IO7L22eK_p0pScRC3XQ" />
            </div>
            {/* Overlapping Surface Decor */}
            <div className="absolute -right-20 top-1/4 w-64 h-64 bg-surface-container rounded-full blur-3xl opacity-50"></div>
        </section>
    );
};

export default AuthBrand;