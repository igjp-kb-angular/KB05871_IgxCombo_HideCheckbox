# IgxCombo のコンボアイテム左に表示されるチェックボックスを非表示にする

IgxCombo のドロップダウンの項目に表示されるチェックボックスを、非表示にするサンプルです。
チェックボックスには `igx-checkbox` というクラスが付いているため、このクラスに `display: none` を指定すると、非表示にできます。
このサンプルでは、コンポーネントのスタイルに `::ng-deep` を使って、`.igx-checkbox` を非表示にしています。

詳しい解説は、KB 記事「[IgxCombo のコンボアイテム左に表示されるチェックボックスを非表示にする](https://kb.jp.infragistics.com/?p=5871)」を参照してください。

## ポイント

- [src/app/home/home.scss](src/app/home/home.scss): `::ng-deep .igx-checkbox` に `display: none` を指定しています。
- [src/app/home/home.html](src/app/home/home.html): 地域名のデータを表示する `igx-combo` を配置しています。
- [src/app/local-data.ts](src/app/local-data.ts): コンボに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
