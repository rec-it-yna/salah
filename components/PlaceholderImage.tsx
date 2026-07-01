"use client";

interface Props {
  label?: string;
  className?: string;
}

export default function PlaceholderImage({ label, className = "" }: Props) {
  return (
    <div className={`img-placeholder ${className}`}>
      {label && <span className="text-sm opacity-60">{label}</span>}
    </div>
  );
}
