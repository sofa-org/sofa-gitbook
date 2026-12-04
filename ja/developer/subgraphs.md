---
description: "The Graph のインデックスプロトコルを使用して、リアルタイムで正確なブロックチェーンデータアクセスを提供し、効率的で応答性の高いアプリケーションの開発をサポートしています。"
---

# サブグラフ

私たちは、[The Graph](https://thegraph.com/) のインデックスプロトコルを使用することで、リアルタイムで正確なブロックチェーンデータアクセスを提供し、効率的で応答性の高いアプリケーションの開発をサポートしています。サブグラフは、Ethereum に保存されたデータをインデックス化し、このデータを GraphQL を介してクエリするための強力なツールです。

以下は、カスタムサブグラフを利用してプロトコル内の関連データをクエリする方法です。

| サブグラフ                | クエリ URL                                  |
|-------------------------|--------------------------------------------|
| SOFA Mainnet            | https://gateway.thegraph.com/api/your-api-key/subgraphs/id/5Po2c7F3DiGty1pCRpsDF9yURbpapiWXmkw9ckbafLqe |
| SOFA Arbitrum           | https://gateway.thegraph.com/api/your-api-key/subgraphs/id/HcQUG7TbdiSUpsNd4QxJ54iAHvD4TjmkUxsTfkgFdhmC |
| SOFA BSC                | https://gateway.thegraph.com/api/your-api-key/subgraphs/id/88UgiNTsJjJ15V1GXTRnUxJBza3ZsrYZyUdAiVuRwQbX |
| SOFA Polygon            | https://gateway.thegraph.com/api/your-api-key/subgraphs/id/5AyRj7tY5HsXznUBCQMKuVbbdcBXQfSRQ5K77wMBwER1 |
| SOFA Sei                | https://gateway.thegraph.com/api/your-api-key/subgraphs/id/9NTKYrnPsZASfbe8gx55ZqmViWLwEZNArbkQbC6cXRVb |
| SOFA Automator Mainnet  | https://gateway.thegraph.com/api/your-api-key/subgraphs/id/Ao7xxFupmSqH8imXCCLKK8KJnBwkMrTrkGtFfP78Mqr |
| SOFA Automator Arbitrum | https://gateway.thegraph.com/api/your-api-key/subgraphs/id/7DKnoe1Hqek8BWrmMFKJF6RfNTH9z8th7yHqM7MCYjCt |

## サブグラフへのアクセス

私たちはプロトコルのデータのために特定のサブグラフを作成しました。これらのサブグラフには、トランザクション、アカウント、私たちの DeFi 商品に関連する特定のイベントなど、ブロックチェーンからインデックス化されたさまざまなエンティティが含まれています。以下の手順に従って、サブグラフ内のデータをクエリできます：

### ステップ 1: エンドポイントを見つける

インタラクションしたいサブグラフに対応する GraphQL エンドポイント URL を見つけます。これは通常、ウェブアドレスリンクとして表示されます。最新のエンドポイントを使用していることを確認してください。

### ステップ 2: スキーマを理解する

スキーマは、サブグラフ内のエンティティと実行可能なクエリのタイプを説明します。スキーマを理解することは、効率的なクエリを書くために重要です。

### ステップ 3: GraphQL クエリを書く

スキーマに基づいて、サブグラフからデータをクエリするための GraphQL クエリを書き始めることができます。GraphQL は非常に特定のクエリを可能にし、興味のあるフィールドのみを要求します。たとえば、各トランザクションの詳細情報をクエリしたい場合、次のようなクエリを書くことができます：

```graphql
{
  transactions(first: 5) {
    vault
    tradingFeeRate
    totalCollateral
    timestamp
    term
    spreadAPR
    referral
    minter
    makerCollateral
    maker
    id
    hash
    expiry
    collateralAtRiskPercentage
    borrowAPR
    anchorPrices
  }
}
```

これにより、ブロックチェーン上の最初の 5 件の取引とその関連詳細が返されます。

### ステップ 4: クエリリクエストを送信

GraphQL をサポートする任意の HTTP クライアントを使用してクエリリクエストを送信します。curl のようなコマンドラインツールや、apollo-client のようなアプリケーションに統合されたライブラリを使用できます。通常、リクエストはエンドポイント URL に対して POST リクエストとして送信されます。

curl を使用したコード例は以下の通りです：

```bash
curl -X POST -H "Content-Type: application/json" --data '{"query": "{ transactions(first: 5) { id vault totalCollateral minter timestamp } }"}'  https://api.studio.thegraph.com/query/77961/sofa-mainnet/version/latest
```

実際の状況に基づいて URL を置き換えてください。

### ステップ 5: レスポンスを分析して使用する

クエリリクエストが送信されると、GraphQL サービスは JSON 形式でレスポンスを返します。このデータをアプリケーション内で処理するか、フロントエンドでユーザーに直接表示できます。

## ベストプラクティス

- **クエリ変数を使用する**: 同じ構造のクエリを異なるパラメータで頻繁に実行する必要がある場合、クエリ変数を使用するとクエリの再利用が容易になります。
- **エラーを処理する**: 通常のレスポンスに加えて、GraphQL はエラー情報も返すことがあります。クライアントコードがこれらの状況を適切に処理できるようにしてください。

上記の手順に従うことで、SOFA プロトコルに関するデータをクエリするために The Graph を効果的に使用し、開発プロジェクトをサポートできます。さらなる情報については、残りの開発者ドキュメントやサブグラフ関連リソースを参照してください。

