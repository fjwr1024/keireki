import { ProjectCard } from './components/ProjectCard';
import { ProfessionalBackground } from './components/ProfessionalBackground';
import { SubtlePattern } from './components/SubtlePattern';
import { FadeIn } from './components/FadeIn';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { SkillBar } from './components/SkillBar';

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navigation />
      <CustomCursor />

      {/* Hero Section */}
      <section className="relative px-6 py-32 md:px-12 lg:px-24 xl:px-32 min-h-screen flex items-center overflow-hidden">
        <ProfessionalBackground />
        <SubtlePattern variant="dots" opacity={0.03} />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-6">
                <div className="inline-block">
                  <p className="text-xs tracking-[0.3em] uppercase text-zinc-600 dark:text-zinc-400 mb-2">
                    Full Stack Engineer
                  </p>
                  <div className="h-px w-16 bg-gradient-to-r from-terracotta to-transparent"></div>
                </div>

                <h1 className="text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95]">
                  <span className="block font-extralight text-zinc-900 dark:text-zinc-50">
                    藤原 <span className="text-terracotta font-serif italic">謙</span>
                  </span>
                  <span className="block text-5xl md:text-6xl lg:text-7xl font-serif italic font-normal text-zinc-600 dark:text-zinc-400 mt-2">
                    Ken <span className="text-terracotta-light">Fujiwara</span>
                  </span>
                </h1>
              </div>

              <p className="text-xl md:text-2xl leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-2xl font-light">
                バックエンド・フロントエンド・インフラを横断的に設計できるフルスタックエンジニア。
                <span className="block mt-2 text-lg text-zinc-600 dark:text-zinc-400">
                  Node.js / Next.js / AWS を中心に、新規開発の要件定義から設計・実装・リリース・運用まで一貫して担当。
                </span>
              </p>

              <div className="flex items-center gap-6 pt-6 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>北海道</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>TL (Technical Lead)</span>
                </div>
              </div>

              <div className="pt-4 text-xs text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Previously: 美容系予約システム, Web3/ブロックチェーン, クレジットカード決済システム</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-8">
                <a
                  href="https://github.com/fjwr1024"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-terracotta hover:bg-terracotta-dark text-zinc-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-terracotta/20"
                >
                  <span className="font-medium">GitHub</span>
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="backdrop-blur-sm bg-white/50 dark:bg-zinc-900/50 p-10 border border-zinc-200/50 dark:border-zinc-700/50 shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400">Location</h3>
                </div>
                <p className="text-3xl font-extralight text-zinc-900 dark:text-zinc-50">北海道</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">リモートワーク</p>
              </div>

              <div className="backdrop-blur-sm bg-white/50 dark:bg-zinc-900/50 p-10 border border-zinc-200/50 dark:border-zinc-700/50 shadow-xl">
                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400">Expertise</h3>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-zinc-400">—</span>
                    <span>0→1フェーズでの技術選定・アーキテクチャ設計</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-zinc-400">—</span>
                    <span>Next.js/React/TypeScript によるモダンフロントエンド開発</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-zinc-400">—</span>
                    <span>Nest.js/Express/TypeScript による API サーバー開発</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-zinc-400">—</span>
                    <span>AWS/Terraform によるインフラ構築・運用</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative px-6 py-32 md:px-12 lg:px-24 xl:px-32 bg-white dark:bg-zinc-900">
        <SubtlePattern variant="lines" opacity={0.02} />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn delay={100}>
            <div className="mb-20">
              <div className="inline-block">
                <h2 className="text-5xl md:text-6xl font-extralight tracking-tight mb-4">
                  <span className="font-serif italic text-terracotta">About</span>
                </h2>
                <div className="h-px w-32 bg-gradient-to-r from-terracotta to-transparent"></div>
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7 space-y-8">
              <p className="text-2xl font-light leading-relaxed text-zinc-800 dark:text-zinc-200">
                バックエンド・フロントエンド・インフラを横断的に設計できる
                <span className="font-serif italic text-terracotta">フルスタックエンジニア</span>です。
              </p>

              <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                Node.js(Express/Nest.js) / Next.js / AWS を中心に、新規開発の要件定義から設計・実装・リリース・運用まで一貫して担当。
                近年はブロックチェーン（Solana）・Web3 領域の開発も担当、NFT・トークン発行を含む複数のプロジェクトに参画しています。
              </p>

              <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                直近2年はTLとして、<span className="font-semibold text-terracotta">300万DLアプリ</span>の技術的意思決定とメンバーの管理、実装を担当。
                Parse Serverからの脱却、レスポンス時間の大幅改善（3秒→200ms）、AWSコスト15%削減など、
                レガシーシステムの改善を主導してきました。
              </p>

              <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 mb-6">Philosophy</h3>
                <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 italic">
                  "技術選定は手段であり、目的ではありません。ビジネス価値を最大化しながら、
                  長期的なメンテナンス性とスケーラビリティを両立させるアーキテクチャを追求しています。
                  0→1フェーズでの素早い意思決定と、運用フェーズでの継続的な改善が私の強みです。"
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-zinc-200 dark:border-zinc-800 p-8">
                <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 mb-6">Current Focus</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">Technical Leadership</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">10名のサーバーサイドチームをリード</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">Performance Optimization</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">レスポンス時間85%短縮、コスト15%削減</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">Web3 Development</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Solana/NFT/トークン発行の実績</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-terracotta/5 to-terracotta/10 dark:from-terracotta/10 dark:to-terracotta/5 p-8">
                <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 mb-4">Recent Achievements</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-serif font-light text-terracotta">85%</p>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">レスポンス時間短縮</p>
                  </div>
                  <div>
                    <p className="text-3xl font-serif font-light text-terracotta">15%</p>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">AWSコスト削減</p>
                  </div>
                  <div>
                    <p className="text-3xl font-serif font-light text-terracotta">5+</p>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">Web3プロジェクト完遂</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative px-6 py-32 md:px-12 lg:px-24 xl:px-32 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
        <SubtlePattern variant="grid" opacity={0.025} />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn delay={100}>
            <div className="mb-20">
              <div className="inline-block">
                <h2 className="text-5xl md:text-6xl font-extralight tracking-tight mb-4">
                  Technical <span className="font-serif italic text-terracotta">Skills</span>
                </h2>
                <div className="h-px w-32 bg-gradient-to-r from-terracotta to-transparent"></div>
              </div>
            </div>
          </FadeIn>

          {/* Skill Bars - Main Technologies */}
          <div className="mb-20">
            <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 mb-8 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Core Expertise
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <SkillBar name="TypeScript / JavaScript" level={95} years="5年以上" color="bg-terracotta" />
              <SkillBar name="React.js / Next.js" level={90} years="4年以上" color="bg-terracotta" />
              <SkillBar name="Node.js / Nest.js / Express" level={90} years="4年以上" color="bg-terracotta" />
              <SkillBar name="AWS / Terraform" level={85} years="3年以上" color="bg-terracotta" />
              <SkillBar name="MongoDB / PostgreSQL / MySQL" level={85} years="3年以上" color="bg-blue-500" />
              <SkillBar name="Docker / CI/CD" level={80} years="3年以上" color="bg-blue-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="space-y-6 group">
              <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 pb-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                熟練（3年以上）
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracotta flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    TypeScript / JavaScript<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">5年以上</span>
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracotta flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    React.js / Next.js<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">4年以上</span>
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracotta flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    Node.js / Nest.js / Express<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">4年以上</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                実務経験あり（1-3年）
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    Vue.js / Nuxt.js<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">2年</span>
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    Python / Django<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">1年</span>
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    PHP / Laravel<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">2年</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                データベース
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    MySQL, PostgreSQL
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    MongoDB<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">パフォーマンスチューニング経験</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                クラウド・インフラ
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    AWS<span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">3年以上</span>
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    Terraform, Docker
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                ブロックチェーン
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    Solana Blockchain
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span className="group-hover/item:text-zinc-600 dark:group-hover/item:text-zinc-300 transition-colors">
                    web3.js, solana-suite
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="px-6 py-32 md:px-12 lg:px-24 xl:px-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50 to-white dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900"></div>
        <SubtlePattern variant="noise" />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn delay={100}>
            <div className="mb-24">
              <div className="inline-block">
                <h2 className="text-5xl md:text-6xl font-extralight tracking-tight mb-4">
                  <span className="font-serif italic text-terracotta">Selected</span> Work
                </h2>
                <div className="h-px w-32 bg-gradient-to-r from-terracotta to-transparent"></div>
              </div>
            </div>
          </FadeIn>

          <div className="space-y-32">
            <FadeIn delay={200}>
              <ProjectCard
              year="2024 – Present"
              role="Tech Lead"
              title="美容系予約システムの開発"
              description="300万ダウンロード美容系予約アプリの新規機能開発と内製化推進。レガシーなParse Serverからの脱却と、システム全体の改善を主導。"
              achievements={[
                'レスポンス時間を3秒以上から平均200-1000msに改善',
                'AWSコストを月額15%削減、MongoDB負荷改善により30%削減',
                'AIコードレビュー導入によるレビュー時間削減'
              ]}
              metrics={[
                { value: '85%', label: 'レスポンス時間短縮' },
                { value: '15%', label: 'AWS コスト削減' },
                { value: '30%', label: 'MongoDB 負荷改善' },
                { value: '10名', label: 'チームリード管理' }
              ]}
              tags={['Express', 'TypeScript', 'MongoDB', 'AWS', 'CloudFormation']}
              imagePosition="right"
              gradientFrom="from-blue-50"
              gradientTo="to-cyan-50"
              imageSrc="/nailie.png"
              backgroundVariant="blue"
              />
            </FadeIn>

            <FadeIn delay={300}>
              <ProjectCard
              year="2021 – 2024"
              role="PL/SE"
              title="Web3/ブロックチェーン関連システム開発"
              description="Solanaブロックチェーンを活用した複数のWeb3サービス開発。NFT発行・独自トークン発行・ウォレットシステム等、計5プロジェクトを担当。"
              achievements={[
                '独自仮想通貨ECサイト開発（Solanaベース）',
                'NFT連携SNSシステム開発（Compressed NFT移行）',
                '仮想通貨ウォレットシステム開発（セキュリティ設計）'
              ]}
              metrics={[
                { value: '5', label: 'プロジェクト完遂' },
                { value: '100%', label: 'ガス代削減（NFT最適化）' },
                { value: '3-5名', label: 'チーム管理' }
              ]}
              tags={['Next.js', 'Nest.js', 'Solana', 'AWS', 'Terraform']}
              imagePosition="left"
              gradientFrom="from-purple-50"
              gradientTo="to-pink-50"
              imageSrc="/bcl_image.png"
              backgroundVariant="purple"
              />
            </FadeIn>

            <FadeIn delay={400}>
              <ProjectCard
              year="2025 – Present"
              role="SE"
              title="カラコン販売会社の顧客管理アプリ開発"
              description="カラコンの会員アプリ開発。React Native Expoによるクロスプラットフォーム対応と、Web3技術を活用したNFT化によるロイヤリティ向上施策を実装。"
              achievements={[
                'QRコード読み取り機能とクーポン自動付与機能',
                'Web3技術を活用した一部データのNFT化',
                'Next.js + Tailwind CSSによる管理画面UI構築'
              ]}
              metrics={[
                { value: '2', label: 'プラットフォーム対応（iOS/Android）' },
                { value: 'NFT', label: '技術統合によるロイヤリティ向上' },
                { value: '100%', label: 'クロスプラットフォーム対応' }
              ]}
              tags={['React Native', 'Expo', 'Next.js', 'TypeScript', 'Vercel']}
              imagePosition="right"
              gradientFrom="from-emerald-50"
              gradientTo="to-teal-50"
              imageSrc="/ponpish-image.png"
              backgroundVariant="emerald"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="career" className="relative px-6 py-32 md:px-12 lg:px-24 xl:px-32 bg-zinc-900 dark:bg-zinc-950 text-zinc-50">
        <div className="absolute inset-0 text-zinc-100">
          <SubtlePattern variant="dots" opacity={0.02} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn delay={100}>
            <div className="mb-20">
              <div className="inline-block">
                <h2 className="text-5xl md:text-6xl font-extralight tracking-tight mb-4">
                  Career <span className="font-serif italic text-terracotta-light">Timeline</span>
                </h2>
                <div className="h-px w-32 bg-gradient-to-r from-terracotta-light to-transparent"></div>
              </div>
            </div>
          </FadeIn>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-[12.5%] top-0 bottom-0 w-px bg-gradient-to-b from-terracotta-light via-zinc-700 to-transparent"></div>

            <div className="space-y-16">
              {[
                { year: '2025 – Present', title: 'カラコン販売会社の顧客管理アプリ・業務システムの開発', role: 'SE · React Native / Next.js / TypeScript', tag: 'Current' },
                { year: '2024 – Present', title: '美容系予約システムの開発', role: 'Tech Lead · Express / TypeScript / MongoDB / AWS', tag: 'Current' },
                { year: '2021 – 2024', title: 'Web3/ブロックチェーン関連システム開発', role: 'PL/SE · Next.js / Nest.js / Solana / AWS' },
                { year: '2023', title: 'クレジットカード決済システム開発', role: 'SE · Nuxt.js / Next.js / GCP' },
                { year: '2021', title: '官公庁向けiPadアプリの開発', role: 'PL · Laravel / Swift / Kotlin / C#' },
                { year: '2018 – 2021', title: '大規模システム開発・業務自動化支援', role: 'SE · Java / Python / Laravel / Vue.js' },
              ].map((item, index) => (
                <FadeIn key={index} delay={index * 100}>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-16 border-b border-zinc-800 last:border-0 group hover:border-terracotta/20 transition-all duration-500 relative">
                    {/* Timeline Dot */}
                    <div className="absolute left-0 md:left-[12.5%] top-2 w-3 h-3 -ml-1.5 rounded-full bg-terracotta border-4 border-zinc-900 group-hover:scale-125 group-hover:border-terracotta/20 transition-all duration-500 z-10"></div>

                    <div className="md:col-span-1 md:pl-16">
                      <div className="flex items-center gap-3">
                        <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 group-hover:text-terracotta-light transition-colors">
                          {item.year}
                        </p>
                        {item.tag && (
                          <span className="px-2 py-0.5 text-[10px] tracking-wider uppercase bg-terracotta/20 text-terracotta-light border border-terracotta/30">
                            {item.tag}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="md:col-span-3 space-y-3 md:pl-8">
                      <h3 className="text-xl font-light group-hover:text-zinc-100 transition-colors">{item.title}</h3>
                      <p className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">{item.role}</p>

                      {/* Progress indicator for current projects */}
                      {item.tag === 'Current' && (
                        <div className="flex items-center gap-2 pt-2">
                          <div className="h-1 w-24 bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full w-full bg-gradient-to-r from-terracotta to-terracotta-light animate-pulse"></div>
                          </div>
                          <span className="text-xs text-terracotta-light">進行中</span>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-20 md:px-12 lg:px-24 xl:px-32 bg-zinc-950 text-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
            <div className="space-y-6">
              <h3 className="text-3xl font-extralight">Contact</h3>
              <p className="text-zinc-400 leading-relaxed">
                新規プロジェクトやコラボレーションのお問い合わせをお待ちしております。
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs tracking-[0.3em] uppercase text-zinc-500">Links</h3>
              <a
                href="https://github.com/fjwr1024"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:text-zinc-300 transition-colors underline underline-offset-4"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="pt-12 border-t border-zinc-800">
            <p className="text-sm text-zinc-500">
              © 2025 Ken Fujiwara. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
