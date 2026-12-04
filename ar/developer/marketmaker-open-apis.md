---
description: "تتطلب منصة RFQ لدينا توقيعات الشركاء للموافقة على الطلبات، يليها إجراء تحقق."
---

# واجهات برمجة التطبيقات المفتوحة لصانع السوق

## المواصفات

### تمهيد

1. لضمان أمان المعاملات، استخدم HTTPS للإرسال.
2. JSON هو تنسيق تبادل البيانات.
3. يتم تطبيق ترميز الأحرف UTF-8 في كل مكان.
4. تستخدم خوارزمية توقيع الواجهة HMAC-SHA256.
5. يتم استخدام طابع زمني UNIX بالميلي ثانية، يمثل عدد الميلي ثانية منذ 1 يناير 1970، 0:00:00.

### المعلمات

#### الطلب

| الاسم | النوع | ملاحظة |
| ------------- | ------ | ------------------------------------------------------- |
| H-Request-Id | string | [Header] معرف الطلب، فريد |
| H-Api-Key | string | [Header] مفتاح API |
| H-Timestamp | long | [Header] طابع زمني صالح، مثلاً 1672387200000 |
| H-Nonce | string | [Header] سلسلة عشوائية |
| Authorization | string | [Header] التوقيع، مثلاً: [mm_id]-hmac-sha256 signature |

#### الاستجابة

| الاسم | النوع | ملاحظة |
| ------- | ------- | ------------------ |
| code | integer | [Body] رمز الخطأ |
| message | string | [Body] سبب الخطأ |
| value | T | [Body] النتيجة |

### توليد التوقيع

تتطلب منصة RFQ لدينا توقيعات الشركاء للموافقة على الطلبات، يليها إجراء تحقق. سيؤدي فشل التحقق إلى رفض المنصة مع استجابة `401` Unauthorized.

#### بناء سلسلة التوقيع:

تتكون سلسلة التوقيع من خمسة أسطر، يمثل كل سطر معلمة. ينتهي كل سطر بفاصلة منقوطة، بما في ذلك السطر الأخير. يتم أخذ الطابع الزمني الصالح و nonce الطلب من معلمتي `H-Timestamp` و `H-Nonce` في الرأس، على التوالي.

```text
Timestamp;NonceStr;HTTP_METHOD();URI();RequestBody;
```

#### ملء التوقيع

استخدم `SecretKey` لتشفير `StringToSign` باستخدام `HMAC-SHA256`.

```text
StringToSign = Timestamp + ";" + NonceStr + ";" + UPPERCASE(HTTP_METHOD()) + ";" + URI() + ";" + RequestBody + ";";
Signature = BASE64_STRING( HMAC-SHA256( BASE64_DECODE(SecretKey), StringToSign ) );
```

#### إعداد رؤوس HTTP

يرسل الطلب التوقيع من خلال رأس `HTTP Authorization`. يتكون `Authorization header` من جزأين: **نوع المصادقة** و **معلومات التوقيع**.

```http
Authorization: AuthenticationType SignatureInformation
```

1. نوع المصادقة: `[mm_id]-hmac-sha256`
2. معلومات التوقيع: `Signature`

```http
Authorization: [mm_id]-hmac-sha256 Signature
```

_ملاحظة:_

- يجب أن تكون طريقة الطلب بأحرف كبيرة.
- يجب أن يتطابق `RequestBody` المستخدم للتوقيع مع محتوى جسم الطلب.
- بالنسبة لطلبات GET و DELETE، يجب أن يتضمن `URI` معلمات الطلب (على سبيل المثال، /api/v1/result?orderId=123).
  - إذا لم يكن هناك جسم طلب (شائع لطلبات GET)، يجب أن يكون جسم الطلب سلسلة فارغة ("").
- يتم تحديد الطابع الزمني الصالح (H-Timestamp) من قبل مُرسل الطلب؛ الطلبات التي تتجاوز الطابع الزمني الصالح سيتم رفضها من قبل خادم RFQ.

## RFQ

### تقديم عرض سعر RFQ لـ DNT

```http
GET rfq/dnt/quote
```

**المعلمات**

