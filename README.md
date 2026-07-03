# kintai-app

Vue3 + TypeScript + Vite + Pinia + Element Plus で作る勤怠管理アプリ。
[comvace-simulation-employee-manager](https://github.com/) の構成を手本に、
一から組み直す研修用リポジトリ。

## セットアップ

```bash
npm install
npm run dev
```

## 構成

```
src/
├── api/          axios クライアント・API呼び出し関数
├── assets/       画像などの静的ファイル
├── components/   共通コンポーネント
├── composables/  ロジックの再利用（use〇〇）
├── config/       環境変数などの設定値
├── data/         定数・初期値データ
├── Layouts/      ページレイアウト（Default / Auth）
├── router/       ルーティング定義
├── stores/       Pinia ストア
├── styles/       グローバルスタイル（scss）
├── types/        型定義
├── utils/        汎用ユーティリティ関数
└── views/        ページコンポーネント
```

## 開発の進め方

1. `main` から作業ブランチを切る（例: `feature/attendance-list`）
2. 機能を実装する
3. `main` へ向けて Pull Request を作成する
4. レビュー（ジョブズ）を受けてマージする

現時点では認証・勤怠機能ともに未実装（TODO コメントを参照）。
