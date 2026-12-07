import { readFenceMarker } from './markdown';

/**
 * スレッドの区切り行。`---`（3本以上のハイフンだけの行）で投稿を分ける。
 *
 * Markdown の水平線と同じ書き方にしているのは、下書きノートを Obsidian で開いたときに
 * 区切りが線として見え、そのまま読めるため。`***` や `___` は区切りにしない
 * （書き方を1つに絞って、意図せず分かれる事故を減らす）。
 */
// 末尾の \r は、Windows の改行（CRLF）で保存された下書きノートでも区切れるようにするため
export const THREAD_SEPARATOR_REGEX = /^[ \t]{0,3}-{3,}[ \t]*\r?$/;

/** 分けた投稿をもう一度1つの本文に戻すときの区切り。前後に空行を置いて読みやすくする */
export const THREAD_JOINER = '\n\n---\n\n';

/**
 * 本文を `---` の行で区切って、投稿ごとの本文に分ける。
 *
 * - コードブロックの中の `---` は区切りとして扱わない
 * - 区切った各投稿は前後の空白を取り除き、空になったものは捨てる
 *   （`---` を続けて書いたり、先頭・末尾に書いたりしても空の投稿は作らない）
 * - 区切りが無ければ要素1つの配列を返す。空の本文なら空配列
 */
export function splitThread(raw: string): string[] {
	return splitThreadWithCount(raw).parts;
}

/** splitThread の本体。区切り行がいくつあったかも返す */
function splitThreadWithCount(raw: string): { parts: string[]; separators: number } {
	const parts: string[] = [];
	let separators = 0;
	let current: string[] = [];
	let fence: string | null = null;
	for (const line of raw.split('\n')) {
		const fenceMarker = readFenceMarker(line);
		if (fence) {
			if (fenceMarker && fenceMarker[0] === fence[0] && fenceMarker.length >= fence.length) fence = null;
			current.push(line);
			continue;
		}
		if (fenceMarker) {
			fence = fenceMarker;
			current.push(line);
			continue;
		}
		if (THREAD_SEPARATOR_REGEX.test(line)) {
			separators++;
			parts.push(current.join('\n'));
			current = [];
			continue;
		}
		current.push(line);
	}
	parts.push(current.join('\n'));
	return { parts: parts.map((part) => part.trim()).filter((part) => part.length > 0), separators };
}

/** splitThread で分けた投稿を、区切りを挟んで1つの本文に戻す */
export function joinThread(parts: string[]): string {
	return parts.join(THREAD_JOINER);
}

/**
 * ノートに保存する本文の区切りを整える。区切り行の前後に空行を1つずつ入れ、
 * 中身の無い区切り（先頭・末尾・連続した `---`）は取り除く。
 *
 * Obsidian（Markdown）では、文のすぐ下の `---` は水平線ではなく、その文を見出し（setext 見出し）に
 * してしまう。作成画面では空行なしで書いても投稿は同じように分かれるので、保存するときにだけ直す。
 * 区切りが1つも無い本文は、1文字も変えずにそのまま返す。
 */
export function normalizeThreadText(raw: string): string {
	const { parts, separators } = splitThreadWithCount(raw);
	return separators > 0 ? joinThread(parts) : raw;
}
