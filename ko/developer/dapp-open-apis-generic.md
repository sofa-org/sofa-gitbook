---
description: "공용 dApp API 엔드포인트: 거래 알림, 행사가격 및 만료, APY, 지갑 포지션 및 거래, $RCH 에어드롭 기록."
---

# 일반 인터페이스

## RFQ 삭제

온체인에 올라간 RFQ를 삭제합니다

```http
POST rfq/remove
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| rfqId          | true         | number       | .       |

**요청 예시**

```json
{  
"rfqId":123456  
}
```

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0은 반환 결과가 정상임을 나타냅니다   |
| message        | string       | 예외 발생 시 반환되는 오류 메시지 |
| value          | object       | .                               |


## 거래 알림

```http
POST rfq/trade
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| quotes | true | list[object] |   |
| \> rfqId | true | number |     |
| \> quoteId | true | number |     |
| \> txId | true | string | 거래 해시 |
| code | false | string | 초대 코드 |
| walletType | false | string | MetaMask, OKX Wallet, Coinbase 등과 같은 지갑 유형 |

**요청 예시**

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

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0은 반환 결과가 정상임을 나타냅니다   |
| message        | string       | 예외 발생 시 반환되는 오류 메시지 |
| value          | object       | .                               |

## 스트라이크 목록

```http
GET rfq/strike-list
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| indexPrice | true | number |  |
| forCcy | false | string | BTC-USDT 거래 쌍의 경우, 여기에는 BTC를 입력하십시오. 제공되지 않으면 기본 구성이 사용됩니다. |
| domCcy | false | string | BTC-USDT 거래 쌍의 경우, 여기에는 USDT를 입력하십시오. 제공되지 않으면 기본값은 USDT입니다. |


**요청 예시**

```json
{  
"indexPrice": 3750.8,  
"forCcy": "WBTC"  
}
```

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| strikes | list[number] | 기본 추천 행사가격 목록 |

## 만료 목록

```http
GET rfq/expiry-list
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| vault | true | string | 계약 주소 |
| chainId | true | int | 체인 ID |


**요청 예시**

```json
{  
"vault": "XXXXXXXXXXXXXX",  
"chainId": 1  
}
```

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| timestamp | number | 기준 시작 시간(초 단위 타임스탬프) |
| expiries | list[number] | 지원되는 만료 목록(초 단위 타임스탬프), 예: 1672387200 |

## Aave apy

```http
GET rfq/aave-apy
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | 체인 ID |
| ccy | string | 입금 통화 |
| avgApy | string | 지난 30일 동안 온체인에서 기록된 평균 APY |
| currentApy | string | 최신 AAVE APY |
| apyUsed | string | 미래 이자 수익을 추정하기 위해 SofaServer에서 실제로 사용된 APY |
| apyDefinition | string | APY에 해당하는 계산 정의 |

**응답 예시**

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

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |
| apyDefinition | false | string | APY에 해당하는 계산 정의; 기본값은 AaveLendingApy |


**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | 체인 ID |
| ccy | string | 입금 통화 |
| avgApy | string | 지난 30일 동안 온체인에서 기록된 평균 APY |
| currentApy | string | 최신 APY |
| apyUsed | string | 미래 이자 수익을 추정하기 위해 SofaServer에서 실제로 사용된 APY |
| apyDefinition | string | APY에 해당하는 계산 정의 |

**응답 예시**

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

## 지갑 포지션 가져오기

```http
POST /rfq/position-list
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 계약 주소 집합; 제공되지 않으면 모든 계약이 조회됩니다. |
| claimed | false | boolean | 상환되었는지 여부; 제공되지 않으면 모든 상태의 포지션이 조회됩니다. |
| expired | false | boolean | 만료되었는지 여부; 제공되지 않으면 모든 상태의 포지션이 조회됩니다. |
| concealed | false | boolean | 숨겨져 있는지 여부; 제공되지 않으면 모든 상태의 포지션이 조회됩니다. |
| positiveReturn | false | boolean | 상환 금액이 0보다 큰지 여부; 제공되지 않으면 모든 포지션이 조회됩니다. |
| positiveProfit | false | boolean | 수익이 원금을 초과하는지 여부; 제공되지 않으면 모든 포지션이 조회됩니다. |
| limit | false | Int | 조회 건수; 기본값은 100, 최대 300. |
| startDateTime | false | number | 해당 초 단위 타임스탬프 (해당 시점 포함), 예: 1672387200. |
| endDateTime | false | number | 해당 초 단위 타임스탬프 (해당 시점 포함), 예: 1672387200. |
| orderBy | false | string | "createdAt" 또는 "return", 정렬 방법: "createdAt" (업데이트 시간, 기본값) 또는 "return" (수익). |
| orderDirection | false | string | "desc" 또는 "asc", 기본값은 "desc" (내림차순). |
| wallet | false | string | 지갑 주소 (비어 있으면 모든 지갑 주소가 조회됩니다). |

