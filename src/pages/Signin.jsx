import React from 'react'
import { Link } from 'react-router';

const Signin = () => {
    const styles = {
        container: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#fff',
            fontFamily: "'Google Sans', 'Roboto', arial, sans-serif",
            padding: '20px'
        },
        card: {
            width: '100%',
            maxWidth: '450px',
            border: '1px solid #dadce0',
            borderRadius: '8px',
            padding: '48px 40px 36px',
            boxShadow: '0 1px 3px 0 rgba(60,64,67,0.30), 0 4px 8px 3px rgba(60,64,67,0.15)',
            backgroundColor: '#fff'
        },
        logo: {
            textAlign: 'center',
            marginBottom: '10px'
        },
        logoText: {
            fontSize: '24px',
            color: '#202124',
            fontWeight: '400',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px'
        },
        letterG: { color: '#4285f4' },
        letterO1: { color: '#ea4335' },
        letterO2: { color: '#fbbc04' },
        letterG2: { color: '#4285f4' },
        letterL: { color: '#34a853' },
        letterE: { color: '#ea4335' },
        title: {
            fontSize: '24px',
            fontWeight: '400',
            color: '#202124',
            textAlign: 'center',
            marginBottom: '10px'
        },
        subtitle: {
            fontSize: '16px',
            color: '#5f6368',
            textAlign: 'center',
            marginBottom: '32px',
            fontWeight: '400'
        },
        formGroup: {
            marginBottom: '24px'
        },
        input: {
            width: '100%',
            padding: '13px 15px',
            fontSize: '16px',
            border: '1px solid #dadce0',
            borderRadius: '4px',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            backgroundColor: '#fff',
            color: '#202124',
            boxSizing: 'border-box'
        },
        inputFocus: {
            border: '2px solid #1a73e8',
            boxShadow: '0 1px 1px 0 rgba(66,133,244,0.45), 0 1px 3px 1px rgba(66,133,244,0.30)'
        },
        button: {
            width: '100%',
            padding: '10px 24px',
            fontSize: '14px',
            fontWeight: '500',
            color: '#fff',
            backgroundColor: '#1a73e8',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s, box-shadow 0.2s',
            marginTop: '24px'
        },
        buttonHover: {
            backgroundColor: '#2b7de9',
            boxShadow: '0 1px 2px 0 rgba(66,133,244,0.45), 0 1px 3px 1px rgba(66,133,244,0.30)'
        },
        linkText: {
            textAlign: 'center',
            marginTop: '24px',
            fontSize: '14px',
            color: '#5f6368'
        },
        link: {
            color: '#1a73e8',
            textDecoration: 'none',
            fontWeight: '500'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.logo}>
                    <div style={styles.logoText}>
                        <span style={styles.letterG}>G</span>
                        <span style={styles.letterO1}>o</span>
                        <span style={styles.letterO2}>o</span>
                        <span style={styles.letterG2}>g</span>
                        <span style={styles.letterL}>l</span>
                        <span style={styles.letterE}>e</span>
                    </div>
                </div>

                <h1 style={styles.title}>Sign in</h1>
                <p style={styles.subtitle}>to continue to our app</p>

                <div style={styles.formGroup}>
                    <input
                        type="email"
                        placeholder='Email'
                        style={styles.input}
                        onFocus={(e) => e.target.style.border = '2px solid #1a73e8'}
                        onBlur={(e) => e.target.style.border = '1px solid #dadce0'}
                    />
                </div>

                <div style={styles.formGroup}>
                    <input
                        type="password"
                        placeholder='Password'
                        style={styles.input}
                        onFocus={(e) => e.target.style.border = '2px solid #1a73e8'}
                        onBlur={(e) => e.target.style.border = '1px solid #dadce0'}
                    />
                </div>

                <button
                    style={styles.button}
                    onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#2b7de9';
                        e.target.style.boxShadow = '0 1px 2px 0 rgba(66,133,244,0.45), 0 1px 3px 1px rgba(66,133,244,0.30)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = '#1a73e8';
                        e.target.style.boxShadow = 'none';
                    }}
                >
                    Sign in
                </button>

                <p style={styles.linkText}>
                    Don't have an account? <Link to="/signup" style={styles.link}>Create account</Link>
                </p>
            </div>
        </div>
    )
}

export default Signin