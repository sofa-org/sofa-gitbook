---
description: "共通の dApp API エンドポイント：取引通知、ストライクと満期、APY、ウォレットのポジションと取引、$RCH エアドロップ履歴。"
---

# 汎用インターフェース

## RFQ の削除

オンチェーンに存在する RFQ を削除します

```http
POST rfq/remove
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| rfqId | true | number | . |

**リクエスト例**

```json
{  
"rfqId":123456  
}
```

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 は返された結果が正常であることを示します |
| message | string | 例外が発生した場合に返されるエラーメッセージ |
| value | object | . |


## 取引通知

```http
POST rfq/trade
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| quotes | true | list[object] | |
| \> rfqId | true | number | |
| \> quoteId | true | number | |
| \> txId | true | string | 取引ハッシュ |
| code | false | string | 招待コード |
| walletType | false | string | ウォレットタイプ（MetaMask、OKX Wallet、Coinbase など） |

**リクエスト例**

```json
{
    "quotes": [
        {
            "rfqId": 123456,
            "quoteId": 333,
            "txId": "adsswe"
        }
    ],
    "code": "adsswe"
}
```

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 は返された結果が正常であることを示します |
| message | string | 例外が発生した場合に返されるエラーメッセージ |
| value | object | . |

## ストライクリスト

```http
GET rfq/strike-list
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| indexPrice | true | number | |
| forCcy | false | string | BTC-USDT 取引ペアの場合、ここに BTC を入力してください。指定がない場合は、デフォルト設定が使用されます。|
| domCcy | false | string | BTC-USDT 取引ペアの場合、ここに USDT を入力してください。指定がない場合は、デフォルトで USDT になります。|


**リクエスト例**

```json
{  
"indexPrice": 3750.8,  
"forCcy": "WBTC"  
}
```

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| strikes | list[number] | デフォルトの推奨ストライク価格リスト |

## 満期リスト

```http
GET rfq/expiry-list
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| vault | true | string | コントラクトアドレス |
| chainId | true | int | チェーン ID |


**リクエスト例**

```json
{  
"vault": "XXXXXXXXXXXXXX",  
"chainId": 1  
}
```

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| timestamp | number | ベースライン開始時間（秒単位のタイムスタンプ） |
| expiries | list[number] | サポートされている満期リスト（秒単位のタイムスタンプ）、例：1672387200 |

## Aave apy

```http
GET rfq/aave-apy
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| chainId | true | number | |
| ccy | true | string | USDT |

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | チェーン ID |
| ccy | string | 入金通貨 |
| avgApy | string | 過去 30 日間にオンチェーンで記録された平均 APY |
| currentApy | string | 最新の AAVE APY |
| apyUsed | string | 将来の利息収入を推定するために SofaServer で実際に使用された APY |
| apyDefinition | string | APY に対応する計算定義 |

**レスポンス例**

```json
{  
"chainId": 1,  
"ccy":"USDT",  
"avgApy":"0.23442",  
"currentApy":"0.23442",  
"apyUsed":"0.23442",  
"apyDefinition":"AAVE_LENDING_APY"  
}
```

## Apy

```http
GET rfq/apy
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| chainId | true | number | |
| ccy | true | string | USDT |
| apyDefinition | false | string | APY に対応する計算定義; デフォルトは AaveLendingApy |


**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | チェーン ID |
| ccy | string | 入金通貨 |
| avgApy | string | 過去 30 日間にオンチェーンで記録された平均 APY |
| currentApy | string | 最新の APY |
| apyUsed | string | 将来の利息収入を推定するために SofaServer で実際に使用された APY |
| apyDefinition | string | APY に対応する計算定義 |

**レスポンス例**

```json
{  
"chainId": 1,  
"ccy":"USDT",  
"avgApy":"0.23442",  
"currentApy":"0.23442",  
"apyUsed":"0.23442",  
"apyDefinition":"AAVE_LENDING_APY"  
}
```

## ウォレットポジションの取得

