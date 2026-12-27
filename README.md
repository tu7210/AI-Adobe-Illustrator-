# 原來你說的 AI 不是指 Adobe Illustrator 嗎？

此資料夾為完整的 GitHub Pages 靜態形象網站。包含形象首頁、場景圖片、45 秒行銷預告，以及配合瀏覽器載入的遊戲版本。

## 部署到 GitHub Pages

1. 將本 ZIP 解壓縮，將解壓後的**全部檔案與資料夾**放到 GitHub 儲存庫的 main 分支根目錄（保留 game-assets/、assets/ 及其他路徑）。
2. 進入儲存庫 Settings → Pages。
3. Build and deployment 的 Source 選擇 Deploy from a branch，Branch 選 main、目錄選 /(root)，按 Save。
4. 等待 Pages 部署完成，使用設定頁顯示的網站網址。開啟首頁，確認「開始遊戲」及「觀看預告」正常。
5. 提交 Pages 的實際網址，不是 GitHub repository 網址或 ZIP 檔案網址。

官方文件：https://docs.github.com/en/pages/quickstart

## 開發與驗收

- 本網站不需後端伺服器。保留相對路徑，可部署至任意 GitHub Pages 專案路徑；可用有 Python 的電腦執行 python -m http.server 8000，並在瀏覽器開啟 http://localhost:8000。
- game.html 為企劃書引用之固定 2D 版本，只有內嵌影像資源抽出為相對路徑，讓網站檔案能分批上傳；遊戲規則與劇情未另行修改。
- 已檢查所有靜態影像路徑和 JavaScript 語法；仍需在部署後做實機瀏覽器、鍵盤、手機操作及結局驗收。
- 預告是原遊戲美術素材剪輯與玩法概念展示，非實機錄影。
- 公開形象網站不含學號、校務文件或結局攻略。
