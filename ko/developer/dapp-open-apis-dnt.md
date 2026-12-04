---
description: "DNT (Rangebound) 제품용 dApp API 엔드포인트: 추천 RFQ 목록, 견적 조회 및 승리 확률."
---

# DNT

## 추천 DNT RFQ 목록 조회

```http
GET /rfq/dnt/recommended-list
```

**입력 매개변수**

| **필드 이름**       | **필수**  | **유형** | **설명**                                                                                           |
| -------------------- | ------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| vault              | true          | string   | 계약 정보                                                                                                   |
| chainId            | true          | int      | 체인 ID                                                                                                               |

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0은 반환 결과가 정상임을 나타냅니다   |
| message        | string       | 예외 발생 시 반환되는 오류 메시지 |
| value          | list[object] | 아래와 같이 표시됩니다                                               |

객체

| **필드 이름**               | **유형**     | **설명**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | RFQ ID                                                                                |
| chainId                      | int          | 체인 ID                                                                                          |
| vault                        | string       | 계약 주소                                                                                  |
| riskType                     | string       | 위험 유형: PROTECTED, RISKY                                                                       |
| forCcy                       | string       | 기초 통화                                                                               |
| domCcy                       | string       | 통화 쌍                                                                                     |
| depositCcy                   | string       | 구독 통화                                                                             |
| lowerBarrier                 | number       | 하한 가격                                                                                       |
| upperBarrier                 | number       | 상한 가격                                                                                       |
| depositAmount                | number       | RFQ 구매 금액                                                                               |
| expiry                       | number         | 만료 타임스탬프 (예: 1672387200)                                                               |
| timestamp                    | number         | 현재 가격의 트리거 시간; 다음 관찰 시작 시간은 이 논리를 기반으로 계산됩니다 |
| observationStart             | number         | 타임스탬프를 기반으로 한 녹인/녹아웃 관찰의 예상 시작 시간                        |
| feeRate             | object         | 거래 및 정산 수수료율 (선택 사항)                        |
| leverageInfo             | object         | 대출 정보 (선택 사항)                        |
| relevantDollarPrices             | list[object]         | RCH 가격 변환 및 에어드롭 계산에 필요한 토큰 가격 (선택 사항)                       |
| amounts             | object         | 계산된 금액 (선택 사항)                       |
| apyInfo             | object         | 연환산 정보, 비 Surge 제품에 대해 제공 (선택 사항)                     |
| oddsInfo             | object         | 배당률 정보, Surge 제품에 대해 제공 (선택 사항)                    |
| quote                        | object       |                                                                                                   |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | 메이커의 담보 금액                                                                         |
| \> totalCollateral            | string       | 총 담보 금액 (테이커+메이커)                                                             |
| \> collateralAtRisk | string       | 보장형일 때 필수 (선택 사항)                                                           |
| \> makerBalanceThreshold | string       | 메이커 잔액 한도                                                          |
| \> deadline                   | number         | 만료 타임스탬프 (예: 1672387200)                                                           |
| \> makerWallet                | string       | 메이커의 지갑 (선택 사항)                                                                     |
| \> signature                  | string       | 서명 (선택 사항)                                                                          |

**요청 예시**

```http
GET rfq/dnt/recommended-list?vault=xxxxxx&chainId=1
```

**응답**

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

## DNT 조회

- 참고:
  - 순수 조회 요청 시 사용자의 지갑 주소를 전달하지 마십시오.
  - 사용자의 지갑 주소는 구독 시에만 전달해야 합니다.

```http
GET /rfq/dnt/quote
```

**입력 매개변수**