| الاسم | مطلوب | النوع | الوصف |
| ----------------------- | -------- | ------ | ----------------------------------------------------------------- |
| vault | true | string | عنوان الخزنة |
| chainId | true | int | معرف السلسلة |
| expiry | true | long | وقت انتهاء الصلاحية كطابع زمني بالثواني، مثلاً 1672387200 |
| lowerBarrier | true | number | الحاجز السفلي |
| upperBarrier | true | number | الحاجز العلوي |
| depositAmount | true | number | الإيداع |
| premiumAmount | true | number | العلاوة |
| protectedFundingAmount | false | number | الفائدة المحمية (null عند RISKY) |
| deadline | true | long | الموعد النهائي لعرض السعر، مثلاً 1672387200 |
| takerWallet | false | string | عنوان محفظة الآخذ |
| anchorPricesDecimal | true | long | |
| makerCollateralDecimal | true | long | |
| collateralAtRiskDecimal | true | long | |
| totalCollateralDecimal | true | long | |
| underlyingPair | true | string | الزوج الأساسي، مثلاً BTC-USDT |
| trackingSource | true | string | مصادر البيانات المستخدمة لتتبع القيمة الأساسية، مثلاً DERIBIT |
| depositCoin | true | string | عملة / رمز العلاوة المدفوعة للاشتراك في DNT |
| tradingFeeRate | true | number | |
| settlementFeeRate | true | number | |
| riskType | true | string | النوع: PROTECTED, RISKY |

**الاستجابة**

| الاسم | النوع | الوصف |
| -------------------------- | ------------ | ---------------------------------- |
| timestamp | long | الطابع الزمني لعرض السعر |
| vault | string | |
| chainId | int | |
| expiry | long | الطابع الزمني لانتهاء الصلاحية، مثلاً 1672387200 |
| anchorPrices | list[string] | 20000000000,30000000000 |
| makerCollateral | string | |
| totalCollateral | string | |
| collateralAtRisk | string | E18 |
| makerBalanceThreshold | string | |
| deadline | long | الطابع الزمني للموعد النهائي لعرض السعر |
| makerWallet | string | |
| signature | string | . |

ملاحظة:

1. $$collateralAtRisk - makerCollateral ==  premiumAmount$$
2. $$totalCollateral - makerCollateral == depositAmount$$

**أمثلة**

رابط الطلب

```http
rfq/dnt/quote
```

المعلمات

```json
{
    "rfqId":1233992,
    "apy":0.25,
    "tenor":7.9,
    "fundingAmount":0.01,
    "depositAmount":1,
    "premiumCoin":"BTC",
    "premiumAmount":0.05,
    "bookingQuantity":1,
    "totalAmount":0.05,
    "payoff":1,
    "deadline":1672279892000,
    "signature":"dsdkksdsksdk"
}
```
### تقديم عرض سعر RFQ لـ Bull/Bear Trend

```http
GET rfq/smart-trend/quote
```

**المعلمات**

| الاسم | مطلوب | النوع | الوصف |
| ----------------------- | -------- | ------ | ----------------------------------------------------------------- |
| vault | true | string | عنوان الخزنة |
| chainId | true | int | معرف السلسلة |
| expiry | true | long | وقت انتهاء الصلاحية كطابع زمني بالثواني، مثلاً 1672387200 |
| direction | true | string | BULLISH / BEARISH |
| lowerStrike | true | number | الحاجز السفلي |
| upperStrike | true | number | الحاجز العلوي |
| depositAmount | true | number | الإيداع |
| premiumAmount | true | number | العلاوة |
| protectedFundingAmount | false | number | الفائدة المحمية (null عند RISKY) |
| deadline | true | long | الموعد النهائي لعرض السعر، مثلاً 1672387200 |
| takerWallet | false | string | عنوان محفظة الآخذ |
| anchorPricesDecimal | true | long | |
| makerCollateralDecimal | true | long | |
| collateralAtRiskDecimal | true | long | |
| totalCollateralDecimal | true | long | |
| underlyingPair | true | string | الزوج الأساسي، مثلاً BTC-USDT |
| trackingSource | true | string | مصادر البيانات المستخدمة لتتبع القيمة الأساسية، مثلاً DERIBIT |
| tradingFeeRate | true | number | |
| settlementFeeRate | true | number | |
| depositCoin | true | string | عملة / رمز العلاوة المدفوعة للاشتراك في Smart Trend |
| riskType | true | string | النوع: PROTECTED, RISKY |

**الاستجابة**

