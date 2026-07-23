import Link from "next/link";
import Image from "next/image";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <div className={["logo", className].filter(Boolean).join(" ")}>
      <Link href="/" className="logo__img">
        <Image
          src="/logo.png"
          alt="Switch Afrika"
          width={180}
          height={52}
          priority
          style={{ width: "auto", height: "52px" }}
        />
      </Link>
    </div>
  );
}