참고: 지정된 `startDateTime` 및 `endDateTime` 내에서 결과 수가 300을 초과하면 폴링을 사용하여(이 경우 `orderBy`는 `"createdAt"`으로 설정해야 함) 계속 조회할 수 있습니다. n번째 폴링 요청의 `endDateTime` 매개변수는 (n-1)번째 폴링 결과의 마지막 레코드의 `createdAt`으로 설정해야 합니다. 모든 데이터를 검색한 후에는 `id` 필드를 기준으로 중복을 제거해야 합니다.

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 아래와 같이 표시됩니다 |

객체

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | 포지션에 해당하는 제품 ID (The Graph 데이터의 `productId`와 일치). 이 ID는 체인 + 금고 차원 내에서 고유하며 포지션 잔액을 조회하는 데 사용할 수 있습니다. |
| positionId | string | 체인 차원 내에서 고유한 포지션 ID. |
| product | object | 제품 정보. |
| wallet | string | 지갑 주소. |
| createdAt | number | 해당 초 단위 타임스탬프, 예: 1672387200. |
| updatedAt | number | 해당 초 단위 타임스탬프, 예: 1672387200. |
| claimed | boolean | 포지션이 상환되었는지 여부. |
| takerAllocationRate | number | 계산 시점을 기준으로 소유자가 베팅 풀에서 가져갈 수 있는 비율을 추정합니다. 만료 전에는 추정 값입니다. |
| triggerTime | number | Rangebound의 경우 최초 돌파 시간; Rangebound가 아닌 경우 정산 시간, 초 단위. |
| triggerPrice | number | Rangebound의 경우 최초 돌파 가격; Rangebound가 아닌 경우 정산 가격. |
| feeRate | object | 수수료율. |
| leverageInfo | object | 대출 정보 (선택 사항). |
| relevantDollarPrices | list[object] | RCH 가격 변환 및 에어드롭 계산에 필요한 토큰 가격. |
| amounts | object | 계산된 금액. |
| apyInfo | object | 연환산 정보, 비 Surge 제품에 대해 제공. |
| oddsInfo | object | 배당률 정보, Surge 제품에 대해 제공. |
| claimParams | object | 청구 매개변수 정보. |

**응답 예시**

```json
{
    "value": [{
        ...
    }]
}
```

## 지갑 거래 내역 가져오기

```http
POST /rfq/transaction-list
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 계약 주소 집합; 제공되지 않으면 모든 계약이 조회됩니다. |
| limit | false | Int | 조회 건수; 기본값은 100, 최대 300. |
| startDateTime | false | number | 해당 초 단위 타임스탬프 (해당 시점 포함), 예: 1672387200. |
| endDateTime | false | number | 해당 초 단위 타임스탬프 (해당 시점 포함), 예: 1672387200. |
| orderDirection | false | string | "desc" 또는 "asc", 기본값은 "desc" (내림차순). |
| taker | false | string | 테이커 지갑 주소 |
| maker | false | string | 메이커 지갑 주소 |
| claimParams | false | object | 상환 매개변수, position-list 데이터의 claimParams 필드에 해당합니다. |
| hash | false | string | 거래 해시 |

참고: taker, maker 및 claimParams 매개변수는 포지션에 해당하는 거래 기록을 찾기 위한 공동 조회에 사용될 수 있습니다(포지션은 여러 거래에 해당할 수 있음)(모든 매개변수가 필요하지는 않음).
지정된 `startDateTime` 및 `endDateTime` 내에서 결과 수가 300을 초과하면 폴링을 사용하여(이 경우 `orderBy`는 `"createdAt"`으로 설정해야 함) 계속 조회할 수 있습니다. n번째 폴링 요청의 `endDateTime` 매개변수는 (n-1)번째 폴링 결과의 마지막 레코드의 `createdAt`으로 설정해야 합니다. 모든 데이터를 검색한 후에는 `id` 필드를 기준으로 중복을 제거해야 합니다.

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 아래와 같이 표시됩니다 |

객체

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | 거래 해시 |
| takerWallet | string | 테이커 지갑 주소. |
| makerWallet | string | 메이커 지갑 주소. |
| product | object | 제품 정보. |
| createdAt | number | 해당 초 단위 타임스탬프, 예: 1672387200. |
| takerAllocationRate | number | 계산 시점을 기준으로 소유자가 베팅 풀에서 가져갈 수 있는 비율을 추정합니다. 만료 전에는 추정 값입니다. |
| triggerTime | number | Rangebound의 경우 최초 돌파 시간; Rangebound가 아닌 경우 정산 시간, 초 단위. |
| triggerPrice | number | Rangebound의 경우 최초 돌파 가격; Rangebound가 아닌 경우 정산 가격. |
| feeRate | object | 수수료율. |
| leverageInfo | object | 대출 정보 (선택 사항). |
| relevantDollarPrices | list[object] | RCH 가격 변환 및 에어드롭 계산에 필요한 토큰 가격. |
| amounts | object | 계산된 금액. |
| apyInfo | object | 연환산 정보, 비 Surge 제품에 대해 제공. |
| oddsInfo | object | 배당률 정보, Surge 제품에 대해 제공. |

**응답 예시**

```json
{
    "value": [{
        ...
    }]
}
```

## 손실 포지션 숨기기

```http
POST rfq/position/conceal
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| chainId | true | int | 체인 ID |
| positionIds | true | List[string] | positionId 목록，최대 20개 |

