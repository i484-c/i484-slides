# Motion Vocabulary & PDF Flattening Rules

動きは「意味の変化・構造の移動・視線の誘導」を伝えるためにだけ使います。すべての演出は **登壇者が「次へ」キーを押すだけ** で進行し、PDF 出力時は安全に静止・平坦化されます。

---

## 許可された 3 つの動きの要素

### 1. 要素モーフィング（変化の連続性を伝える）
- **Shiki Magic Move**：コードの段階的な進化・差分を滑らかに変形。
  ````markdown
  ````md magic-move
  ```ts
  const a = 1
  ```
  ```ts
  const a = 1
  const b = 2
  ```
  ````
  ````
- **View Transitions**：連続する 2 枚のスライドで同じ `view-transition-name` を付与し、`transition: view-transition` を指定。表紙から本論への自然な接続に使う。`<ArtSlot transition-name="deck-hero" />` を `cover` → `split-bleed` → `section`（`tone="invert"`）で共有すると、純 SVG アートが構図と配色を変えながら連続モーフィングする。
- **`v-mark` 強調**：`<span v-mark.underline.sky>要点</span>` のように、語句の意味的な強調に限定して使う（1 スライド 1〜2 箇所まで）。

### 2. 空間カメラ・俯瞰演出（全体と部分を行き来する）
- `layout: camera-canvas` 内で `<CameraStage :stops="[...]">` と `<CameraNode>` を使う。
- 最初のストップまたは最終ストップを `id: 'overview', x: 0, y: 0, scale: 1` にすると、各ノードへパン＆ズームした後に全体俯瞰へ戻れる。
- **PDF 平坦化**：`@media print` では `.i484-camera-world` が自動的に `translate(0,0) scale(1)` へリセットされ、全ノードがフルコントラストで 1 枚の俯瞰図として出力される。

### 3. 2D 構造とフォーカス（本編と深掘りの関係を見せる）
- **2D 構造遷移**：
  - 本編（章の横移動）：`transition: slide-left`
  - 深掘り（詳細へ縦移動）：`transition: slide-up`
- **ステップごとのピント切替**：
  - `<FocusList :items="[...]" />` を使うと、クリックごとに該当項目が強調され、他項目が減光される。
  - 最終クリックおよび `@media print` では全項目が `opacity: 1` に戻る。

### 4. 動くカスタム SVG 図解（概念・データフローを直接動かす）
- 箇条書きの代わりにインライン `<svg>` でシステム構成やデータフローを描き、`v-click` と以下の CSS プリミティブを組み合わせて段階的に展開する：
  - `.i484-draw-line`：クリックで接続線・矢印パスが滑らかに描かれる（`stroke-dashoffset`）。`@media print` では自動で完全描画状態になる。
  - `.i484-reveal-scale`：クリックでノード・ブロックが剛体レールでスッと立ち上がる。
- **コツ**：1 枚の図解は 3〜4 クリック以内で「入口 → 処理 → 出力」が順番に立ち上がるリズムにする。
- **Markdown × SVG 記述の鉄則**：
  - `slides.md` 内の生 HTML / `<svg>` ブロックの中に**空行を入れない**こと（空行＋4スペースインデントは CommonMark により `<pre><code>` コードブロックへ誤変換される）。
  - `<svg>` 内の `<text>` 要素は単位なしの `font-size="14"` ではなく、必ずインライン CSS の **`style="font-size: 14px; font-family: ...;"`** で指定すること（親の `.slidev-layout` の `font-size` 継承で文字が拡大するのを防ぐ）。

---

## 禁止パターン（Anti-Patterns）

- 意味のない回転・バウンス・常時ループアニメーション（PDF や視覚集中を阻害する）。
- 1 スライド内に 5 回以上の細かい `v-click` を乱発すること（原則 1 スライド 0〜4 クリック以内）。
- 受け手がボタン操作・タブ切替・スクロールしないと本文が読めない構成（印刷・PDF で情報が欠落する）。
- 配布資料モード（`handout`）への `v-click` や空間カメラの混入。
