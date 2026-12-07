import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import click from "../assets/sfx/click.mp3"

function CurrentDate() {
    const temp = new Date();
    temp.setFullYear(temp.getFullYear() - 700);

    const date = temp.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return <p>{date}</p>;
}

export default function Header() {
    const [hideNavbar, setHideNavbar] = useState(false);
    const lastScrollY = useRef(0);
    const navigate = useNavigate();

    // collapses navbar on scrolling
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY.current && currentScrollY > 350) {
                setHideNavbar(true);
            } else {
                setHideNavbar(false);
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const audioRef = useRef(null);

    const handleClick = (e) => {
        if (!audioRef.current) {
            audioRef.current = new Audio(click);
        }
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => { });
        navigate("/" + e.currentTarget.value);
    };

    return (
        <div className={`navbar ${hideNavbar ? 'navbar--hidden' : ''}`}>
            <div className='options'>
                <CurrentDate />
                <button value='' onClick={handleClick}>Hearsay</button>
                <button value='counsel' onClick={handleClick}>Counsel</button>
                <button value='parley' onClick={handleClick}>Parley</button>
                Edition 1 | Vol. 1
            </div>
        </div>
    );
}
