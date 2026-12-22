import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-[calc(100%-clamp(1.5rem,4.45vw,4rem))] max-w-360 ${className}`}
    >
      {children}
    </div>
  );
}
