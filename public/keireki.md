# 業務経歴書

## 基本情報

| key                    | value                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 名前                   | 藤原 謙                                                                                                                                |
| 住所                   | 北海道(リモートワーク)                                                                                                                          |
| Github リンク          | [Github](https://github.com/fjwr1024)                                                                                                          |

## 概要

バックエンド・フロントエンド・インフラを横断的に設計できるフルスタックエンジニアです。
Node.js(express/Nest.js) / Next.js / AWS を中心に、新規開発の要件定義から設計・実装・リリース・運用まで一貫して担当。
近年はブロックチェーン（Solana）・Web3 領域の開発も担当、NFT・トークン発行を含む複数のプロジェクトに参画しています。
直近2年はTLとして、300万DLアプリの技術的意思決定とメンバーの管理、実装を担当しています

## 得意領域
- 0→1フェーズでの技術選定・アーキテクチャ設計
- Next.js/React/TypeScriptによるモダンフロントエンド開発
- Nest.js/Express/TypeScriptによるAPIサーバー開発
- AWS/Terraformによるインフラ構築・運用

## スキル

- 基本的にすべて実業務で使用した技術だけを列挙しています。

### 言語・フレームワーク（実務経験年数順）
■ 熟練（3年以上）
- TypeScript / JavaScript（5年以上）
- React.js / Next.js（4年以上）
- Node.js / Nest.js / Express（4年以上）

■ 実務経験あり（1-3年）
- Vue.js / Nuxt.js（2年）
- Python / Django（1年）
- PHP / Laravel（2年）

■ 基礎知識（使用経験あり）
- Ruby / Rails, Swift, Kotlin

### データベース
- **RDB**: MySQL, PostgreSQL(設計・最適化経験あり), SQLite
- **NoSQL**: MongoDB（パフォーマンスチューニング経験あり）

### クラウド・インフラ
- **AWS**(3年以上): EC2, ECS/Fargate, RDS, S3, CloudFront, Lambda, VPC, ELB, Route53, IAM, CloudWatch, SNS/SQS, ElastiCache等
- **IaC**: Terraform, CloudFormation
- **コンテナ**: Docker
- **PaaS**: Vercel

### ブロックチェーン
- Solana Blockchain, web3.js, solana-suite（NFT・トークン発行実績あり）

### その他
- **CI/CD**: GitHub Actions, GitLab CI, Jenkins
- **Web Server**: nginx, Apache
- **決済**: Stripe
- **ツール**: Webpack, Gulp, SASS

---

## 主な業務経歴

### カラコン販売会社の顧客管理アプリ・業務システムの開発【ReactNative/Typescript/Next.js/vercel】(2025年 ~)

【プロジェクト概要】カラコンの会員アプリ開発

【職位】 SE

【担当業務】見積、技術選定、管理画面 UI 開発、DB設計、API設計、web3周りの機能開発、ReactNative によるフロントエンドの実装、Next.jsによるAPIサーバー開発
- **技術選定**: React Native Expo（クロスプラットフォーム対応）、Next.js App Router（管理画面）を使用
- **web開発**: 
  - React Native Expoによるマルチプラットフォーム対応（iOS/Android）
  - QRコード読み取り機能とクーポン自動付与機能の実装
  - Web3技術を活用した一部データのNFT化（顧客ロイヤリティ向上施策）
  - API サーバーの機能開発
- **管理画面開発**: 
  - Next.js + Tailwind CSSによるレスポンシブな管理画面UI構築
  - 顧客データ管理、クーポン発行・管理機能の実装
- **バックエンド開発**: 
  - Next.js API Routesによるサーバーレスアーキテクチャ採用
  - DB設計（正規化・パフォーマンス考慮）、API設計
- **見積・プロジェクト管理**: 技術選定から開発スケジュール策定、工数見積を担当

---

### 美容系予約システムの開発【express/Typescript/AWS/Cloud Formation/Flutter/Next.js/MongoDB/MySQL/PostgreSQL】(2024年 ~ )

【プロジェクト概要】300万ダウンロード美容系予約アプリの新規機能開発と内製化推進。
レガシーなParse Serverからの脱却と、レガシー化されたシステムの改善を主導

【職位】 TL(サーバーサイド10名のチームリーダー)

【担当業務】見積、技術選定、DB設計、API設計、express によるAPIサーバー開発、MongoDBの負荷測定、メンテナンス、AIのコードレビュー導入、 メンバーのコードレビュー、進捗管理
- **技術選定・アーキテクチャ設計**: Parse Server依存からの脱却、Express/TypeScripの移行の実装を担当
- **パフォーマンス改善**: 
  - レスポンス時間が3秒以上かかる重いエンドポイントを特定し、平均200ms ~ 1000ms以下に改善
  - MongoDBクエリ最適化（適切なインデックス設計、アグリゲーションパイプライン改善）
  - CPU負荷の高い処理の改善・バッチ処理化によるスケーラビリティ向上
  - ECSのCPU負荷と MongoDB の負荷が定期的に高まり、システムダウンしていたボトルネックを特定し、外部サービスとのデータ連携を安定化
- **インフラ最適化**: 
  - CloudFormationによるIaC化
  - AWSコスト分析により月額15%のコスト削減を実現（未使用リソースの削減、適切なインスタンスサイジング、Auto Scalingの導入）
  - Auto Scalingの設計・実装によるピーク時の安定稼働を実現
  - MongoDB の負荷改善をし、スペックダウンをすることにより、月額コスト30%削減
- **開発プロセス改善**: 
  - AIコードレビュー追加claude をgithubに導入してレビュー時間削減
  - コードレビュー基準の策定、mognodb ベストプラクティスの共有
  - メンバーの技術指導とコードレビュー

- **新規機能開発**: DB設計、API設計、実装を担当し、本番リリースまで推進

---

### Web3/ブロックチェーン関連システム開発【Next.js/React/Nest.js/TypeScript/Solana/AWS/Terraform】(2021年〜2024年)

【プロジェクト概要】
    Solanaブロックチェーンを活用した複数のWeb3サービス開発。
    NFT発行・独自トークン発行・ウォレットシステム等、計5プロジェクトでPL/SEを担当。
    要件定義からリリースまで一貫して対応。

【役割】PL・SE（チーム規模：3〜5名）

**■ 独自仮想通貨ECサイト開発**(2024年)
- Solanaベースの独自トークンを用いた決済機能実装
- Next.js + MaterialUI によるフロントエンド、Nest.js によるAPIサーバー開発
- ウォレット連携、トークン送金機能の実装

**■ NFT連携SNSシステム開発**(2023〜2024年)
- コミュニティ向けSNSにNFT発行・管理機能を統合
- Regular NFT → Compressed NFT への移行によるコスト最適化
- NFT自動mint処理のバッチ開発（定期発行の自動化）
- Shopifyとのシステム連携実装
- React.js + Chakra UI、Nest.js によるフルスタック開発
- AWS/Terraform によるインフラ構築

**■ スポーツ選手向けマッチングサイト開発**(2023年)
- NFT発行機能とStripe決済を統合したマッチングプラットフォーム
- Next.js によるフロントエンド、Nest.js によるAPIサーバー開発
- Vercelへの自動デプロイ構築
- GitHub Dependabot導入によるセキュリティ対策自動化
- SendGridを用いたメール認証実装

**■ 仮想通貨ウォレットシステム開発**(2021〜2022年)
- オリジナルトークン発行・送受金機能の実装
- **セキュリティ設計**: 
  - ウォレット生成・送金時のセキュリティリスク分析と対策
  - 公開鍵暗号方式による通信の暗号化
- Nuxt.js (Ver3 + Composition API)、Next.js によるフロントエンド開発
- Nest.js、Express によるAPIサーバー開発
- Goで作られた既存APIサーバーの一部をNode.js(Express)にリプレイス
- AWS SNSを用いたSMS認証実装
- AWS環境構築、Terraformによるインフラコード化（VPC/Fargate/RDS/ECR/ECS/S3等）
- GitHub ActionsによるCIパイプライン構築

**■ SPLトークン・NFT発行ツール開発（OSS）**(2022年)
- Phantom Walletと連携したブラウザ完結型の発行システム
- React.js + Material UI、React Hook Form によるバリデーション実装
- フロントエンドのロジックのみでNFT・SPLトークン発行機能を実現
- Heroku自動デプロイ構築
- Snykによる依存ライブラリの自動脆弱性チェック導入
- GitHub: https://github.com/atonoy/smart-token-tool

【技術スタック】
- **フロントエンド**: Next.js、React.js、Nuxt.js (Ver3 + Composition API)、TypeScript、MaterialUI、Chakra UI、Vuetify
- **バックエンド**: Nest.js、Express、Go、TypeScript、OpenAPI/Swagger
- **ブロックチェーン**: Solana web3.js、solana-suite、Phantom Wallet連携
- **インフラ**: AWS（Fargate/RDS/S3/ECR/ECS/VPC/ELB）、Terraform、Vercel、Heroku
- **その他**: Stripe決済、SendGrid、GitHub Actions、GitHub Dependabot、Snyk

【技術的な取り組み・実績】
- **NFT最適化**: Regular NFT → Compressed NFT移行によるガス代削減と運用コスト最適化
- **セキュリティ対策**: 
  - ウォレット生成・仮想通貨送受金時のセキュリティリスク分析・対策実施
  - 公開鍵暗号方式による通信暗号化実装
  - 自動脆弱性チェック（GitHub Dependabot/Snyk）の導入
- **自動化**: NFT自動mint処理、CI/CD構築、自動デプロイ環境整備
- **インフラコード化**: TerraformによるIaC推進
- **技術選定・アーキテクチャ設計**: 各プロジェクトで要件に応じた最適な技術スタック選定

---

### クレジットカード決済システム開発【Nuxt.js/Next.js/kotlin/Docker/GCP】(2023 年)

【プロジェクト概要】法人クレジットカード決済システムの開発

【職位】 SE

【担当業務】Nuxt.jsで作られているシステムの機能追加、改修。Next.jsへのリプレイス

- Nuxt.js Vuetify で作成された画面デザインのリプレイス、機能改善
- 一覧検索画面などの、ソート、検索アルゴリズム改修(フロント側)
- cspが厳しい状態での、gtm導入 nonceの値をsha256で先に生成し、許容させるための調査実装
- Next.jsでのライブラリ等技術選定、調査

---

### 官公庁向け iPad アプリの開発【Laravel/Python/Swift/Kotlin/C#/Windows Server】(2021 年)

【プロジェクト概要】官公庁向けの iPad アプリを開発。

【職位】 PL

【担当業務】官公庁向けの iPad アプリを開発。サービス全体のアーキテクチャ設計。
Laravel で API サーバー、C#で Windows のデスクトップアプリケーション、Swift でテスト用サーバーを開発

- **要件定義・設計**: 画面設計、DB設計、API設計、テスト計画などの上流工程を担当
- **iPadテスト用サーバー開発**: 
  - Swift で API サーバーを開発し、iPad をテスト用サーバー機として運用
  - 本番環境への移行を見据えた設計
- **APIサーバー開発**: 
  - Swift で開発したAPIサーバーをLaravel、Windows Server での運用に切り替えるためリプレイス実装
  - RESTful API設計・実装
- **Windows管理アプリケーション開発**: 
  - C# で Windows のデスクトップアプリケーション（管理画面）を開発
  - データ管理・設定変更機能の実装
- **iPadアプリ改修**: 
  - Swift/Kotlin で発生していたバグの調査・修正
  - カメラ周り、UI表示に関する不具合対応
- **プロジェクト管理**: メンバーのコードレビュー、進捗管理

---

### ホテルの管理システム開発【PHP/javascript/laravel/Vue/Docker/AWS】(2021 年)

【プロジェクト概要】ホテルの管理システム新規開発チームにおいて、アーキテクチャ設計、バックエンド開発、フロントエンド開発、等を担当

【職位】 PL

【担当業務】サービス全体のアーキテクチャ設計、DB 設計、API 設計、画面設計、Laravel で API サーバー開発、Vue でフロントエンド開発。

- ホテルの予約・管理システムを新規開発（PL）
- アーキテクチャ設計、DB設計、API設計、画面設計を担当
- Vue + Vuetify（TypeScript）によるフロントエンド開発、SASS使用
- Laravel による API 開発（認証/認可/S3画像アップロード/予約機能/検索/SESメール送信/XSS・CSRF対策）
- AWS環境構築（EC2/RDS/CloudFront/VPC/S3/ELB）
- Docker を用いた開発環境構築・配布
- メンバーのコードレビュー

---

**■ 呼び出しアプリ開発**(2020〜2021年)
【Kotlin/Swift/Nuxt.js/Laravel/PHP】
- iOS/Android アプリと管理画面開発に途中参画（SE）
- カメラ機能のバグ修正（iOS）、プッシュ通知バグ修正（Android）
- Nuxt.js + Vuetify による管理画面開発
- Laravel による API サーバー開発、MediaSMS を用いた SMS 認証機能実装
- クエリビルダから ORM へのリプレイス

---

**■ 新人社員研修講師**(2020〜2021年)
【Java/Spring/JavaScript/AWS/PostgreSQL】
- 4〜6月の3ヶ月間、新人社員研修のメイン講師を担当
- Web開発基礎（HTML/CSS/JavaScript/jQuery）からJava/Spring、AWSまでの技術教育
- Spring研修用テキスト作成、開発成果物の採点、委託会社への面談対応

---

### 業務システム開発・自動化支援(2019〜2020年)

**■ スクレイピング・データ収集システム開発**(2019〜2020年)
【Python/Django/React.js/Beautiful Soup/Chart.js】
- 動画配信サイトの視聴者数データ収集・可視化システムを要件定義から実装まで単独で担当
- Beautiful Soup によるスクレイピング実装
- Chart.js を用いたリアルタイムグラフ描画（折れ線グラフ/レーダーチャート）
- React/Redux によるフロントエンド実装、Django による API サーバー開発

**■ 派遣会社社内システム改修**(2019年)
【Java/Spring/Seasar2/jQuery/MySQL】
- レガシー化したSeasar2ベースの独自フレームワークを解析し、技術仕様書を作成・メンバーに展開
- 既存コードの Spring へのリプレイス実装
- MySQL の性能問題を調査し、不適切なインデックス設計とVIEW乱用を特定、改善提案を実施
- jQuery を用いた新規画面開発、単体テストから総合テストまで実施

---

**■ 業務自動化・RPA導入支援**(2020年)
【WinActor/Python/VBA】
- 社労士事務所の業務プロセスを分析し、自動化可能な業務を選定（ITコンサル的な役割）
- WinActor による自動化ワークフロー構築
- Python によるスクレイピング・CSV生成機能開発
- VBA によるデータ転記機能開発

---

**■ Webサイト制作・その他**(2020年)
【WordPress/GAS/PHP/HTML/CSS/JavaScript】
- 歯科医院のホームページ刷新（デザイン実装、予約機能プラグイン調整、GASによるアンケート集計機能）

---

### 大規模システム開発(2018年)

**■ 大手コンビニ基幹システム改修**
【Java/COBOL/VBA/Shell/OW+/Jenkins/JMeter/SVN】
- コンビニチェーンの大規模システム改修を担当（SE）
- VBA と Shell を組み合わせたリリース作業自動化ツール開発により、作業時間を大幅削減
- COBOL で作られた一部処理の改修
- 画面設計、ER図作成、単体テストケース表作成から総合テストまで実施
- JMeter を用いた負荷テスト実施