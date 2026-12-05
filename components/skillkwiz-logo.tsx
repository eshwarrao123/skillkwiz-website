import Image from "next/image";

interface SkillKwizLogoProps {
  size?: "nav" | "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
}

const sizeClasses = {
  nav: "w-[148px] h-[38px] md:w-[168px] md:h-[44px]",
  sm: "w-[148px] h-[38px]",
  md: "w-[168px] h-[44px]",
  lg: "w-[188px] h-[48px]",
};

export default function SkillKwizLogo({
  size = "md",
  priority = false,
  className = "",
}: SkillKwizLogoProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm shrink-0 ${sizeClasses[size]} ${className}`}
    >
      <Image
        src="/images/skillkwiz-logo.svg"
        alt="SkillKwiz — How much do you know?"
        width={500}
        height={500}
        priority={priority}
        className="w-full h-auto max-w-none shrink-0 -translate-y-[3.8%] pointer-events-none select-none"
      />
    </span>
  );
}
