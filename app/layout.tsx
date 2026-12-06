import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Provider } from '@/components/provider';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rxjava.yuxingxin.com"),
  title: {
    template: "%s | RxJava Essentials 中文版",
    default: "RxJava Essentials 中文版",
  },
  description: "《RxJava Essentials》中文翻译版：响应式编程与 RxJava 在 Android 开发中的核心实践。",
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
