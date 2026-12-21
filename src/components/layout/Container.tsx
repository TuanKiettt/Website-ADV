import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-[min(90rem, calc(100%-1.5rem))] sm:w-[min(90rem, calc(100%-2.5rem))] lg:w-[min(90rem, calc(100%-4rem))] ${className}`}
    >
      {children}
    </div>
  );
}
