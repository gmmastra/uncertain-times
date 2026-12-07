import React from 'react';

export default function Parley() {
    const pageTitle = "Welcome to My Page";
    const subtitle = "This is a simple React component using JSX.";

    return (
        <main style={{ padding: '2rem', fontFamily: 'sans-serif', lineHeight: '1.6' }}>
            <h2>{pageTitle}</h2>
            <p>{subtitle}</p>
        </main>
    );
}
