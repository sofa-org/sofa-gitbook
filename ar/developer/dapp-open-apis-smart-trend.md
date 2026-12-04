---
description: "نقاط نهاية واجهة برمجة تطبيقات dApp لمنتجات Smart Trend: قائمة RFQ الموصى بها، الاستعلام عن عروض الأسعار واحتمالية الربح."
---

# الاتجاه الذكي

## الاستعلام عن قائمة RFQ الموصى بها لـ Smart Trend

```http
GET rfq/smart-trend/recommended-list
```

**معلمات الإدخال**

| **اسم الحقل** | **مطلوب** | **النوع** | **الوصف** |
| -------------------- | ------------- | -------- | ------------------------------------------------------------ |
| vault | true | string | معلومات العقد |
| chainId | true | int | معرف السلسلة |

**معلمات الاستجابة**

| **اسم الحقل** | **النوع** | **الوصف** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 يشير إلى أن نتيجة الإرجاع طبيعية |
| message | string | رسالة الخطأ المُرجعة في حالة حدوث استثناء |
| value | list[object] | كما هو موضح أدناه |

Object

| **اسم الحقل** | **النوع** | **الوصف** |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId | number | معرف RFQ |
| chainId | int | معرف السلسلة |
| vault | string | عنوان العقد |
| riskType | string | نوع المخاطرة: PROTECTED, RISKY |
| direction | string | BULLISH,BEARISH |
| forCcy | string | العملة الأساسية |
| domCcy | string | زوج العملات |
| depositCcy | string | عملة الاشتراك |
| lowerBarrier | number | السعر الأدنى |
| upperBarrier | number | السعر الأعلى |
| depositAmount | number | مبلغ شراء RFQ |
| expiry | number | الطابع الزمني لانتهاء الصلاحية (مثلاً 1672387200) |
| timestamp | number | وقت تشغيل التسعير الحالي؛ يُحسب وقت بدء المراقبة التالي بناءً على هذا المنطق |
| feeRate | object | معدل رسوم التداول والتسوية (اختياري) |
| leverageInfo | object | معلومات القرض (اختياري) |
| relevantDollarPrices | list[object] | سعر الرمز المطلوب لتحويل سعر RCH وحساب الإسقاط الجوي (اختياري) |
| amounts | object | المبالغ المحسوبة (اختياري) |
| apyInfo | object | المعلومات السنوية، متاحة للمنتجات غير Surge (اختياري) |
| oddsInfo | object | معلومات الاحتمالات، متاحة لمنتجات Surge (اختياري) |
| quote | object |                                                                                                   |
| \> anchorPrices | list[string] | 20000000000, 30000000000 |
| \> makerCollateral | string | مبلغ ضمان الصانع |
| \> totalCollateral | string | إجمالي مبلغ الضمان (Taker+Maker) |
| \> collateralAtRisk | string | مطلوب عند الضمان (اختياري) |
| \> makerBalanceThreshold | string | حد رصيد الصانع |
| \> deadline | number | الطابع الزمني لانتهاء الصلاحية (مثلاً 1672387200) |
| \> makerWallet | string | محفظة الصانع (اختياري) |
| \> signature | string | التوقيع (اختياري) |

**مثال على الطلب**

```http
GET rfq/smart-trend/recommended-list?vault=xxxxxx
```

## الاستعلام عن Smart Trend

- ملاحظات:
  - يرجى عدم تمرير عنوان محفظة المستخدم في طلب استعلام بحت.
  - يجب تمرير عنوان محفظة المستخدم عند الاشتراك فقط.

```http
GET /rfq/smart-trend/quote
```

**معلمات الإدخال**

| **اسم الحقل** | **مطلوب** | **النوع** | **الوصف** |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault | true | string | معلومات العقد |
| chainId | true | int | معرف السلسلة |
| expiry | true | number | طابع زمني بالثواني لتاريخ انتهاء الصلاحية، مثلاً 1672387200 |
| lowerBarrier | true | number | السعر الأدنى |
| upperBarrier | true | number | السعر الأعلى |
| depositAmount | true | number | مبلغ شراء RFQ |
| inputApyDefinition | true | string | الكود الأساسي هو Enum يشير إلى كيفية حساب APY المُدخل: OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy | false | number | العائد السنوي المضمون (فارغ لـ RISKY، مطلوب لـ protected) |
| fundingApy | false | number | العائد السنوي لـ AAVE (فارغ لـ RISKY، مطلوب لـ protected) |
| takerWallet | false | string | معلومات العنوان العام لمحفظة المستعلم |

