import React, { InputHTMLAttributes, ButtonHTMLAttributes } from 'react';

interface CardProps extends React.ComponentProps<"div"> {
  children: React.ReactNode;
  className?: string;
  withGlow?: boolean;
  key?: React.Key;
}

export function GlassCard({ children, className = '', withGlow = false, ...props }: CardProps) {
  return (
    <div
      className={`glass-panel rounded-3xl p-6 ${withGlow ? 'animated-gradient-border' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
}

export function FloatingInput({ label, id, ...props }: InputProps) {
  return (
    <div className="relative w-full">
      <input
        id={id}
        className="w-full bg-white/50 border border-white/60 focus:border-blue-600 text-blue-900 rounded-2xl px-4 pt-6 pb-2 outline-none transition-all duration-300 backdrop-blur-sm peer focus:shadow-[0_0_15px_rgba(37,99,235,0.2)] placeholder-transparent"
        placeholder={label}
        {...props}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-2 text-xs font-semibold text-blue-700/70 transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-blue-900/50 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600 pointer-events-none"
      >
        {label}
      </label>
    </div>
  );
}

export type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
}

export function PrimaryButton({ children, className = '', ...props }: PrimaryButtonProps) {
  return (
    <button
      className={`w-full py-4 rounded-2xl font-bold text-white animated-glow-bg shadow-lg shadow-blue-500/30 active:scale-95 transition-all outline-none ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