**요청 예시**

```json
{
    "positionIds": [
        "aaaa","bbbb"
    ],
    "chainId": 1
}
```

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0은 반환 결과가 정상임을 나타냅니다   |
| message        | string       | 예외 발생 시 반환되는 오류 메시지 |
| value          | object       | .                               |


## 보류 중인 거래 가져오기

이는 주로 기반 포지션 데이터 동기화 문제를 해결하기 위한 것입니다. 여기서 조회된 데이터는 (블록체인 포크 경쟁으로 인해) 사라질 수 있습니다.

```http
POST rfq/transactions/pending
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 계약 주소 집합; 제공되지 않으면 모든 계약이 조회됩니다. |
| taker | false | string | 테이커 지갑 주소 |
| maker | false | string | 메이커 지갑 주소 |

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 아래와 같이 표시됩니다 |

객체

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | 거래 해시 |
| takerWallet | string | 테이커 지갑 주소. |
| makerWallet | string | 메이커 지갑 주소. |
| product | object | 제품 정보. |
| createdAt | number | 해당 초 단위 타임스탬프, 예: 1672387200. |
| takerAllocationRate | number | 계산 시점을 기준으로 소유자가 베팅 풀에서 가져갈 수 있는 비율을 추정합니다. 만료 전에는 추정 값입니다. |
| triggerTime | number | Rangebound의 경우 최초 돌파 시간; Rangebound가 아닌 경우 정산 시간, 초 단위. |
| triggerPrice | number | Rangebound의 경우 최초 돌파 가격; Rangebound가 아닌 경우 정산 가격. |
| feeRate | object | 수수료율. |
| leverageInfo | object | 대출 정보 (선택 사항). |
| relevantDollarPrices | list[object] | RCH 가격 변환 및 에어드롭 계산에 필요한 토큰 가격. |
| amounts | object | 계산된 금액. |
| apyInfo | object | 연환산 정보, 비 Surge 제품에 대해 제공. |
| oddsInfo | object | 배당률 정보, Surge 제품에 대해 제공. |


## RCH 에어드롭 기록 가져오기

```http
GET rfq/airdrop/history
```

**입력 매개변수**

| **필드 이름** | **필수** | **유형** | **설명** |
| --- | --- | --- | --- |
| wallet | true | string | 지갑 주소|
| startDateTime | true | number | 해당 초 단위 타임스탬프 (해당 시점 포함), 예: 1672387200. |
| endDateTime | true | number | 해당 초 단위 타임스탬프 (해당 시점 포함), 예: 1672387200. |
| orderBy | false | string | "dateTime" 또는 "rch", 정렬 방법: "dateTime" (에어드롭 시간, 기본값) 또는 "rch" (수량). |
| orderDirection | false | string | "desc" 또는 "asc", 기본값은 "desc" (내림차순). |

**응답 매개변수**

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 아래와 같이 표시됩니다 |

객체

| **필드 이름** | **유형**     | **설명**                                |
| -------------- | ------------ | ---------------------------------------------- |
| dateTime | long | 현재 초 단위 타임스탬프, 예: 1672387200. |
| wallet | string | 지갑 주소 |
| volume | string | 거래량 |
| rch | string | 에어드롭 수량, 원시 값이며 1e18로 나누어야 합니다 |
| merkleProof | string | 머클 증명  |
