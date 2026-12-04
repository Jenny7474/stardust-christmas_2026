# 星塵回憶聖誕樹
預設 CINEMATIC_FANTASY，五種風格共用一個引擎。

## 啟動
PHP 8.x：在本資料夾執行 `php -S 127.0.0.1:8080`，瀏覽 http://127.0.0.1:8080 。將 JPEG、PNG、WebP、GIF、AVIF 放入 photos/，重新整理即可掃描。瀏覽器須支援對應圖片格式。
純靜態部署：在 photos/manifest.json 填入檔名陣列，例如 ["a.jpg","b.png"]，使用 HTTP server，不要直接 file:// 開啟。
Three.js 及字體使用外部 CDN，須可連網；正式部署建議自託管並鎖版。正式發布可在 styles.js 設定 SHOW_STYLE_SELECTOR=false。照片資料夾由網站公開提供，請勿放入未授權或私密照片。

## 檔案
index.html：介面及 import map；app.js：場景、動畫與操作；styles.js：五種風格；photos.php：圖片列舉。

## 驗收注意事項
初版未經真實瀏覽器 GPU 或實際照片測試。照片使用獨立 scene、MeshBasicMaterial、toneMapped:false，且在 composer 之後繪製；重疊防護為 3D 距離近似，非所有視角的投影碰撞。大量照片可能超出樹的容量而散落外側。字體是逐字顯現而非筆畫描繪。愛心是近似晶體材質，非實際折射。風格數值需在目標設備實測校正。
