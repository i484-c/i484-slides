/**
 * Comprehensive Japanese UI localization for Slidev client chrome.
 * Safely skips `.slidev-layout` (slide content), code editors, and `<script>/<style>`.
 */

export const UI_JA_ATTRS: Record<string, string> = {
  // NavControls
  'Enter fullscreen': '全画面表示',
  'Exit fullscreen': '全画面を終了',
  'Go to previous slide': '前のスライドへ',
  'Go to next slide': '次のスライドへ',
  'Show slide overview': 'スライド一覧 (O)',
  'Hide slide overview': 'スライド一覧を閉じる',
  'Toggle camera view': 'カメラ表示を切替',
  'Record video': '録画を開始',
  'Stop record video': '録画を停止',
  'Select recording device': '録画デバイスを選択',
  'Show drawing toolbar': '手書き描画ツールを表示',
  'Hide drawing toolbar': '手書き描画ツールを隠す',
  'Presenter Mode': '発表者モード',
  'Play Mode': 'スライド再生モード',
  'Show editor': 'エディタを表示',
  'Hide editor': 'エディタを隠す',
  'Browser Exporter': 'PDF / 画像エクスポート',
  'Download as PDF': 'PDF をダウンロード',
  'Show info': 'スライド情報',
  'Change sync settings': '同期設定',
  'More Options': 'その他の設定',
  'Toggle Presenter Layout': '発表者レイアウトを切替',
  'Switch to dark mode': 'ダークモードに切替',
  'Switch to light mode': 'ライトモードに切替',
  'Switch to dark mode theme': 'ダークモードに切替',
  'Switch to light mode theme': 'ライトモードに切替',

  // DrawingControls
  'Draw with stylus': 'ペンで描画',
  'Draw a line': '直線を描画',
  'Draw an arrow': '矢印を描画',
  'Draw an ellipse': '楕円を描画',
  'Draw a rectangle': '四角形を描画',
  'Erase': '消しゴム',
  'Adjust stroke width': '線の太さを調整',
  'Pin drawing': '描画をピン留め',
  'Unpin drawing': '描画のピン留めを解除',
  'Drawing pinned': '描画をピン留め中',
  'Drawing unpinned': '描画のピン留め解除',
  'Undo': '元に戻す',
  'Redo': 'やり直す',
  'Delete': '削除',
  'Clear': 'すべて消去',
  'Close': '閉じる',

  // SideEditor / Notes / Overview / Presenter
  'Dock to bottom': '下部にドック',
  'Dock to right': '右側にドック',
  'Switch to content tab': 'スライド本文タブへ切替',
  'Switch to notes tab': 'ノートタブへ切替',
  'Open in editor': 'エディタで開く',
  'Play in new tab': '新しいタブで再生',
  'Resize notes panel': 'ノート領域のサイズ変更',
  'Decrease font size': '文字を小さく',
  'Increase font size': '文字を大きく',
  'Edit notes': 'ノートを編集',
  'Help': 'ヘルプ',
  'Enter the title...': 'タイトルを入力...',
  'Goto...': 'スライド番号へ移動...',
}

