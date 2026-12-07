# Post To Bluesky

## Language / 言語

[🇯🇵 日本語 README](./README_JA.md) | [🇺🇸 English README](./README_EN.md)

---

**Version / バージョン**: 0.8.0

**Features (EN)**:

- Post to Bluesky from Obsidian
- Mention people with `@handle` (custom-domain handles work too)
- Post a thread by splitting the text with `---` lines
- Write in Markdown — link syntax becomes a real link, other markers are stripped (off by default)
- Post from draft notes in your vault
- Keep unsent content as a draft note when you close the composer
- Automatic post history notes
- Link posts to a note of your choice (date variables supported)
- Desktop and mobile
- Attach up to 4 images, from the vault or from your device
- Attached images are recorded in draft and history notes
- Emoji picker
- Default hashtags

**機能概要 (JP)**:

- ObsidianからBlueskyへ投稿
- `@handle` でメンション（独自ドメインのハンドルにも対応）
- `---` の行で区切ってスレッドとして投稿
- Markdown記法で投稿文を書く（リンク記法は本物のリンクに、他の記号は除去。既定はオフ）
- vault内の下書きノートから投稿
- 投稿せずに閉じたとき、書きかけを下書きノートに残す
- 投稿履歴ノートの自動作成
- 任意のノートへの紐づけ（日付変数に対応）
- デスクトップ・モバイル両対応
- 画像最大4枚添付（vault内の画像・端末の画像のどちらからでも）
- 添付した画像を下書きノート・履歴ノートに記録
- 絵文字ピッカー
- デフォルトハッシュタグ設定

---

ObsidianからBlueskyへ投稿できるプラグインです。
下書きノート・投稿履歴・Images・Emoji対応

Post to Bluesky from notes, with post history, images & emoji.

詳しい使い方・設定手順は各言語のREADMEをご覧ください。

---

## Installation / インストール

**From Community plugins (EN):**

1. Open **Settings → Community plugins** in Obsidian.
2. Select **Browse** and search for "Post To Bluesky".
3. Select **Install**, then **Enable**.

**Manual install (EN):** Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/RieTamura/Post-To-Bluesky/releases) and place them in `<your-vault>/.obsidian/plugins/post-to-bluesky/`, then enable the plugin in **Settings → Community plugins**.

**コミュニティプラグインから (JP):**

1. Obsidianの **設定 → コミュニティプラグイン** を開きます。
2. **閲覧** から「Post To Bluesky」を検索します。
3. **インストール** し、**有効化** します。

**手動インストール (JP):** [最新リリース](https://github.com/RieTamura/Post-To-Bluesky/releases) から `main.js`・`manifest.json`・`styles.css` をダウンロードし、`<vault>/.obsidian/plugins/post-to-bluesky/` に配置して、コミュニティプラグイン設定で有効化してください。

## Usage / 使い方

**EN:**

1. Open **Settings → Post To Bluesky** and enter your Bluesky handle and an [app password](https://bsky.app/settings/app-passwords).
2. Open the command palette and run **Open post composer**.
3. Write your post, optionally attach up to 4 images (from the vault or your device) or emoji, and select **Post**.

To post from a note, add `type: bluesky-draft` to its frontmatter and run **Post from draft notes**.

**JP:**

1. **設定 → Post To Bluesky** で Bluesky のハンドルと[アプリパスワード](https://bsky.app/settings/app-passwords)を入力します。
2. コマンドパレットから **Open post composer** を実行して投稿モーダルを開きます。
3. 本文を入力し、必要に応じて画像(最大4枚)や絵文字を追加して **投稿** を押します。

ノートから投稿する場合は、frontmatter に `type: bluesky-draft` を書いて **Post from draft notes** を実行します。

詳細な設定項目は [日本語 README](./README_JA.md) / [English README](./README_EN.md) を参照してください。

---

## Security / セキュリティ

**EN:** Since v0.6.0 the app password is kept in the **Obsidian keychain** (Settings → Keychain), encrypted at rest by your OS — not in the plugin's `data.json`. Upgrading from v0.5.1 or earlier moves it there automatically on first load. The keychain is shared with other plugins and does not sync between devices. Use an [app password](https://bsky.app/settings/app-passwords) — never your main account password — and revoke it in Bluesky settings if you suspect compromise. Details: [Security & Privacy](./README_EN.md#security--privacy).

**JP:** v0.6.0以降、アプリパスワードは**Obsidianのキーチェーン**（設定 → キーチェーン）に保存され、OSの暗号化機構で保護されます。プラグインの `data.json` には書かれません。v0.5.1以前から更新した場合は初回起動時に自動で移行されます。キーチェーンは他のプラグインと共有で、デバイス間の同期はされません。通常のアカウントのパスワードではなく[アプリパスワード](https://bsky.app/settings/app-passwords)を使い、漏洩が疑われる場合はBluesky設定から失効させてください。詳細は[セキュリティとプライバシー](./README_JA.md#セキュリティとプライバシー)を参照してください。

---

| Link | 説明 / Description |
|------|--------------------|
| [日本語 README](./README_JA.md) | 日本語の完全なドキュメント |
| [English README](./README_EN.md) | Full documentation in English |
| [Issues](https://github.com/RieTamura/Post-To-Bluesky/issues) | Bug / Feature requests |
| [Releases](https://github.com/RieTamura/Post-To-Bluesky/releases) | 最新リリース / Latest releases |
| [Sponsor](https://github.com/sponsors/RieTamura) | Support the author |

---

## Roadmap / ロードマップ

- ~~Mobile support / モバイル版対応~~ (v0.2.0)
- ~~Obsidian Bases integration (save posts and hashtags) / Obsidian Bases対応（投稿文やハッシュタグを記録）~~ (v0.2.0)
- ~~Mention support (`@handle` as a link) / メンション対応（`@handle` をリンクとして投稿）~~ (v0.7.0)
- Base file generation for drafts and post history / 下書き・投稿履歴用のBaseファイル自動生成
- ~~Thread support (split with `---`) / スレッド対応（`---` で区切る）~~ (v0.8.0)

---

© 2025 RieTamura – [0BSD License](./LICENSE)

