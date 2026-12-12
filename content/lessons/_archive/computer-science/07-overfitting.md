---json
{
  "status": "draft",
  "id": "overfitting-underfitting",
  "module": "ml-training",
  "title": "Training, validation va test: overfitting va underfitting",
  "summary": "Imtihon savollarini yodlab olgan o'quvchi yangi savolga javob bera olmaydi. Mashinali o'qitish modellari ham shunday — o'qitish ma'lumotini \"yodlab\" olishi mumkin. Bu darsda ma'lumotni train/validation/test qismlarga bo'lishni, overfitting va underfittingni aniqlash va oldini olishni o'rganasiz.",
  "objectives": [
    "Dataset, features va labels tushunchalarini bilish",
    "Ma'lumotni training, validation va test qismlarga ajratish sababini tushuntirish",
    "Overfitting va underfittingni xatolar orqali aniqlash",
    "Ularning oldini olish usullarini bilish"
  ],
  "tags": ["machine learning", "overfitting", "underfitting", "validation", "train test split", "python"],
  "difficulty": "intermediate",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Google ML Crash Course — Overfitting", "url": "https://developers.google.com/machine-learning/crash-course" },
    { "title": "scikit-learn — Cross-validation", "url": "https://scikit-learn.org/stable/modules/cross_validation.html" }
  ],
  "references": [
    { "title": "scikit-learn — Cross-validation: evaluating estimator performance", "url": "https://scikit-learn.org/stable/modules/cross_validation.html" },
    { "title": "scikit-learn — Underfitting vs. Overfitting (rasmiy misol)", "url": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Training xatosi juda past, validation xatosi esa ancha yuqori. Bu nimani bildiradi?", "options": ["Underfitting", "Overfitting", "Ideal model", "Ma'lumot yo'q"], "correctIndex": 1, "explanation": "Model o'qitish ma'lumotini yodlab olgan, lekin yangi ma'lumotga umumlashtira olmayapti — overfitting." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Test to'plamidan qachon foydalanish kerak?", "options": ["Har bir sozlashdan keyin", "Faqat oxirida, yakuniy baholash uchun", "O'qitish uchun", "Hech qachon"], "correctIndex": 1, "explanation": "Test to'plami model sozlash jarayonida ishlatilmaydi, aks holda baho haddan tashqari optimistik bo'ladi." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Training va validation xatolari ikkalasi ham yuqori. Eng ehtimolli sabab?", "options": ["Overfitting", "Underfitting — model juda sodda", "Test to'plami kichik", "Hammasi joyida"], "correctIndex": 1, "explanation": "Model hatto o'qitish ma'lumotidagi qonuniyatni ham ushlay olmayapti — underfitting." },
      { "id": "q4", "type": "true_false", "prompt": "Ko'proq va xilma-xil o'qitish ma'lumoti odatda overfittingni kamaytirishga yordam beradi.", "correctIndex": 0, "explanation": "Ko'proq misollar modelga tasodifiy shovqinni emas, umumiy qonuniyatni o'rganishga yordam beradi." }
    ]
  }
}
---
## Ta'rif

- **Dataset** — misollar to'plami. Masalan, uylar haqidagi jadval.
- **Features (belgilar)** — har bir misolning kirish xususiyatlari: maydon, xonalar soni, joylashuv.
- **Label (yorliq)** — bashorat qilinadigan javob: uy narxi.
- **Model** — belgilardan yorliqni bashorat qiluvchi funksiya.
- **Overfitting (haddan tashqari moslashish)** — model o'qitish ma'lumotini, hatto undagi tasodifiy shovqinni ham "yodlab" oladi va yangi ma'lumotda yomon ishlaydi.
- **Underfitting (yetarli moslashmaslik)** — model juda sodda va hatto o'qitish ma'lumotidagi asosiy qonuniyatni ham ushlay olmaydi.

## Ma'lumotni uch qismga bo'lish

| Qism | Taxminiy ulush | Vazifasi |
| --- | --- | --- |
| **Training** | ~60–80% | Modelni o'qitish |
| **Validation** | ~10–20% | Model va sozlamalarni tanlash |
| **Test** | ~10–20% | Faqat oxirida — yakuniy, xolis baho |

