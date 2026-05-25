# Developer Feedback to Design Department (v2.0)

*   **不確定處**：`resources` 答案需同時填充「預算」與「資源整合」兩處 Placeholder，資訊切割權重不明。
*   **早知道省 30%**：若 W10 先定案 Markdown Schema 與數據庫欄位，可避免前端字串替換邏輯的二次重構。
*   **Edge Cases**：頁面重整導致填寫進度全失（目前未實作 LocalStorage 恢復）；超長文本輸入可能導致規格書預覽溢出。
*   **對應問題**：`SLA建議` 缺少對應提問（目前強制寫死）；`resources` 一題多投，導致輸出內容重複。
*   **W12 建議**：設計「進度斷點恢復」機制，並定義訪客送出後「關鍵等待」的狀態引導頁面。
