# Apple Watchの録音から、会議で決まったことを探す

[SayWatch](https://saywatch.dadao.life/ja/about) の開発チームが提供する、文字起こし用の読み取り専用MCPサーバーです。Apple Watchで録音し、iPhoneで文字起こしした内容を、MacのClaude CodeやCursorなどから検索できます。

## 録音を使わずに検索を試す

Node.js 18以降でこのリポジトリのルートから実行します。AIの契約も実際の録音も不要です。

```sh
node examples/check-ja.mjs
```

[サンプル](examples/check-ja.mjs)は一時フォルダに「予算は金曜日に確認します。」「資料は明日配ります。」の2文を作り、実際のサーバーを起動して検索します。

| 検索語 | 結果 | 理由 |
|---|---|---|
| 予算 金曜日 | 1件 | 同じ文に両方の語がある |
| 予算 資料 | 0件 | 同じ録音でも別の文に分かれている |

検索結果が空なら、まず「予算」だけで検索し、前後の文を確認してください。言い換えや表記の違いも試してみましょう。

## 自分の文字起こしを検索する

1. iPhoneのSayWatchの設定でPC向けのフォルダ同期を有効にし、専用のフォルダを選びます。Macの既定の場所はiCloud Drive内のSayWatchです。
2. Macで同期先の `recordings` にJSONファイルがあることを確認します。音声ファイルはこの連携には使いません。
3. Claude Codeで次を実行します。別のフォルダやCursorを使う場合は[設定例](README.md#install)を参照してください。

```sh
claude mcp add saywatch -- npx -y saywatch-mcp
```

「今週の録音から『予算』を検索して、決まった金額と、まだ未確定の金額を分けて。発言の時刻も添えて」と聞いてみてください。手首で付けた印の前後を探すには `get_marked_moments` が使えます。重要な数字は録音で確認してください。

## データの扱い

MCPサーバーはローカルの文字起こしを読み取ります。フォルダの同期やAIクライアントが取得した文章の送信は、それぞれのサービスや設定に依存します。機密情報を扱う場合は、共有してよい記録だけを専用フォルダに入れ、ツールの実行許可と送信先を確認してください。

[日本語FAQ](https://saywatch.dadao.life/ja/faq) · [日本のApp Store](https://apps.apple.com/jp/app/id6835668680?pt=128771567&ct=githubja&mt=8)