Imtihon misolida: training — darslik mashqlari, validation — sinov imtihoni, test — haqiqiy imtihon. Agar haqiqiy imtihon savollarini oldindan ko'rsangiz, natijangiz haqiqiy bilimingizni ko'rsatmaydi. Test to'plami ham shunday — u **faqat bir marta, oxirida** ishlatiladi.

## Overfitting va underfittingni aniqlash

| Holat | Training xatosi | Validation xatosi | Ma'nosi |
| --- | --- | --- | --- |
| **Underfitting** | Yuqori | Yuqori | Model juda sodda |
| **Yaxshi model** | Past | Past (trainingga yaqin) | Umumlashtiradi ✅ |
| **Overfitting** | Juda past | Yuqori | Yodlab olgan |

```text
xato
 │\                       ╱ validation
 │ \                    ╱
 │  \______        ___╱
 │         \______/      ← eng yaxshi murakkablik
 │                 \____
 │                      \____ training
 └──────────────────────────────► model murakkabligi
   underfitting   ✓   overfitting
```

## Kod misoli (scikit-learn)

Bir xil ma'lumotda turli darajali polinom modellarni solishtiramiz:

```python
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.metrics import mean_squared_error

rng = np.random.default_rng(0)
X = np.sort(rng.uniform(0, 1, 40)).reshape(-1, 1)
y = np.cos(1.5 * np.pi * X).ravel() + rng.normal(0, 0.1, 40)   # haqiqiy qonuniyat + shovqin

X_tr, X_val, y_tr, y_val = train_test_split(X, y, test_size=0.3, random_state=0)

for daraja in [1, 4, 15]:
    model = make_pipeline(PolynomialFeatures(daraja), LinearRegression())
    model.fit(X_tr, y_tr)
    tr = mean_squared_error(y_tr, model.predict(X_tr))
    val = mean_squared_error(y_val, model.predict(X_val))
    print(f"daraja={daraja:2d}  train={tr:.3f}  validation={val:.3f}")
```

Odatda kutiladigan manzara: **1-daraja** — ikkala xato ham yuqori (underfitting); **4-daraja** — ikkalasi ham past; **15-daraja** — training xatosi juda past, validation xatosi esa ancha yuqori (overfitting). Aniq sonlar tasodifiy ma'lumotga bog'liq.

## Oldini olish usullari

**Overfitting'ga qarshi:**
1. Ko'proq va xilma-xil ma'lumot to'plash.
2. Soddaroq model tanlash yoki belgilar sonini kamaytirish.
3. **Regularizatsiya** — katta og'irliklarni jarimalash.
4. **Early stopping** — validation xatosi o'sishni boshlaganda o'qitishni to'xtatish.
5. **Cross-validation** — modelni turli bo'linmalarda tekshirish.

**Underfitting'ga qarshi:**
1. Murakkabroq model.
2. Foydaliroq belgilar qo'shish.
3. Uzoqroq o'qitish yoki regularizatsiyani kamaytirish.

## Keng tarqalgan xatolar

1. **Test to'plamida sozlash** — natija haqiqatdan yaxshiroq ko'rinadi.
2. **Data leakage** — test ma'lumoti o'qitishga "sizib" kirishi (masalan, normalizatsiyani butun ma'lumotda hisoblash).
3. **Faqat training aniqligiga qarash.**
4. **Vaqtga bog'liq ma'lumotni tasodifiy aralashtirish** — kelajak ma'lumoti bilan o'tmishni bashorat qilish.

## Xulosa

Model maqsadi — yangi ma'lumotda yaxshi ishlash. Shuning uchun ma'lumot training, validation va test qismlarga bo'linadi. Training va validation xatolarini solishtirib, underfitting (ikkalasi yuqori) va overfittingni (katta farq) aniqlaysiz va mos usul bilan tuzatasiz.

<!-- exercises -->
1. Darsdagi kodni ishga tushiring (`pip install scikit-learn numpy`) va 1–15 darajalar uchun train/validation xatolari grafigini chizing. Eng yaxshi daraja qaysi?
2. `random_state` ni o'zgartirib, natijalar qanday o'zgarishini kuzating. Nima uchun?
3. O'z so'zlaringiz bilan tushuntiring: nega test to'plamida modelni sozlash mumkin emas?
4. Quyidagi holatga tashxis qo'ying va yechim taklif qiling: training aniqligi 99%, validation aniqligi 62%.