```http
POST /rfq/position-list
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| chainId | true | Int | |
| vaults | false | list[string] | コントラクトアドレスのセット; 提供されていない場合、すべてのコントラクトがクエリされます。|
| claimed | false | boolean | 引き換えられたかどうか; 提供されていない場合、すべてのステータスのポジションがクエリされます。|
| expired | false | boolean | 期限切れかどうか; 提供されていない場合、すべてのステータスのポジションがクエリされます。|
| concealed | false | boolean | 隠されているかどうか; 提供されていない場合、すべてのステータスのポジションがクエリされます。|
| positiveReturn | false | boolean | 引き換え金額が 0 より大きいかどうか; 提供されていない場合、すべてのポジションがクエリされます。|
| positiveProfit | false | boolean | リターンが元本を超えているかどうか; 提供されていない場合、すべてのポジションがクエリされます。|
| limit | false | Int | クエリの数; デフォルトは 100、最大は 300 です。|
| startDateTime | false | number | 対応するタイムスタンプ（秒単位、含む）、例: 1672387200。|
| endDateTime | false | number | 対応するタイムスタンプ（秒単位、含む）、例: 1672387200。|
| orderBy | false | string | "createdAt" または "return"、ソート方法: "createdAt"（更新時間、デフォルト）または "return"（リターン）。|
| orderDirection | false | string | "desc" または "asc"、デフォルトは "desc"（降順）。|
| wallet | false | string | ウォレットアドレス（空の場合、すべてのウォレットアドレスがクエリされます）。|

注: 指定された `startDateTime` と `endDateTime` の範囲内で結果の数が 300 を超える場合、ポーリングを使用できます（この場合、`orderBy` は `"createdAt"` に設定する必要があります）。n 回目のポーリングリクエストの `endDateTime` パラメータは、(n-1)回目のポーリング結果の最後のレコードの `createdAt` に設定する必要があります。すべてのデータを取得した後、`id` フィールドに基づいて重複を削除する必要があります。

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | number | |
| message | string | |
| value | list[object] | 以下に示す通り |

オブジェクト

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | ポジションに対応する商品 ID（The Graph データの `productId` に一致）。この ID はチェーン + ボールトの次元内で一意であり、ポジションの残高をクエリするために使用できます。|
| positionId | string | ポジション ID。チェーン次元内で一意です。|
| product | object | 商品情報。|
| wallet | string | ウォレットアドレス。|
| createdAt | number | 対応するタイムスタンプ（秒単位）、例: 1672387200。|
| updatedAt | number | 対応するタイムスタンプ（秒単位）、例: 1672387200。|
| claimed | boolean | ポジションが引き換えられたかどうか。|
| takerAllocationRate | number | 計算時点に基づき、オーナーがベッティングプールから受け取れる割合を推定します。満期前は、これは推定値です。|
| triggerTime | number | レンジバウンドの場合、最初のブレイクアウト時間。レンジバウンド以外の場合、決済時間（秒単位）。|
| triggerPrice | number | レンジバウンドの場合、最初のブレイクアウト価格。レンジバウンド以外の場合、決済価格。|
| feeRate | object | 手数料率。|
| leverageInfo | object | ローン情報（オプション）。|
| relevantDollarPrices | list[object] | RCH 価格変換およびエアドロップ計算に必要なトークン価格。|
| amounts | object | 計算された金額。|
| apyInfo | object | 年率換算情報、非 Surge 商品で利用可能。|
| oddsInfo | object | オッズ情報、Surge 商品で利用可能。|
| claimParams | object | 請求パラメータ情報。|

**レスポンス例**

```json
{
    "value": [{
        ...
    }]
}
```

## ウォレット取引の取得

```http
POST /rfq/transaction-list
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| chainId | true | Int | |
| vaults | false | list[string] | コントラクトアドレスのセット; 提供されていない場合、すべてのコントラクトがクエリされます。|
| limit | false | Int | クエリの数; デフォルトは 100、最大は 300 です。|
| startDateTime | false | number | 対応するタイムスタンプ（秒単位、含む）、例: 1672387200。|
| endDateTime | false | number | 対応するタイムスタンプ（秒単位、含む）、例: 1672387200。|
| orderDirection | false | string | "desc" または "asc"、デフォルトは "desc"（降順）。|
| taker | false | string | テイカーのウォレットアドレス |
| maker | false | string | メイカーのウォレットアドレス |
| claimParams | false | object | 引き換えパラメータ。position-list データの claimParams フィールドに対応します。|
| hash | false | string | トランザクションハッシュ |

注: taker、maker、claimParams パラメータは、ポジションに対応する取引記録を見つけるための複合クエリに使用できます（ポジションは複数の取引に対応する場合があります）（すべてのパラメータが必須というわけではありません）。
指定された `startDateTime` と `endDateTime` の範囲内で結果の数が 300 を超える場合、ポーリングを使用してクエリを続行できます（この場合、`orderBy` は `"createdAt"` に設定する必要があります）。n 回目のポーリングリクエストの `endDateTime` パラメータは、(n-1) 回目のポーリング結果の最後のレコードの `createdAt` に設定する必要があります。すべてのデータを取得した後、`id` フィールドに基づいて重複を削除する必要があります。

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | number | |
| message | string | |
| value | list[object] | 以下に示す通り |

