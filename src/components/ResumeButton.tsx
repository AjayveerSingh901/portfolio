import Link from "next/link";
import { FileText } from "lucide-react";

interface ResumeButtonProps {
  className?: string;
  iconClassName?: string;
  onClick?: () => void;
}

export function ResumeButton({
  className = "",
  iconClassName = "h-3.5 w-3.5 text-[#93c5fd]",
  onClick,
}: ResumeButtonProps) {
  return (
    <Link href="/resume/" onClick={onClick} className={className}>
      <span>Resume</span>
      <FileText className={iconClassName} aria-hidden="true" />
    </Link>
  );
}
