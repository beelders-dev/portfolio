import React from "react";
import Link from "next/link";

type ButtonProps = {
    children: React.ReactNode;
    link: string;
}

const Button: React.FC<ButtonProps> = ({ children, link }: ButtonProps) => {
  const bgColor = "bg-green-600";
  const textColor = "text-white";

  return (
    <Link href={link}
      className={`mx-5 md:w-20 h-15 rounded-2xl ${bgColor} ${textColor} shadow shadow-white text-center content-center border hover:scale-105 transition cursor-pointer`}
    >
      {children}
    </Link>
  );
};

export default Button;
