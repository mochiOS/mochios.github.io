# mochiOS Website

[mochiOS 公式サイト](https://github.com/mochiOS/mochios.github.io) と同じ Astro 7、TypeScript strict、npm を使った静的サイトです。ビルド時に Astro が Inter を取得し、生成したサイトから配信します。

## ローカルでの確認

Node.js 24 系で検証しています。

```sh
npm ci
npm run dev
```

`npm run build` で `dist/` に出力します。`npm run preview` で生成結果を確認できます。GitHub Pages 用の既存ワークフローは main への push または手動実行で動きます。

## 素材の管理

### SNS共有画像

`npm run build` の最後に、Playwright がビルド済みの日英トップページから Hero をライトモードで撮影します。ヘッダーを除いた 1200 × 630 px の PNG が `dist/og/` に生成され、全ページの OGP と X の画像 URL に内容のハッシュが入ります。画像の手動差し替えやプレビューサーバーの起動は不要です。

ビルドには Google Chrome と日本語フォントが必要です。Chrome がない環境では `npx playwright-core install chromium` で Chromium を用意できます。GitHub Pages のビルドではランナーの Chrome と Noto CJK を使います。画像は `npm run preview` で確認できます。Hero が表示枠に収まらない場合は、切れた画像の公開を防ぐためビルドが失敗します。

### ページ内の画像

- ロゴは `assets/mochimochi-kun.svg` です。
- モニターは `assets/desktop.png` を使います。元画像は 1920 × 1080 で左右に各 260px の透明部分があります。別のレンダリングに替えるときは `src/components/Hero.astro` の import と余白、配信用の画像幅を確認してください。
- デスクトップ画面は `assets/about/` に追加します。PNG、WebP、AVIF、JPG、JPEG の小文字拡張子に対応しています。ファイル名の数字順で並び、1枚なら操作部を表示しません。説明は `src/components/Gallery.astro` の `descriptions` に追加できます。
- セキュリティの画像は `assets/security/` に置きます。拡張子はギャラリーと共通です。ファイル名は拡張子を除き `src/site.ts` の各項目の ID と一致させます。
- 写真の出典と利用条件は `src/Photo-Credits.md` から「写真クレジット」に掲載します。画像を変更したら、代替テキストと出典も確認してください。
- 現在のセキュリティ用画像は Linux Preview の撮影素材です。1枚目は写真のプレビューと下書き、2枚目は写真の選択、3枚目は文書の保存を示します。添付やファイルの受け渡しの成功、操作の安全性を確認した画面ではありません。

## 公開前の確認

[OS 本体のリリース](https://github.com/mochiOS/mochiOS/releases) と [開発状況](https://github.com/mochiOS/mochiOS/blob/master/readme.md) を確認します。開発ビルドと SDK は OS の配布版に含めません。

- `src/site.ts` の `release` は、OS の配布開始後に正式な `version` と `url` の組で設定します。`null` の間は「開発中」を表示し、配布ボタンは無効です。
- インストールガイドの公開後に `links.installGuide` を設定します。
- [Security ページの Blender 書き出し仕様](./security-assets.md) に従って `public/security/` に素材を配置し、再ビルドします。
- セキュリティの記述は指定原稿です。[資源アクセスの設計と移行状況](https://github.com/mochiOS/mochiOS/blob/master/docs/services/application-resource-authority.md) と対象ビルドを照合し、画面と原稿の両方を確認してください。
- 色と寸法は [omochi](https://github.com/mochiOS/ViewKit/blob/main/docs/omochi.md)、[Figma エクスポート](https://github.com/mochiOS/ViewKit/tree/main/resources/var)、[Theme](https://github.com/mochiOS/ViewKit/blob/main/src/theme/theme.rs) を参照しています。

## 依存関係

Astro 7.5.3 の SVGO 4.1.0 に限り `css-select` と `css-what` のバージョンを `overrides` で指定しています。SVGO の更新時は指定を外せるか確認し、クリーンインストール、サイトのビルド、ロゴの表示を再確認してください。

[License](./license)