オブジェクト

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | |
| hash | string | トランザクションハッシュ |
| takerWallet | string | テイカーウォレットアドレス。|
| makerWallet | string | メイカーウォレットアドレス。|
| product | object | 商品情報。|
| createdAt | number | 対応するタイムスタンプ（秒単位）、例: 1672387200。|
| takerAllocationRate | number | 計算時点に基づき、オーナーがベッティングプールから受け取れる割合を推定します。満期前は、これは推定値です。|
| triggerTime | number | レンジバウンドの場合、最初のブレイクアウト時間。レンジバウンド以外の場合、決済時間（秒単位）。|
| triggerPrice | number | レンジバウンドの場合、最初のブレイクアウト価格。レンジバウンド以外の場合、決済価格。|
| feeRate | object | 手数料率。|
| leverageInfo | object | ローン情報（オプション）。|
| relevantDollarPrices | list[object] | RCH 価格変換およびエアドロップ計算に必要なトークン価格。|
| amounts | object | 計算された金額。|
| apyInfo | object | 年率換算情報、非 Surge 商品で利用可能。|
| oddsInfo | object | オッズ情報、Surge 商品で利用可能。|

**レスポンス例**

```json
{
    "value": [{
        ...
    }]
}
```

## 損失ポジションを非表示にする

```http
POST rfq/position/conceal
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| chainId | true | int | チェーン ID |
| positionIds | true | List[string] | positionId リスト、最大 20 |

**リクエスト例**

```json
{
    "positionIds": [
        "aaaa","bbbb"
    ],
    "chainId": 1
}
```

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 は返された結果が正常であることを示します |
| message | string | 例外が発生した場合に返されるエラーメッセージ |
| value | object | . |


## 保留中の取引の取得

これは主に基盤となるポジションデータの同期問題に対処するためのものです。ここで取得されたデータは消失する可能性があります（ブロックチェーンのフォーク競争による）。

```http
POST rfq/transactions/pending
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| chainId | true | Int | |
| vaults | false | list[string] | コントラクトアドレスのセット; 提供されていない場合、すべてのコントラクトがクエリされます。|
| taker | false | string | テイカーのウォレットアドレス |
| maker | false | string | メイカーのウォレットアドレス |

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | number | |
| message | string | |
| value | list[object] | 以下に示す通り |

オブジェクト

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | |
| hash | string | トランザクションハッシュ |
| takerWallet | string | テイカーウォレットアドレス。|
| makerWallet | string | メイカーウォレットアドレス。|
| product | object | 商品情報。|
| createdAt | number | 対応するタイムスタンプ（秒単位）、例: 1672387200。|
| takerAllocationRate | number | 計算時点に基づき、オーナーがベッティングプールから受け取れる割合を推定します。満期前は、これは推定値です。|
| triggerTime | number | レンジバウンドの場合、最初のブレイクアウト時間。レンジバウンド以外の場合、決済時間（秒単位）。|
| triggerPrice | number | レンジバウンドの場合、最初のブレイクアウト価格。レンジバウンド以外の場合、決済価格。|
| feeRate | object | 手数料率。|
| leverageInfo | object | ローン情報（オプション）。|
| relevantDollarPrices | list[object] | RCH 価格変換およびエアドロップ計算に必要なトークン価格。|
| amounts | object | 計算された金額。|
| apyInfo | object | 年率換算情報、非 Surge 商品で利用可能。|
| oddsInfo | object | オッズ情報、Surge 商品で利用可能。|


## RCH エアドロップ履歴の取得

```http
GET rfq/airdrop/history
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| wallet | true | string | ウォレットアドレス|
| startDateTime | true | number | 対応するタイムスタンプ（秒単位、含む）、例：1672387200。|
| endDateTime | true | number | 対応するタイムスタンプ（秒単位、含む）、例：1672387200。|
| orderBy | false | string | "dateTime" または "rch"、ソート方法："dateTime"（エアドロップ時間、デフォルト）または "rch"（金額）。|
| orderDirection | false | string | "desc" または "asc"、デフォルトは "desc"（降順）。|

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | number | |
| message | string | |
| value | list[object] | 以下に示す通り |

オブジェクト

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| dateTime | long | 現在のタイムスタンプ（秒単位）、例：1672387200。|
| wallet | string | ウォレットアドレス |
| volume | string | 取引量 |
| rch | string | エアドロップ金額、生の値であり、1e18 で割る必要があります |
| merkleProof | string | マークル証明 |