| **필드 이름**     | **필수** | **유형** | **설명**                                                                                                        |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true         | string   | 계약 정보                                                                                                   |
| chainId            | true         | int      | 체인 ID                                                                                                               |
| expiry             | true         | number     | 만료 날짜의 초 단위 타임스탬프, 예: 1672387200                                                           |
| lowerBarrier       | true         | number   | 하한 가격                                                                                                            |
| upperBarrier       | true         | number   | 상한 가격                                                                                                            |
| depositAmount      | true         | number   | RFQ 구매 금액                                                                                                    |
| inputApyDefinition | true         | string   | 입력 APY가 계산되는 방식을 나타내는 Enum: OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy       | false        | number   | 보장된 연간 수익률 (RISKY의 경우 비어 있음, protected의 경우 필수)                                                      |
| fundingApy         | false        | number   | AAVE 연간 수익률 (RISKY의 경우 비어 있음, protected의 경우 필수)                                                            |
| takerWallet        | false        | string   | 조회자의 지갑 공개 주소 정보                                                                           |

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0은 반환 결과가 정상임을 나타냅니다   |
| message        | string       | 예외 발생 시 반환되는 오류 메시지 |
| value          | object       | 아래와 같이 표시됩니다                                 |

객체

| **필드 이름**               | **유형**     | **설명**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | RFQ ID                                                                                |
| vault                        | string       | 계약 주소                                                                                  |
| chainId                      | int          | 체인 ID                                                                                          |
| riskType                     | string       | 위험 유형: PROTECTED, RISKY                                                                       |
| forCcy                       | string       | 기초 통화                                                                               |
| domCcy                       | string       | 통화 쌍                                                                                     |
| depositCcy                   | string       | 구독 통화                                                                             |
| lowerBarrier                 | number       | 하한 가격                                                                                       |
| upperBarrier                 | number       | 상한 가격                                                                                       |
| depositAmount                | number       | RFQ 구매 금액                                                                               |
| expiry                       | number         | 만료 타임스탬프 (예: 1672387200)                                                               |
| timestamp                    | number         | 현재 가격의 트리거 시간; 다음 관찰 시작 시간은 이 논리를 기반으로 계산됩니다 |
| observationStart             | number         | 타임스탬프를 기반으로 한 녹인/녹아웃 관찰의 예상 시작 시간                        |
| feeRate             | object         | 거래 및 정산 수수료율 (선택 사항)                        |
| leverageInfo             | object         | 대출 정보 (선택 사항)                        |
| relevantDollarPrices             | list[object]         | RCH 가격 변환 및 에어드롭 계산에 필요한 토큰 가격 (선택 사항)                       |
| amounts             | object         | 계산된 금액 (선택 사항)                       |
| apyInfo             | object         | 연환산 정보, 비 Surge 제품에 대해 제공 (선택 사항)                     |
| oddsInfo             | object         | 배당률 정보, Surge 제품에 대해 제공 (선택 사항)                    |
| quote                        | object       |                                                                                                   |
| \> quoteId               | number |                                                                           |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | 메이커의 담보 금액                                                                         |
| \> totalCollateral            | string       | 총 담보 금액 (테이커+메이커)                                                             |
| \> collateralAtRisk | string       | 보장형일 때 필수 (선택 사항)                                                           |
| \> makerBalanceThreshold | string       | 메이커 잔액 한도                                                          |
| \> deadline                   | number         | 만료 타임스탬프 (예: 1672387200)                                                           |
| \> makerWallet                | string       | 메이커의 지갑 (선택 사항)                                                                     |
| \> signature                  | string       | 서명 (선택 사항)                                                                          |

## DNT 승리 확률

만료까지 경계 내에 머무를 확률

```http
GET rfq/dnt/winning-probabilities
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| forCcy          | true         | string       | 기초 통화      |
| expiry          | true         | number     | 만료 날짜의 초 단위 타임스탬프, 예: 1672387200 |
| lowerBarrier       | true         | number   | 하한 가격 |
| upperBarrier       | true         | number   | 상한 가격 |

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0은 반환 결과가 정상임을 나타냅니다   |
| message        | string       | 예외 발생 시 반환되는 오류 메시지 |
| value          | list[object] | 아래와 같이 표시됩니다                                 |

객체

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| spotPrice | number | 현물 가격 |
| timestamp | number |  |
| probabilities | object | 승리 확률  |

**요청 예시**

```http
GET rfq/dnt/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerBarrier=xxx&upperBarrier=xxx
```

**응답**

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
