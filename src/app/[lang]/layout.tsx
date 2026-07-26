import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "../globals.css";

import { defaultLocale, locales, type Locale } from "@/data/types";
import { validateData } from "@/data/validate";
import { getDictionary } from "@/i18n";
import { siteUrl } from "@/lib/site";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BackToTop } from "@/components/back-to-top";

// 构建期校验数据层交叉引用（SSG 构建与 dev 启动时执行，出错即失败）
validateData();

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

function toLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : defaultLocale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = toLocale(lang);
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      template: `%s — ${dict.site.name}`,
      default: dict.metadata.title,
    },
    description: dict.metadata.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "zh-CN": "/zh",
        en: "/en",
        "x-default": "/zh",
      },
    },
    openGraph: {
      type: "website",
      siteName: dict.site.name,
      url: `/${locale}`,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? "en_US" : "zh_CN",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: dict.site.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!(locales as readonly string[]).includes(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="fixed top-3 left-4 z-50 -translate-y-20 rounded-lg bg-signal px-3 py-2 text-sm font-medium text-signal-foreground transition-transform focus:translate-y-0 focus:outline-none focus:ring-3 focus:ring-signal/40"
          >
            {dict.navigation.skipToContent}
          </a>
          <SiteHeader locale={locale} dict={dict} />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <SiteFooter locale={locale} dict={dict} />
          <BackToTop label={dict.navigation.backToTop} />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
