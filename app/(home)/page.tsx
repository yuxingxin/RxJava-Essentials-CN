import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';

const chapters = [
  {
    "title": "第一章：从 .NET 到 RxJava",
    "description": "理解响应式编程的数据流思想与 RxJava 的诞生背景。",
    "href": "/docs/chapter1/chapter1"
  },
  {
    "title": "第二章：为什么是 Observables？",
    "description": "深入观察者模式、Observable、Observer 与 Subject。",
    "href": "/docs/chapter2/why_observables"
  },
  {
    "title": "第三章：向响应式世界问好",
    "description": "从零构建第一个基于 RxJava 的响应式 Android 应用。",
    "href": "/docs/chapter3/hello_reactive_world"
  },
  {
    "title": "第四章：过滤 Observables",
    "description": "掌握 filter、take、distinct、debounce 等序列过滤操作符。",
    "href": "/docs/chapter4/filtering_observables"
  },
  {
    "title": "第五章：变换 Observables",
    "description": "学习 map、flatMap、groupBy、buffer 与 window 数据变换。",
    "href": "/docs/chapter5/transforming_observables"
  },
  {
    "title": "第六章：组合 Observables",
    "description": "使用 merge、zip、join、combineLatest 等组合多个流。",
    "href": "/docs/chapter6/combining_observables"
  },
  {
    "title": "第七章：Schedulers 与线程调度",
    "description": "通过 subscribeOn 与 observeOn 优雅解决 Android 主线程阻塞。",
    "href": "/docs/chapter7/schedulers_defeating_the_android_mainthread_issue"
  },
  {
    "title": "第八章：RxJava 与 Retrofit",
    "description": "结合 Retrofit 打造声明式、无回调地狱的 REST 网络层。",
    "href": "/docs/chapter8/rest_in_peace_rxjava_and_retrofit"
  }
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left mb-14">
          <img
            src="/cover.jpg"
            alt="RxJava Essentials 中文版封面"
            className="w-44 rounded-xl border shadow-lg shrink-0"
          />
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-fd-secondary px-3 py-1 text-xs font-medium text-fd-secondary-foreground mb-4">
              <BookOpen className="size-3.5" />
              Ivan Morgillo 原著 · 中文翻译版
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              RxJava Essentials 中文版
            </h1>
            <p className="max-w-2xl text-base text-fd-muted-foreground leading-relaxed mb-6">
              这本书将帮助你学习 RxJava 的核心概念，克服传统回调与线程切换的局限，构建基于事件驱动、响应式且流畅的 Android 应用。
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition hover:opacity-90"
              >
                开始阅读
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="https://github.com/yuxingxin/RxJava-Essentials-CN"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border bg-fd-background px-5 py-2.5 text-sm font-medium transition hover:bg-fd-accent"
              >
                GitHub 仓库
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {chapters.map((chapter) => (
            <Link
              key={chapter.href}
              href={chapter.href}
              className="group rounded-xl border bg-fd-card p-5 transition hover:border-fd-primary/50 hover:bg-fd-accent/40"
            >
              <h2 className="text-base font-semibold mb-2 group-hover:text-fd-primary transition-colors">
                {chapter.title}
              </h2>
              <p className="text-xs text-fd-muted-foreground leading-relaxed">
                {chapter.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
