---
description: "DNT（レンジバウンド）商品向けの dApp API エンドポイント：推奨 RFQ リスト、見積もり照会、勝率。"
---

# DNT

## 推奨 DNT RFQ リスト照会

```http
GET /rfq/dnt/recommended-list
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| -------------------- | ------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| vault | true | string | コントラクト情報 |
| chainId | true | int | チェーン ID |

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 は返された結果が正常であることを示します |
| message | string | 例外が発生した場合に返されるエラーメッセージ |
| value | list[object] | 以下に示す通り |

オブジェクト

| **フィールド名** | **タイプ** | **説明** |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId | number | RFQ ID |
| chainId | int | チェーン ID |
| vault | string | コントラクトアドレス |
| riskType | string | リスクタイプ: PROTECTED, RISKY |
| forCcy | string | 基礎通貨 |
| domCcy | string | 通貨ペア |
| depositCcy | string | 申込通貨 |
| lowerBarrier | number | 下限価格 |
| upperBarrier | number | 上限価格 |
| depositAmount | number | RFQ 購入額 |
| expiry | number | 満期のタイムスタンプ（例：1672387200） |
| timestamp | number | 現在の価格のトリガー時間；次の観測開始時間はこのロジックに基づいて計算されます |
| observationStart | number | タイムスタンプに基づくノックイン/アウトの観測開始時間の推定値 |
| feeRate | object | 取引および決済手数料率（オプション） |
| leverageInfo | object | ローン情報（オプション） |
| relevantDollarPrices | list[object] | RCH 価格変換およびエアドロップ計算に必要なトークン価格（オプション） |
| amounts | object | 計算された金額（オプション） |
| apyInfo | object | 年率換算情報、非 Surge 商品で利用可能（オプション） |
| oddsInfo | object | オッズ情報、Surge 商品で利用可能（オプション） |
| quote | object | |
| \> anchorPrices | list[string] | 20000000000, 30000000000 |
| \> makerCollateral | string | メーカーの担保額 |
| \> totalCollateral | string | 総担保額（テイカー+メーカー） |
| \> collateralAtRisk | string | 保証付きの場合に必須（オプション） |
| \> makerBalanceThreshold | string | メーカーの残高閾値 |
| \> deadline | number | 有効期限のタイムスタンプ（例：1672387200） |
| \> makerWallet | string | メーカーのウォレット（オプション） |
| \> signature | string | 署名（オプション） |

**リクエスト例**

```http
GET rfq/dnt/recommended-list?vault=xxxxxx&chainId=1
```

**レスポンス**

```json
{
    "code":0,
    "message":"",
    "value":[
        {
            "rfqId":1233992,
            "riskType":"PROTECTED",
            "forCcy":"BTC",
            "expiry":1672387200,
            "lowerBarrier":18000,
            "upperBarrier":24000,
            "depositCcy":"BTC",
            "depositAmount": 0.05,
            "protectedApy":0.01,
            "deadline":1672279892,
            "recommended":true,
            "quote":
                {
                    "rfqId":1233992,
                    "inRangeApy":0.25,
                    "tenor":7.9,
                    "fundingAmount":0.25,
                    "depositAmount":1,
                    "premiumCoin":"BTC",
                    "premiumAmount":0.05,
                    "bookingQuantity":0.3,
                    "totalAmount":0.05,
                    "payoff":0.3,
                    "deadline":1672279892,
                    "signature":"dsdkksdsksdk"
                }
            
        }
    ]
}
```

## DNT 照会

- 注意事項:
  - 純粋な問い合わせリクエストでは、ユーザーのウォレットアドレスを渡さないでください。
  - ユーザーのウォレットアドレスは、申込時にのみ渡してください。

```http
GET /rfq/dnt/quote
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault | true | string | コントラクト情報 |
| chainId | true | int | チェーン ID |
| expiry | true | number | 満期日の秒単位のタイムスタンプ、例：1672387200 |
| lowerBarrier | true | number | 下限価格 |
| upperBarrier | true | number | 上限価格 |
| depositAmount | true | number | RFQ 購入額 |
| inputApyDefinition | true | string | 入力 APY がどのように計算されるかを示す Enum：OptimusDefaultAPY、BinanceDntAPY、AaveLendingAPY |
| protectedApy | false | number | 保証年利（RISKY の場合は空、protected の場合は必須） |
| fundingApy | false | number | AAVE 年利（RISKY の場合は空、protected の場合は必須） |
| takerWallet | false | string | 問い合わせ者のウォレットの公開アドレス情報 |

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 は返された結果が正常であることを示します |
| message | string | 例外が発生した場合に返されるエラーメッセージ |
| value | object | 以下に示す通り |