export const UI_JA_TEXTS: Record<string, string> = {
  // Settings popup
  'Invert': '色反転',
  'Brightness': '明るさ',
  'Contrast': 'コントラスト',
  'Saturation': '彩度',
  'Sepia': 'セピア',
  'Hue Rotate': '色相回転',
  'Cursor Style': 'カーソル表示',
  'Cursor': '通常',
  'Laser': 'レーザー',
  'Slide Scale': '表示倍率',
  'Fit': '画面に合わせる',
  'Wake Lock': 'スリープ防止',
  'Hide Idle Cursor': '待機時カーソル非表示',

  // SyncControls popup
  'Sync Mode': '同期モード',
  'Bidirectional Sync': '双方向同期',
  'Receive Only': '受信のみ',
  'Send Only': '送信のみ',
  'Disable': '無効',
  'Slides navigation syncing for': 'スライド操作の同期対象：',
  'presenter': '発表者',
  'viewer': '閲覧者',

  // RecordingDialog / DevicesSelectors
  'Recording': '録画設定',
  'Recording Name': '録画名',
  'Resolution': '解像度',
  'Frame Rate': 'フレームレート',
  'Bitrate': 'ビットレート',
  'Record camera separately': 'カメラ映像を別ファイルで録画',
  'Enumerated filenames': '連番ファイル名を使用',
  'Camera': 'カメラ',
  'Microphone': 'マイク',
  'Video Format': '動画形式',
  'Start': '開始',
  'Cancel': 'キャンセル',
  'Close': '閉じる',
  'Help': 'ヘルプ',

  // SideEditor / Overview / Presenter / Entry / Notes / 404
  'Slide': 'スライド',
  'Slides': 'スライド',
  'Notes': 'ノート',
  'Overview': '一覧',
  'Presenter': '発表者',
  'Current': '現在のスライド',
  'Next': '次のスライド',
  'Screen Mirror': '画面ミラーリング',
  'Start Screen Mirroring': '画面ミラーリングを開始',
  'Dark mode': 'ダークモード',
  'Light mode': 'ライトモード',
  'Dark': 'ダーク',
  'Light': 'ライト',
  'Go Home': 'ホームへ戻る',
  'Loading slide...': 'スライドを読み込み中...',
  'Snapshot': 'スナップショット',
  'Caching for offline…': 'オフライン用にキャッシュ中…',
  'Ready offline': 'オフライン利用可能',

  // Browser Exporter (export.vue / ExportPdfTip.vue)
  'Browser Exporter': 'PDF / 画像エクスポート',
  'Options': 'オプション',
  'Title': 'タイトル',
  'Range': '出力範囲',
  'Color Mode': 'カラーモード',
  'Delay': '待機時間',
  'With clicks': 'クリック段階ごとに分割',
  'Experimental': '実験的機能',
  'Pre-capture slides as Images': '事前に画像としてキャプチャ',
  'Clear Captured Images': 'キャプチャ画像をクリア',
  'Captured Images': 'キャプチャ済み画像',
  'Export as Vector File': 'ベクター形式で出力',
  'Export as Images': '画像として出力',
  'Tips': 'ヒント',
  'Increase this value if slides are captured incompletely.': 'スライドの描画が途切れる場合はこの値を増やしてください。',
  "Slidev will open your browser's built-in print dialog to export the slides as PDF.": 'ブラウザの印刷ダイアログを開いて PDF を書き出します。',
  'In the print dialog, please:': '印刷ダイアログで以下を設定してください：',
  'Choose "Save as PDF" as the Destination.': '送信先で「PDF として保存」を選択',
  'Choose "Default" as the Margin.': '余白で「デフォルト」を選択',
  'Toggle on "Print backgrounds".': '「背景のグラフィック」をオンにする',
  "Don't show this dialog next time.": '次回からこのダイアログを表示しない',
  'Click the play button to run the code': '再生ボタンをクリックしてコードを実行',
  'Running...': '実行中...',
}

const UI_JA_PATTERNS: Array<[RegExp, string]> = [
  [/^No notes for Slide (\d+)\.$/, 'スライド $1 のノートはありません。'],
  [/^Clicks in this slide: (\d+)$/, 'このスライドのクリック数: $1'],
]

const SKIP_SELECTOR = '.slidev-layout, .i484-font-popover, .cm-editor, .monaco-editor, pre, code, script, style'

export function localizeSlidevUi() {
  if (typeof document === 'undefined' || !document.body) return

  // 1. Localize title, aria-label, placeholder attributes
  const elements = document.querySelectorAll<HTMLElement>('[title], [aria-label], [placeholder]')
  for (const el of elements) {
    if (el.closest(SKIP_SELECTOR)) continue
    for (const attr of ['title', 'aria-label', 'placeholder'] as const) {
      const val = el.getAttribute(attr)
      if (!val) continue
      if (UI_JA_ATTRS[val]) {
        el.setAttribute(attr, UI_JA_ATTRS[val])
        continue
      }
      for (const [pattern, replacement] of UI_JA_PATTERNS) {
        if (pattern.test(val)) {
          el.setAttribute(attr, val.replace(pattern, replacement))
          break
        }
      }
    }
  }

  // 2. Localize text nodes inside Slidev chrome (popovers, modals, nav, presenter, export)
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let current = walker.nextNode()
  while (current) {
    const parent = current.parentElement
    if (parent && !parent.closest(SKIP_SELECTOR)) {
      const raw = current.nodeValue
      if (raw) {
        const trimmed = raw.trim()
        if (trimmed) {
          const direct = UI_JA_TEXTS[trimmed]
          if (direct) {
            current.nodeValue = raw.replace(trimmed, direct)
          } else {
            for (const [pattern, replacement] of UI_JA_PATTERNS) {
              if (pattern.test(trimmed)) {
                current.nodeValue = raw.replace(trimmed, trimmed.replace(pattern, replacement))
                break
              }
            }
          }
        }
      }
    }
    current = walker.nextNode()
  }
}
