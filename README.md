# 多段影片剪輯

在瀏覽器裡剪影片、加中英字幕的小工具。影片**不會上傳**到任何地方，所有處理都在你自己的電腦上完成。

**網址：https://biancaliu.github.io/video-cutter/**

## 功能

### 剪輯片段
- 開啟或拖入影片（MP4、MOV、WebM、MKV）
- 邊播放邊標記起點、終點，一次加入多個片段
- 時間可以直接輸入（例如 `1:23.5`），也能一格一格微調
- 每個片段可自訂輸出檔名，各自輸出成一個 MP4
- 兩種剪法：
  - **精準剪輯**：起點、終點對準到每一格（開頭部分重新編碼）
  - **快速剪輯**：完全不重新編碼、畫質不變，起點會提早到最近的關鍵影格

### 字幕
- **自動產生字幕**：在瀏覽器裡用 Whisper 語音辨識，中文影片可同時產生英文翻譯（第一次會下載模型，之後免下載；聲音不會上傳）
- 載入 `.srt` 字幕檔（中文、英文、中英雙語都可以，可一次載入多個）
- 逐句修改文字與時間、在目前時間新增字幕
- 畫面上即時預覽，可選中文／英文／中英、字的大小、位置、外觀
- 匯出中文、英文、中英 SRT
- 把字幕燒進影片，輸出 MP4

也可以搭配 [影片轉字幕工具](https://github.com/BiancaLiu/video-study-notes)（Windows、離線 Whisper 語音辨識）產生。

## 快速鍵（剪輯片段分頁）

| 按鍵 | 功能 |
| --- | --- |
| 空白鍵 | 播放／暫停 |
| I／O | 設為起點／終點 |
| Enter | 加入片段 |
| ← → | 倒退／前進 1 秒 |
| , . | 上一格／下一格 |

## 瀏覽器需求

建議使用最新版 Chrome 或 Edge（需要 WebCodecs）。大型影片會用到較多記憶體。

## 授權

- 本專案：MIT License
- 語音辨識使用 [Transformers.js](https://github.com/huggingface/transformers.js)（Apache-2.0）與 OpenAI Whisper 模型（MIT）；簡轉繁使用 [opencc-js](https://github.com/nk2028/opencc-js)（MIT）
- 影音處理使用 [Mediabunny](https://github.com/Vanilagy/mediabunny)（MPL-2.0，授權見 `vendor/mediabunny-LICENSE.txt`）