| الاسم | النوع | الوصف |
| ---------------- | ------------ | ---------------------------------- |
| timestamp | long | الطابع الزمني لعرض السعر |
| vault | string | |
| chainId | int | |
| expiry | long | الطابع الزمني لانتهاء الصلاحية، مثلاً 1672387200 |
| anchorPrices | list[string] | 20000000000,30000000000 |
| makerCollateral | string | |
| totalCollateral | string | |
| collateralAtRisk | string | E18 |
| deadline | long | الطابع الزمني للموعد النهائي لعرض السعر |
| makerWallet | string | |
| signature | string | . |

ملاحظة:

- $$PremiumAmount = BookingQuantity * UnitQuotePrice$$
- $$MaxPayoutAmount = BookingQuantity * (upperStrike - lowerStrike)$$
- $$MinAPYAmount == projectedFundingAmount - premiumAmount$$
- $$MaxAPYAmount == MinAPYAmount + MaxPayoutAmount$$
- $$makerCollateral = MaxPayoutAmount - premiumAmount$$
- $$collateralAtRisk = MaxPayoutAmount$$
- $$totalCollateral = depositAmount + makerCollateral$$
- $$anchorPrices = [lowerStrike, upperStrike]$$

### تقديم عرض سعر RFQ لـ Dual

```http
GET rfq/dual/quote
```

**المعلمات**

| الاسم | مطلوب | النوع | الوصف |
| ----------------------- | -------- | ------ | ----------------------------------------------------------------- |
| vault | true | string | عنوان الخزنة |
| chainId | true | int | معرف السلسلة |
| expiry | true | long | وقت انتهاء الصلاحية كطابع زمني بالثواني، مثلاً 1672387200 |
| strike | true | number | سعر التنفيذ |
| type | true | string | CALL أو PUT |
| depositAmount | true | number | الإيداع |
| deadline | true | long | الموعد النهائي لعرض السعر، مثلاً 1672387200 |
| refDateTime | true | long | وقت الطلب الحالي |
| takerWallet | false | string | عنوان محفظة الآخذ |
| anchorPriceDecimal | true | long | |
| makerCollateralDecimal | true | long | |
| totalCollateralDecimal | true | long | |
| underlyingPair | true | string | الزوج الأساسي، مثلاً BTC-USDT |
| trackingSource | true | string | مصادر البيانات المستخدمة لتتبع القيمة الأساسية، مثلاً DERIBIT |
| depositCoin | true | string | عملة / رمز العلاوة المدفوعة للاشتراك في Dual |
| depositCoinTokenAddress | true | string | |
| depositCoinTokenDecimal | true | long | |
| tradingFeeRate | true | number | . |

**الاستجابة**

| الاسم | النوع | الوصف |
| ---------------- | ------------ | ---------------------------------- |
| timestamp | long | الطابع الزمني لعرض السعر |
| vault | string | |
| chainId | int | |
| expiry | long | الطابع الزمني لانتهاء الصلاحية، مثلاً 1672387200 |
| anchorPrice | string | 20000000000 |
| makerCollateral | string | |
| totalCollateral | string | |
| deadline | long | الطابع الزمني للموعد النهائي لعرض السعر |
| makerWallet | string | |
| signature | string | . |

## الملحق

| الرمز | الرسالة |
| ---- | ---------------------------------------------------------------- |
| 1000 | خطأ في النظام. |
| 2001 | خطأ في التوقيع. |
| 2002 | خطأ في المعلمات. |
| 3001 | المعلومات المطلوبة غير موجودة. |
| 3002 | مبلغ الإيداع خارج _depositRange_. |
| 3003 | تم الوصول إلى الحد الأقصى للاشتراكات. |
| 3004 | فشل الاشتراك بسبب فرق كبير جدًا في premiumAmount. |
| 3005 | فشل عرض السعر. |
| 3006 | الخدمة غير متاحة مؤقتًا. |
| 3007 | تم تجاوز حد معدل API. حاول الإبطاء. |
| 3100 | فشل إنشاء الطلب. |

**الدوال المطلوبة**：

- $$premiumAmount = collateralAtRisk - makerCollateral$$
- $$depositAmount = totalCollateral - makerCollateral$$
- $$bookingQuantity = collateralAtRisk$$
- $$projectedFundingAmount = projectedFundingAPY * (expDateTime - refDateTime) / 365$$
- $$Tenor = (expDateTime - refDateTime) / 365$$
- $$APYInRange = (projectedFundingAmount - premiumAmount + bookingQuantity) / tenor = makerCollateral / tenor$$
- $$APY-Protected = (projectedFundingAmount - premiumAmount) / tenor$$
