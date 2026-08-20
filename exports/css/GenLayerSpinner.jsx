import React from 'react';
import './genlayer-spinner.css';

/**
 * GenLayer Kinetic Origami Loading Spinner for React & Next.js
 *
 * @param {Object} props
 * @param {'sm' | 'md' | 'lg' | 'xl' | number} [props.size='md'] - Size preset or custom pixel width
 * @param {'white' | 'black' | 'cyan' | 'emerald' | 'violet' | 'gold' | 'iridescent'} [props.variant='white'] - Theme colorway
 * @param {number} [props.duration=4.8] - Cycle duration in seconds
 * @param {boolean} [props.wireframe=false] - Render in wireframe mode
 * @param {string} [props.className=''] - Additional CSS classes
 * @param {React.CSSProperties} [props.style] - Inline styles
 */
export function GenLayerSpinner({
  size = 'md',
  variant = 'white',
  duration = 4.8,
  wireframe = false,
  className = '',
  style = {},
  ...rest
}) {
  const sizeClass = typeof size === 'string' ? `gl-spinner--${size}` : '';
  const variantClass = `gl-spinner--${variant}`;
  const wireframeClass = wireframe ? 'gl-spinner--wireframe' : '';

  const dynamicStyles = {
    ...style,
    '--gl-duration': `${duration}s`,
    ...(typeof size === 'number' ? { '--gl-size': `${size}px` } : {})
  };

  return (
    <div
      className={`gl-spinner-container ${sizeClass} ${variantClass} ${wireframeClass} ${className}`.trim()}
      style={dynamicStyles}
      role="status"
      aria-label="Loading GenLayer application"
      {...rest}
    >
      <svg
        className="gl-spinner"
        viewBox="0 0 97.76 91.93"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gl-css-holo-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="gl-css-holo-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#00FF88" />
          </linearGradient>
          <linearGradient id="gl-css-holo-core" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#00F0FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        {/* Left Wing */}
        <g className="gl-wing-left">
          <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        </g>
        {/* Right Wing */}
        <g className="gl-wing-right">
          <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
        </g>
        {/* Central Diamond Nexus */}
        <g className="gl-nexus-core">
          <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92 48.64 43.78" />
        </g>
      </svg>
    </div>
  );
}

export default GenLayerSpinner;