**معلمات الاستجابة**

| **اسم الحقل** | **النوع** | **الوصف** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 يشير إلى أن نتيجة الإرجاع طبيعية |
| message | string | رسالة الخطأ المُرجعة في حالة حدوث استثناء |
| value | object | كما هو موضح أدناه |

Object

| **اسم الحقل** | **النوع** | **الوصف** |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId | number | معرف RFQ |
| vault | string | عنوان العقد |
| chainId | int | معرف السلسلة |
| riskType | string | نوع المخاطرة: PROTECTED, RISKY |
| direction | string | BULLISH,BEARISH |
| forCcy | string | العملة الأساسية |
| domCcy | string | زوج العملات |
| depositCcy | string | عملة الاشتراك |
| lowerBarrier | number | السعر الأدنى |
| upperBarrier | number | السعر الأعلى |
| depositAmount | number | مبلغ شراء RFQ |
| expiry | number | الطابع الزمني لانتهاء الصلاحية (مثلاً 1672387200) |
| timestamp | number | وقت تشغيل التسعير الحالي؛ يُحسب وقت بدء المراقبة التالي بناءً على هذا المنطق |
| feeRate | object | معدل رسوم التداول والتسوية (اختياري) |
| leverageInfo | object | معلومات القرض (اختياري) |
| relevantDollarPrices | list[object] | سعر الرمز المطلوب لتحويل سعر RCH وحساب الإسقاط الجوي (اختياري) |
| amounts | object | المبالغ المحسوبة (اختياري) |
| apyInfo | object | المعلومات السنوية، متاحة للمنتجات غير Surge (اختياري) |
| oddsInfo | object | معلومات الاحتمالات، متاحة لمنتجات Surge (اختياري) |
| quote | object |                                                                                                   |
| \> quoteId | number |                                                                           |
| \> anchorPrices | list[string] | 20000000000, 30000000000 |
| \> makerCollateral | string | مبلغ ضمان الصانع |
| \> totalCollateral | string | إجمالي مبلغ الضمان (Taker+Maker) |
| \> collateralAtRisk | string | مطلوب عند الضمان (اختياري) |
| \> makerBalanceThreshold | string | حد رصيد الصانع |
| \> deadline | number | الطابع الزمني لانتهاء الصلاحية (مثلاً 1672387200) |
| \> makerWallet | string | محفظة الصانع (اختياري) |
| \> signature | string | التوقيع (اختياري) |

## احتمالية الربح لـ Smart Trend

احتمالية البقاء ضمن الحدود حتى انتهاء الصلاحية

```http
GET rfq/smart-trend/winning-probabilities
```

**معلمات الإدخال**

| **اسم الحقل** | **مطلوب** | **النوع** | **الوصف** |
| --- | --- | --- | --- |
| forCcy | true | string | العملة الأساسية |
| expiry | true | number | طابع زمني بالثواني لتاريخ انتهاء الصلاحية، مثلاً 1672387200 |
| lowerBarrier | true | number | السعر الأدنى |
| upperBarrier | true | number | السعر الأعلى |

**معلمات الاستجابة**

| **اسم الحقل** | **النوع** | **الوصف** |
| -------------- | ------------ | ---------------------------------------------- |
| code | int | 0 يشير إلى أن نتيجة الإرجاع طبيعية |
| message | string | رسالة الخطأ المُرجعة في حالة حدوث استثناء |
| value | list[object] | كما هو موضح أدناه |

Object

| **اسم الحقل** | **النوع** | **الوصف** |
| -------------- | ------------ | ---------------------------------------------- |
| spotPrice | number | السعر الفوري |
| timestamp | number |  |
| probabilities | object | احتمالية الربح |


**مثال على الطلب**

```http
GET rfq/smart-trend/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerStrike=xxx&upperStrike=xxx
```

**الاستجابة**

```json
{
    "code":0,
    "message":"",
    "value": {
        "spotPrice": 62121,
        "timestamp": 1727080594,
        "probabilities": {
            "probDntStayInRange": null,
            "probBullTrendItmLowerStrike": 0.4,
            "probBullTrendItmUpperStrike": 0.4,
            "probBearTrendItmLowerStrike": 0.6,
            "probBearTrendItmUpperStrike": 0.6
        }
    }
}
```