オブジェクト

| **フィールド名** | **タイプ** | **説明** |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId | number | RFQ ID |
| vault | string | コントラクトアドレス |
| chainId | int | チェーン ID |
| riskType | string | リスクタイプ: PROTECTED, RISKY |
| forCcy | string | 基礎通貨 |
| domCcy | string | 通貨ペア |
| depositCcy | string | 申込通貨 |
| lowerBarrier | number | 下限価格 |
| upperBarrier | number | 上限価格 |
| depositAmount | number | RFQ 購入額 |
| expiry | number | 満期のタイムスタンプ（例：1672387200） |
| timestamp | number | 現在の価格のトリガー時間；次の観測開始時間はこのロジックに基づいて計算されます |
| observationStart | number | タイムスタンプに基づくノックイン/アウトの観測開始時間の推定値 |
| feeRate | object | 取引および決済手数料率（オプション） |
| leverageInfo | object | ローン情報（オプション） |
| relevantDollarPrices | list[object] | RCH 価格変換およびエアドロップ計算に必要なトークン価格（オプション） |
| amounts | object | 計算された金額（オプション） |
| apyInfo | object | 年率換算情報、非 Surge 商品で利用可能（オプション） |
| oddsInfo | object | オッズ情報、Surge 商品で利用可能（オプション） |
| quote | object | |
| \> quoteId | number | |
| \> anchorPrices | list[string] | 20000000000, 30000000000 |
| \> makerCollateral | string | メーカーの担保額 |
| \> totalCollateral | string | 総担保額（テイカー+メーカー） |
| \> collateralAtRisk | string | 保証付きの場合に必須（オプション） |
| \> makerBalanceThreshold | string | メーカーの残高閾値 |
| \> deadline | number | 有効期限のタイムスタンプ（例：1672387200） |
| \> makerWallet | string | メーカーのウォレット（オプション） |
| \> signature | string | 署名（オプション） |

## DNT 勝率

満期まで境界内に留まる確率

```http
GET rfq/dnt/winning-probabilities
```

**入力パラメータ**

| **フィールド名** | **必須** | **タイプ** | **説明** |
| --- | --- | --- | --- |
| forCcy | true | string | 基礎通貨 |
| expiry | true | number | 満期日の秒単位のタイムスタンプ、例：1672387200 |
| lowerBarrier | true | number | 下限価格 |
| upperBarrier | true | number | 上限価格 |

**レスポンスパラメータ**

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 は返された結果が正常であることを示します |
| message | string | 例外が発生した場合に返されるエラーメッセージ |
| value | list[object] | 以下に示す通り |

オブジェクト

| **フィールド名** | **タイプ** | **説明** |
| -------------- | ------------ | ---------------------------------------------- |
| spotPrice | number | スポット価格 |
| timestamp | number | |
| probabilities | object | 勝率 |

**リクエスト例**

```http
GET rfq/dnt/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerBarrier=xxx&upperBarrier=xxx
```

**レスポンス**

```json
{
    "code":0,
    "message":"",
    "value": {
        "spotPrice": 62121,
        "timestamp": 1727080594,
        "probabilities": {
            "probDntStayInRange": 0.4,
            "probBullTrendItmLowerStrike": null,
            "probBullTrendItmUpperStrike": null,
            "probBearTrendItmLowerStrike": null,
            "probBearTrendItmUpperStrike": null
        }
    }
}
```
