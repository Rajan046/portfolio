import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black py-8 border-t border-white/10">
            <div className="container mx-auto px-6 text-center">
                <p className="text-gray-500 text-sm">
                    Designed & Built by <span className="text-cyan-400">Rajendra M</span>
                </p>
                <p className="text-gray-600 text-xs mt-2">
                    © {new Date().getFullYear()} All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
