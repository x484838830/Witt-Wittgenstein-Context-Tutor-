# 🛡️ Witt 語境導師（Wittgenstein Context Tutor）

> 「詐騙不是說謊，是在設計一場語言遊戲。」  
> 以語境工程與可解釋分析，協助使用者在壓力情境中落實 **先停、再查、再求助**。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-61DAFB.svg?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-ready-3178C6.svg?logo=typescript)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-8E75B2.svg?logo=google)

---

## 📖 專案簡介（Introduction）

**Witt 語境導師**是一款為金融防詐教育設計的 Web 應用。不同於傳統的黑名單比對或關鍵字封鎖，本專案以 **語境（Context）** 為核心，從對話中拆解「角色、語勢、壓力與行動指令」等操控結構，將防詐從「知道」推進到「在慌張當下也做得到」。

概念基礎取徑自維根斯坦的「語言遊戲」：語言的意義來自使用方式。詐騙往往維持語詞形式（檢察官、監管、保密），卻偷換互動規則（不能查證、必須立刻、必須獨自）。Witt 的工作是把這個「規則偷換」即時標示出來。

本專案亦支援與外部沉浸式場景（如 Web 3D/元宇宙）以 **handoff 連結**方式整合，讓使用者可在沉浸式體驗中觸發演練、並回到本系統完成對話訓練與回饋。

---

## ✨ 核心功能（Key Features）

### 1) 🤖 AI 語境掃描（Context Analysis）
- 以 **Google GenAI SDK（`@google/genai`）** 進行語意分析（模型可透過設定切換）。
- 產出 **可解釋**結果：Risk Score、Top Signals、語言遊戲提示（Wittgenstein Hint）。
- 內建 **TRIPO** 結構化拆解：
  - **T（Task）**：對方要你做什麼？
  - **R（Role）**：對方扮演什麼角色？
  - **I（Input）**：對方引用哪些資訊/證據？
  - **P（Process）**：心理推進路徑（恐嚇→緊迫→隔離→順從）
  - **O（Output）**：最終目的（引導金流/資訊/操作）

### 2) 🎮 沉浸式演練關卡（Training Mode）
- 以「分歧選項」模擬真實詐騙情境（例如：假檢警／假客服）。
- **即時回饋機制**：使用者每次選擇後先顯示回饋（Risk 變化、Signals 更新、TRIPO 補齊、下一步建議），再進入下一輪。
- 自動標註高風險語境信號（chips）：
  - 權威壓力／緊迫時間／保密隔離／道德綁架／程序綁架等。

### 3) 🌌 外部場景整合（Metaverse / Web 3D Integration）
- **handoff 連結**：可由外部 3D 場景/APP 以 token 進入指定模式（例如 `#/training?level=fake-prosecutor-lv1`）。
- **In-App Browser / WebView 友善**：支援在內嵌瀏覽器中運作（可回跳來源頁）。
- 新聞/來源連結採設定注入（避免硬編碼，便於合規控管）。

---

## 🧩 模組概念（Modules & Flow）

1. 使用者貼上對話/描述情境 → **語境掃描**（TRIPO + signals + risk）  
2. 系統給出 **先停、再查、再求助** 行動建議  
3. 一鍵進入 **演練關卡**（用分歧選項練出「停損反射」）  
4. 產出摘要與下一步（續練/求助/查證）  

---

## 🛠 技術棧（Tech Stack）

- **Frontend**：React 18 + TypeScript + Vite
- **Styling**：Tailwind CSS（Neumorphism / Glassmorphism）
- **AI**：Google GenAI SDK（`@google/genai`）
- **Routing**：Hash Router（支援 `#/training` 直接進入演練模式）

---

## 🚀 快速開始（Quick Start）

### 1) 下載與安裝
```bash
git clone https://github.com/your-username/witt-context-tutor.git
cd witt-context-tutor
npm install
