import { isLocalInviteImageUrl } from "@/lib/image-url";
import Image from "next/image";

interface InviteImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
}

/** Gallery-safe image: native img for local dev paths; next/image for CDN. */
export function InviteImage({ src, alt, className, width = 400, height = 400, fill, sizes }: InviteImageProps) {
  const local = isLocalInviteImageUrl(src);

  if (local) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- local uploads are not in the image optimizer
      <img src={src} alt={alt} className={className} width={width} height={height} loading="lazy" />
    );
  }

  if (fill) {
    return <Image src={src} alt={alt} fill className={className} sizes={sizes ?? "240px"} unoptimized={false} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      unoptimized={src.startsWith("data:")}
    />
  );
}