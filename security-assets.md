# Security ページの Blender 書き出し仕様

納品先は `homepage/public/security/` です。動画2本と静止画3枚で構成します。トップページのスクリーンショットを置く `assets/security/` とは別です。

| セクション | ファイル名 | 推奨サイズと縦横比 | 時間・フレーム | 目標容量 |
| --- | --- | --- | --- | --- |
| アプリケーションの隔離 | `isolation.mp4` | 1920 × 960 px、2:1 | 30 fps 固定、6秒、180枚 | 2〜5 MB |
| 同上、終了時・動きの軽減時 | `isolation.webp` | 1920 × 960 px、2:1 | 180番の1枚 | 350 KB 以下 |
| データへのアクセス制御 | `sharing.mp4` | 1920 × 960 px、2:1 | 30 fps 固定、3秒分、90枚 | 4〜10 MB |
| 同上、終了状態の静止画 | `sharing.webp` | 1920 × 960 px、2:1 | 90番の1枚 | 350 KB 以下 |
| Effect Architecture | `inspection.webp` | 1920 × 960 px、2:1 | 静止画1枚 | 500 KB 以下 |

## 共通設定

1. Blender の出力プロパティで X 1920、Y 960、倍率 100%、ピクセル比 1:1 にします。すべて横長の 2:1 です。画面上の最大幅は 1088 CSS px で、スマホも同じ素材を縮小表示します。別のモバイル素材は不要です。
2. 背景は純白（#FFFFFF）、透過なし。Film の Transparent をオフにします。透明なガラスも背景と一緒にレンダリングします。画面端の白がページとつながるよう、表示変換後の隅の画素を確認してください。
3. 色管理はディスプレイ sRGB、ビュー変換 Standard、露出 0、ガンマ 1 を基準にします。必要ならコンポジターで背景を白に合わせます。静止画は sRGB、動画は SDR BT.709 です。HDR やアルファは不要です。
4. 作業用の出力先をサイトの外に作り、水槽は `ink/`、写真は `photo/` にします。フレーム開始は 1、ステップは 1、出力は PNG、RGB、8 bit、ファイル名は `0001.png` からの4桁連番です。Render Animation で書き出します。連番をブラウザーには配信しません。

## 水槽

1番は Files、Mail、Edit の順で透明な水が入った状態。中央への一滴と拡散を経て、180番では中央だけが青く、左右は透明なままにします。最後の数フレームは落ち着いた構図にします。

H.264 MP4、音声なし、CRF 18、キーフレーム間隔は最大30枚。表示領域に入ると1回だけ再生します。終了時と自動再生が許可されない場合には最終静止画を使います。

## 写真の受け渡し

1番は Files 側に複数枚、Mail 側は空。選択した写真のコピーだけが弧を描き、90番で Mail 側に1枚が届きます。元の写真は Files 側に残します。スクロールを止めた場所で絵が成立するようにし、前後の長い静止区間は設けません。

H.264 MP4、音声なし、全フレームをキーフレームにします。3秒は符号化上の長さです。実際の表示時間はスクロール次第です。画像中央が画面上端から高さの78%に来たところを開始、28%を終了として、動画の再生位置をフレーム単位で変更します。上へ戻ると逆順になります。自動再生やページの固定はしません。

## 検査機

静止画1枚です。スーツケースが検査機の中にあり、検査対象とロゴが同時に分かる構図にします。Render Image 後、Image → Save As で WebP、RGB、Quality 92、Save As Render を選び、`inspection.webp` として保存します。初期と最終の区別はありません。

## 動画と静止画の変換

次の例は FFmpeg の libx264、libwebp を使います。作業用フォルダーから各行を実行してください。RGB の PNG を BT.709 の映像向けに変換し、先頭に索引を置きます。

```sh
ffmpeg -framerate 30 -start_number 1 -i ink/%04d.png -frames:v 180 -an -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 18 -g 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart isolation.mp4
ffmpeg -framerate 30 -start_number 1 -i photo/%04d.png -frames:v 90 -an -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 21 -g 1 -bf 0 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart sharing.mp4
ffmpeg -i ink/0180.png -frames:v 1 -c:v libwebp -quality 92 isolation.webp
ffmpeg -i photo/0090.png -frames:v 1 -c:v libwebp -quality 92 sharing.webp
```

容量が目標を超える場合は、まず動画の CRF を 1〜2 上げます。写真の動画はシーク性能のため `-g 1` を維持します。フレームレートを変える場合は `src/scene.ts` の時間計算も変更してください。

## 差し替え確認

5ファイルだけを納品先に置き、homepage で `npm run build` を実行します。ファイルの有無はビルド時に判定します。静止画だけでも表示できます。動画と静止画の両方がない場合は薄いグレーの枠が残ります。

`/security/` で通常再生、戻りスクロール、最終フレームとの色合わせ、実機でのシーク応答を確認します。OS の動きの軽減を有効にして開き直すと、最終静止画がありさえすれば動画の取得をせずに表示します。
