<div align="center">

# 🫀 Cardiac Arrhythmia Platform

### پلتفرم پژوهشی و تعاملی تحلیل آریتمی قلبی

مدل واقعی **C5.0 Decision Tree** آموزش‌دیده در **IBM SPSS Modeler 18** با اجرای مستقیم در مرورگر

[![Live Dashboard](https://img.shields.io/badge/OPEN_LIVE_DASHBOARD-BE2346?style=for-the-badge&logo=githubpages&logoColor=white)](https://sepehrhf.github.io/Cardiac-Arrhythmia-Platform/)
[![Source](https://img.shields.io/badge/VIEW_SOURCE-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sepehrhf/Cardiac-Arrhythmia-Platform)

![SPSS](https://img.shields.io/badge/IBM_SPSS_Modeler-18-2970AD?style=flat-square)
![C5.0](https://img.shields.io/badge/Algorithm-C5.0-BE2346?style=flat-square)
![Accuracy](https://img.shields.io/badge/Test_Accuracy-78.08%25-208B6E?style=flat-square)
![AUC](https://img.shields.io/badge/ROC_AUC-0.8278-208B6E?style=flat-square)
![JS](https://img.shields.io/badge/Frontend-Vanilla_JavaScript-F7DF1E?style=flat-square)
![RTL](https://img.shields.io/badge/UI-Persian_RTL-BE2346?style=flat-square)
![Backend](https://img.shields.io/badge/Backend-Not_Required-555?style=flat-square)

</div>

---

## 🚀 Live Demo

<div dir="rtl" align="right">

[**ورود به داشبورد تعاملی پروژه**](https://sepehrhf.github.io/Cardiac-Arrhythmia-Platform/)

این پروژه یک محیط پژوهشی فارسی برای بررسی خروجی مدل Binary Classification آریتمی قلبی است. کاربر می‌تواند چهار Feature عددی را تغییر دهد، نتیجه مدل و Decision Path را مشاهده کند و فایل CSV را به‌صورت گروهی تحلیل کند. تمام Inference در مرورگر انجام می‌شود و به Backend یا Database نیاز ندارد.

> لینک Live Demo پس از فعال‌سازی GitHub Pages در دسترس خواهد بود. دستور فعال‌سازی در ادامه آمده است.

</div>

## ✨ قابلیت‌ها

| قابلیت | توضیحات |
|:--|--:|
| 🎚️ Live Prediction | تغییر Featureها با Slider یا ورود مقدار دقیق و مشاهده خروجی لحظه‌ای |
| 🧠 C5.0 Inference | اجرای قواعد مدل اصلی PMML با 101 Node و 51 Leaf |
| 🔍 Decision Path | مشاهده شرط‌ها و مسیر واقعی طی‌شده در Decision Tree |
| 📊 Model Evaluation | نمایش ROC Curve، Confusion Matrix و معیارهای عملکرد |
| 📂 Batch Prediction | تحلیل حداکثر 20,000 ردیف CSV و دریافت خروجی CSV |
| 📄 JSON Export | دریافت گزارش نمونه و معیارهای ارزیابی |
| 🫀 ECG Illustration | نمایش شماتیک آموزشی ECG، نه سیگنال واقعی بیمار |
| 🌐 Persian RTL | رابط فارسی با فونت Vazirmatn و طراحی Responsive |
| 🔒 Local Processing | پردازش داده‌های ورودی بدون ارسال به Backend |

## 🧩 معماری پروژه

```mermaid
flowchart TD
    A[Dataset] --> B[IBM SPSS Modeler 18]
    B --> C[C5.0 Decision Tree]
    C --> D[PMML 4.2]
    D --> E[Python Model Compiler]
    E --> F[JavaScript Inference Engine]
    F --> G[Interactive RTL Dashboard]
    G --> H[Live Prediction]
    G --> I[Batch CSV]
    G --> J[Decision Path]
    K[Evaluation Report] --> L[Evaluation Charts]
    L --> G
```

<div dir="rtl" align="right">

آموزش Model در IBM SPSS Modeler انجام شده است. فایل PMML با اسکریپت Python به ساختار JavaScript تبدیل می‌شود؛ سپس Inference Engine بدون آموزش مجدد مدل، قواعد Decision Tree را اجرا می‌کند.

</div>

## 🧬 Input Features

| Feature | توضیح | Feature Importance |
|:--|--:|--:|
| `qt_interval` | فاصله QT | 40.94% |
| `t_wave_inversion` | ویژگی T-wave Inversion | 39.56% |
| `p_wave_amplitude` | دامنه P-wave | 10.41% |
| `lf_hf_ratio` | نسبت LF/HF | 9.09% |

**Target:** `arrhythmia` (0 / 1)

## 📊 Model Evaluation

<div dir="rtl" align="right">

نتایج زیر از فایل واقعی [metrics.json](reports/metrics.json) استخراج شده‌اند. معیارهای اصلی مربوط به Test Set ثبت‌شده در SPSS هستند.

</div>

<div align="center">

| Metric | Held-out Test Set |
|:--|--:|
| **Accuracy** | **78.08%** |
| Precision | 71.93% |
| Recall / Sensitivity | 75.75% |
| Specificity | 79.68% |
| F1-Score | 73.79% |
| **ROC AUC** | **0.8278** |

| Dataset | Training Set | Test Set | Nodes | Leaves |
|:--:|:--:|:--:|:--:|:--:|
| 5,000 | 3,937 | 1,063 | 101 | 51 |

### Confusion Matrix

| Actual ↓ / Predicted → | Class 0 | Class 1 |
|:--|--:|--:|
| Class 0 | **502 (TN)** | 128 (FP) |
| Class 1 | 105 (FN) | **328 (TP)** |

</div>

<div dir="rtl" align="right">

نمودار تعاملی ROC Curve، Confusion Matrix و Data Split در بخش ارزیابی داشبورد قابل مشاهده‌اند. انجام Cross-Validation یا اعتبارسنجی بالینی مستقل تأیید نشده است.

</div>

## ✅ Model Verification

| Verification | Result |
|:--|--:|
| SPSS classification agreement | 5,000 / 5,000 |
| Test Set agreement | 1,063 / 1,063 |
| Maximum confidence difference | 4.94 × 10⁻⁷ |

<div dir="rtl" align="right">

مطابقت 100% خروجی Class با SPSS به معنی بازتولید صحیح رفتار مدل روی داده‌های بررسی‌شده است، نه Accuracy صددرصدی مدل روی داده‌های جدید. این نتایج از گزارش ذخیره‌شده پروژه نقل شده‌اند.

</div>

## 🖥️ اجرای محلی

<div dir="rtl" align="right">

Repository را Clone کنید یا [فایل ZIP پروژه](https://github.com/sepehrhf/Cardiac-Arrhythmia-Platform/archive/refs/heads/main.zip) را دریافت کنید. سپس فایل `index.html` را در مرورگر باز کنید. اجرای داشبورد نیاز به نصب Python یا Node.js ندارد.

</div>

```bash
git clone https://github.com/sepehrhf/Cardiac-Arrhythmia-Platform.git
cd Cardiac-Arrhythmia-Platform
```

### CSV Example

```csv
qt_interval,p_wave_amplitude,t_wave_inversion,lf_hf_ratio
415,0.15,0.60,2.25
441,0.20,0.80,1.00
```

[Download Example CSV](data/example.csv)

## 📁 Repository Structure

```text
Cardiac-Arrhythmia-Platform/
├── index.html
├── README.md
├── .nojekyll
├── assets/
│   ├── app.js          # UI and interactions
│   ├── engine.js       # Inference and CSV parser
│   ├── model.js        # Compiled decision tree
│   ├── evaluation.js   # Evaluation visualizations
│   └── style.css       # Responsive RTL design
├── data/
│   └── example.csv
├── model/
│   └── model.pmml.xml
├── reports/
│   └── metrics.json
├── tests/
│   └── verify.cjs
└── tools/
    ├── evaluate.cjs
    └── rebuild.py
```

## 🛠️ توسعه و بازتولید نتایج

<div dir="rtl" align="right">

برای اجرای Structural Test، بررسی Boundary Conditions و CSV Parser از Node.js استفاده کنید:

</div>

```bash
node tests/verify.cjs
```

<div dir="rtl" align="right">

برای بازسازی مدل JavaScript از PMML:

</div>

```bash
python tools/rebuild.py
```

<div dir="rtl" align="right">

برای محاسبه مجدد معیارها با فایل‌های اصلی محلی:

</div>

```bash
node tools/evaluate.cjs /path/to/arrhythmia.csv /path/to/predictions.csv
```

<div dir="rtl" align="right">

فایل‌های اصلی Dataset و پیش‌بینی‌های ردیف‌به‌ردیف به‌صورت عمومی منتشر نشده‌اند. هنگام جایگزینی PMML باید مدل JavaScript و گزارش ارزیابی نیز متناسب با آن بازسازی شوند.

</div>

## 🌍 انتشار با GitHub Pages

<div dir="rtl" align="right">

به [Settings → Pages](https://github.com/sepehrhf/Cardiac-Arrhythmia-Platform/settings/pages) بروید. در بخش Build and deployment، گزینه Deploy from a branch را انتخاب کنید. Branch را روی `main` و Folder را روی `/(root)` قرار دهید و Save را بزنید.

آدرس اختصاصی پس از موفقیت Deployment:

</div>

**https://sepehrhf.github.io/Cardiac-Arrhythmia-Platform/**

## ⚠️ محدودیت‌ها و استفاده مسئولانه

<div dir="rtl" align="right">

- این پروژه صرفاً برای آموزش و پژوهش است و Medical Device محسوب نمی‌شود.
- خروجی مدل برای تشخیص بیماری، رد بیماری یا تصمیم درمانی معتبر نیست.
- ECG نمایش داده‌شده شماتیک است و مدل ECG خام را تفسیر نمی‌کند.
- Leaf Confidence احتمال بالینی کالیبره‌شده نیست.
- ورودی ناقص یا غیرعددی پذیرفته نمی‌شود.
- بازه Sliderها و رنگ‌های رابط، آستانه بالینی نیستند.
- حق نشر درج‌شده در فایل PMML اصلی حفظ شده است.

</div>

---

<div align="center">

**Cardiac Arrhythmia Platform**

IBM SPSS Modeler 18 · C5.0 · PMML · HTML · CSS · JavaScript

[**Live Dashboard**](https://sepehrhf.github.io/Cardiac-Arrhythmia-Platform/) · [**Model Report**](reports/metrics.json) · [**Source Code**](https://github.com/sepehrhf/Cardiac-Arrhythmia-Platform)

Developed by [Sepehr Hashemi Farhoud](https://github.com/sepehrhf)

</div>
