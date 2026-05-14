# rakuten-room-tool

楽天ROOMに投稿する商品紹介文を作るための、初心者向けミニツールです。

## できること

- 商品名・特徴・おすすめポイントをもとに紹介文を作る
- 子育て中の人にも伝わりやすい文章を作る
- 楽天ROOMに貼りやすい短めの文章を作る

## 最初の使い方

このリポジトリは Node.js で動かす想定です。

```bash
npm install
npm start
```

## ファイル構成

```text
rakuten-room-tool/
├─ README.md
├─ package.json
├─ .gitignore
├─ src/
│  ├─ main.js
│  └─ text-generator.js
└─ data/
   └─ products.json
```

## 各ファイルの役割

### `src/main.js`

ツールを動かす入口です。
サンプル商品を使って、楽天ROOM向けの紹介文を表示します。

### `src/text-generator.js`

紹介文を作る処理を書いている場所です。
今後、文章の雰囲気や長さをここで調整できます。

### `data/products.json`

商品データのサンプル置き場です。
あとから楽天ROOMで紹介したい商品を増やしていけます。

## 今後やりたいこと

- 商品ジャンルごとの紹介文テンプレートを増やす
- 子育て向け、プレゼント向け、節約向けなどの文章パターンを追加する
- ChatGPTに渡しやすいプロンプトを自動生成する
