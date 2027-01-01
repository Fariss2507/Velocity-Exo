'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { X, Eye, EyeOff, ArrowRight, Check, Shield, User, Lock, Mail, ChevronRight, LogOut, Car } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, currentUser, onLogout }) {
  const [view, setView] = useState('onboarding'); // 'onboarding' | 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [authError, setAuthError] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError('');

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setIsLoading(false);
        setAuthError(result.error);
        return;
      }

      setIsLoading(false);
      setAuthSuccess(true);
      setTimeout(() => {
        setAuthSuccess(false);
        setAuthError('');
        onClose();
      }, 1200);
    } catch (error) {
      setIsLoading(false);
      setAuthError('Something went wrong. Please try again.');
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError('');

    if (password !== confirmPassword) {
      setIsLoading(false);
      setAuthError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setIsLoading(false);
      setAuthError('Password must be at least 6 characters');
      return;
    }

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setIsLoading(false);
        setAuthError(data.error || 'Signup failed');
        return;
      }

      // Auto-login after successful signup
      const loginResult = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (loginResult?.error) {
        setIsLoading(false);
        setAuthError('Account created but login failed. Please try logging in.');
        setView('login');
        return;
      }

      setIsLoading(false);
      setAuthSuccess(true);
      setTimeout(() => {
        setAuthSuccess(false);
        setAuthError('');
        onClose();
      }, 1200);
    } catch (error) {
      setIsLoading(false);
      setAuthError('Something went wrong. Please try again.');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: 'var(--glass-overlay)',
        backdropFilter: 'blur(28px)',
        zIndex: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <div
        className="glass-card custom-scrollbar"
        data-lenis-prevent="true"
        style={{
          width: '100%',
          maxWidth: '920px',
          maxHeight: '90vh',
          backgroundColor: 'var(--glass-panel)',
          borderRadius: '24px',
          padding: '0px',
          position: 'relative',
          overflowY: 'auto',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.8), 0 0 40px rgba(245, 183, 0, 0.12)',
          display: 'grid',
          gridTemplateColumns: 'minmax(340px, 1fr) minmax(360px, 1fr)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            backgroundColor: 'var(--glass-chip)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            cursor: 'pointer',
            zIndex: 30,
            transition: 'all 0.2s ease'
          }}
        >
          <X size={18} />
        </button>

        {/* LEFT COLUMN: 8K Sunset Supercar Onboarding Hero Display */}
        <div
          style={{
            position: 'relative',
            minHeight: '560px',
            backgroundImage: `url('/login-supercar-sunset.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '32px 28px',
            overflow: 'hidden'
          }}
        >
          {/* Ambient Dark/Golden Gradient Overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(to top, rgba(12,13,20,0.95) 0%, rgba(12,13,20,0.3) 50%, rgba(12,13,20,0.6) 100%)',
              zIndex: 1
            }}
          />

          {/* Top Status Bar UI (Mobile Reference Style) */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '12px',
              fontWeight: 700
            }}
          >
            <span>9:41</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                onClick={() => setView('login')}
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: view === 'onboarding' ? '#f5b700' : 'rgba(255, 255, 255, 0.7)',
                  cursor: 'pointer'
                }}
              >
                Skip
              </span>
            </div>
          </div>

          {/* Center Brand / Vehicle Tag */}
          <div style={{ position: 'relative', zIndex: 2, margin: 'auto 0 20px 0' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'rgba(245, 183, 0, 0.15)',
                border: '1px solid rgba(245, 183, 0, 0.4)',
                color: '#f5b700',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '16px'
              }}
            >
              <Car size={13} /> VELOCITY EXO
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '29px',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.1,
                marginBottom: '10px',
                textTransform: 'uppercase',
                letterSpacing: '-0.5px'
              }}
            >
              DRIVE THE FUTURE
            </h2>

            <p style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5, maxWidth: '280px' }}>
              Reserve & track hypercars worldwide.
            </p>
          </div>

          {/* Bottom Circular Action Arrow */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', gap: '6px' }}>
              <span style={{ width: '20px', height: '4px', borderRadius: '2px', backgroundColor: '#f5b700' }} />
              <span style={{ width: '8px', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.3)' }} />
              <span style={{ width: '8px', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.3)' }} />
            </div>

            <button
              onClick={() => setView('login')}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: '#f5b700',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#000000',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(245, 183, 0, 0.4)',
                transition: 'transform 0.2s ease'
              }}
            >
              <ArrowRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Login & Signup Forms */}
        <div style={{ padding: '40px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          
          {/* User Logged In State */}
          {currentUser ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(245, 183, 0, 0.15)',
                  border: '1px solid #f5b700',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                <User size={30} color="#f5b700" />
              </div>
              <h3 style={{ fontSize: '21px', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#ffffff', marginBottom: '4px' }}>
                WELCOME, {currentUser.name}!
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '24px' }}>
                Account Active ({currentUser.email}) · VIP Telemetry Access Unlocked
              </p>

              <button
                onClick={onLogout}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 42, 42, 0.3)',
                  backgroundColor: 'rgba(255, 42, 42, 0.1)',
                  color: '#ff2a2a',
                  fontFamily: 'var(--font-display)',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <LogOut size={16} /> LOGOUT OF DRIVER ACCOUNT
              </button>
            </div>
          ) : authSuccess ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(245, 183, 0, 0.15)',
                  border: '1px solid #f5b700',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                <Check size={28} color="#f5b700" />
              </div>
              <h3 style={{ fontSize: '19px', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                AUTHENTICATION SUCCESSFUL
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                Logging in to Velocity EXO Telemetry Network...
              </p>
            </div>
          ) : (
            <div>
              {/* LOGIN VIEW */}
              {(view === 'login' || view === 'onboarding') && (
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '19px',
                      fontWeight: 800,
                      color: '#ffffff',
                      lineHeight: 1.25,
                      marginBottom: '20px'
                    }}
                  >
                    Sign up or log in to manage your vehicles smarter.
                  </h3>

                  <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {/* Email Input */}
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '6px' }}>
                        Email
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jamesschleifer@gmail.com"
                          style={{
                            width: '100%',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.14)',
                            borderRadius: '12px',
                            padding: '12px 14px',
                            color: '#ffffff',
                            fontSize: '13px',
                            outline: 'none',
                            transition: 'all 0.2s ease'
                          }}
                        />
                      </div>
                    </div>

                    {/* Password Input */}
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '6px' }}>
                        Password
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••••••"
                          style={{
                            width: '100%',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.14)',
                            borderRadius: '12px',
                            padding: '12px 40px 12px 14px',
                            color: '#ffffff',
                            fontSize: '13px',
                            outline: 'none'
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute',
                            right: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            color: 'rgba(255,255,255,0.5)',
                            cursor: 'pointer'
                          }}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    {/* Remember & Forgot Row */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', marginTop: '2px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          style={{ accentColor: '#f5b700', borderRadius: '4px' }}
                        />
                        Remember me
                      </label>
                      <a href="#forgot" onClick={(e) => e.preventDefault()} style={{ color: '#f5b700', textDecoration: 'none', fontWeight: 600 }}>
                        Forgot password?
                      </a>
                    </div>

                    {/* Error Message */}
                    {authError && (
                      <div style={{
                        backgroundColor: 'rgba(255, 42, 42, 0.1)',
                        border: '1px solid rgba(255, 42, 42, 0.3)',
                        borderRadius: '12px',
                        padding: '10px 14px',
                        fontSize: '12px',
                        color: '#ff6b6b',
                        fontWeight: 600,
                        marginTop: '4px'
                      }}>
                        {authError}
                      </div>
                    )}

                    {/* Yellow Primary Action CTA Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      style={{
                        width: '100%',
                        backgroundColor: '#f5b700',
                        color: '#000000',
                        border: 'none',
                        borderRadius: '24px',
                        padding: '14px',
                        fontSize: '13px',
                        fontWeight: 800,
                        fontFamily: 'var(--font-display)',
                        cursor: 'pointer',
                        marginTop: '8px',
                        boxShadow: '0 6px 24px rgba(245, 183, 0, 0.35)',
                        transition: 'transform 0.2s ease, background-color 0.2s ease'
                      }}
                    >
                      {isLoading ? 'Authenticating...' : 'Login'}
                    </button>
                  </form>

                  {/* OR Divider */}
                  <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0', gap: '12px' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(255,255,255,0.1)' }} />
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>OR</span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(255,255,255,0.1)' }} />
                  </div>

                  {/* Social Login Buttons (Google & Apple) */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <button
                      type="button"
                      onClick={handleLoginSubmit}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: '24px',
                        padding: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                        <path fill="#FBBC05" d="M5.6 14.8c-.3-.8-.4-1.8-.4-2.8s.1-2 .4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z" />
                        <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={handleLoginSubmit}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: '24px',
                        padding: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.36c.64-.78 1.08-1.85.96-2.93-.93.04-2.06.62-2.73 1.4-.6.69-1.12 1.8-0.98 2.86 1.04.08 2.11-.54 2.75-1.33z"/>
                      </svg>
                    </button>
                  </div>

                  {/* Switch to Signup Link */}
                  <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                    Don't have an account?{' '}
                    <span
                      onClick={() => setView('signup')}
                      style={{ color: '#f5b700', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Sign up
                    </span>
                  </div>
                </div>
              )}

              {/* SIGNUP VIEW */}
              {view === 'signup' && (
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '19px',
                      fontWeight: 800,
                      color: '#ffffff',
                      lineHeight: 1.25,
                      marginBottom: '16px'
                    }}
                  >
                    Sign up to track your vehicle updates daily.
                  </h3>

                  <form onSubmit={handleSignupSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Name */}
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '4px' }}>
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="jamessc"
                        style={{
                          width: '100%',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderRadius: '12px',
                          padding: '10px 14px',
                          color: '#ffffff',
                          fontSize: '12px',
                          outline: 'none'
                        }}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '4px' }}>
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jamesschleifer@gmail.com"
                        style={{
                          width: '100%',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderRadius: '12px',
                          padding: '10px 14px',
                          color: '#ffffff',
                          fontSize: '12px',
                          outline: 'none'
                        }}
                      />
                    </div>

                    {/* Password */}
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '4px' }}>
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        style={{
                          width: '100%',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderRadius: '12px',
                          padding: '10px 14px',
                          color: '#ffffff',
                          fontSize: '12px',
                          outline: 'none'
                        }}
                      />
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '4px' }}>
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••••••"
                        style={{
                          width: '100%',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderRadius: '12px',
                          padding: '10px 14px',
                          color: '#ffffff',
                          fontSize: '12px',
                          outline: 'none'
                        }}
                      />
                    </div>

                    {/* Error Message */}
                    {authError && (
                      <div style={{
                        backgroundColor: 'rgba(255, 42, 42, 0.1)',
                        border: '1px solid rgba(255, 42, 42, 0.3)',
                        borderRadius: '12px',
                        padding: '10px 14px',
                        fontSize: '12px',
                        color: '#ff6b6b',
                        fontWeight: 600
                      }}>
                        {authError}
                      </div>
                    )}

                    {/* Yellow Sign Up CTA */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      style={{
                        width: '100%',
                        backgroundColor: '#f5b700',
                        color: '#000000',
                        border: 'none',
                        borderRadius: '24px',
                        padding: '13px',
                        fontSize: '13px',
                        fontWeight: 800,
                        fontFamily: 'var(--font-display)',
                        cursor: 'pointer',
                        marginTop: '6px',
                        boxShadow: '0 6px 24px rgba(245, 183, 0, 0.35)'
                      }}
                    >
                      {isLoading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                  </form>

                  {/* Switch to Login Link */}
                  <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                    Already have an account?{' '}
                    <span
                      onClick={() => setView('login')}
                      style={{ color: '#f5b700', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Login
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
