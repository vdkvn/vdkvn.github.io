import type { AnchorHTMLAttributes, ReactNode } from "react";

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
};

function normalizeStaticHref(href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/" || href.startsWith("/#")) return href;

  const hashIdx = href.indexOf("#");
  const hashPart = hashIdx >= 0 ? href.slice(hashIdx) : "";
  const withoutHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;

  const queryIdx = withoutHash.indexOf("?");
  const queryPart = queryIdx >= 0 ? withoutHash.slice(queryIdx) : "";
  const pathname = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

  if (!pathname || pathname.endsWith("/") || pathname.includes(".")) {
    return href;
  }

  return `${pathname}/${queryPart}${hashPart}`;
}

/**
 * Liên kết HTML chuẩn cho static export trên GitHub Pages,
 * tránh lỗi client-side router của vinext và đảm bảo trình đọc màn hình NVDA
 * đọc tiêu đề trang mới chính xác khi chuyển trang.
 */
export function AppLink({
  href,
  children,
  prefetch: _prefetch,
  replace: _replace,
  scroll: _scroll,
  ...props
}: AppLinkProps) {
  return (
    <a href={normalizeStaticHref(href)} {...props}>
      {children}
    </a>
  );
}
