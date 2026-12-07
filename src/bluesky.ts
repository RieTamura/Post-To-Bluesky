import type { RequestUrlResponse } from 'obsidian';

export type ErrorResponse = { message?: string; error?: string };

/**
 * スレッド投稿の結果。posted は投稿できた件数（先頭から数える）。
 * 途中で失敗した場合は posted < 全体の件数 になり、last に最後に投稿できた投稿が入るので、
 * そこに続けて残りを返信としてつなげられる
 */
export type ThreadResult = {
	posted: number;
	postUrl?: string;
	root?: StrongRef;
	last?: StrongRef;
};

export interface CreateRecordResponse {
	uri: string;
	cid: string;
}

// Bluesky API embed 関連型（復元）
export interface BlueskyBlobRef {
	// AT Protocol の blob ref は $type が必須。uploadBlob のレスポンスもこの形で返る
	$type: 'blob';
	ref: { $link: string };
	mimeType: string;
	size: number;
}

export interface BlueskyImage {
	image: BlueskyBlobRef;
	alt: string;
	aspectRatio?: { width: number; height: number };
}

export interface ImagesEmbed {
	$type: 'app.bsky.embed.images';
	images: BlueskyImage[];
}
export interface ExternalEmbed {
	$type: 'app.bsky.embed.external';
	external: {
		uri: string;
		title: string;
		description: string;
		thumb?: BlueskyBlobRef;
	};
}

export type Embed = ImagesEmbed | ExternalEmbed;
export type Image = BlueskyImage;

export interface LinkPreviewData {
	url: string;
	title?: string;
	description?: string;
	image?: string;
	domain?: string;
}

export type FacetByteRange = { byteStart: number; byteEnd: number };
export type LinkFacetFeature = { $type: 'app.bsky.richtext.facet#link'; uri: string };
export type TagFacetFeature = { $type: 'app.bsky.richtext.facet#tag'; tag: string };
export type MentionFacetFeature = { $type: 'app.bsky.richtext.facet#mention'; did: string };
export type Facet = {
	index: FacetByteRange;
	features: (LinkFacetFeature | TagFacetFeature | MentionFacetFeature)[];
};

export interface UploadBlobResponse {
	blob: BlueskyBlobRef;
}

/** 投稿を指し示す参照。uri だけでなく cid（その時点の内容のハッシュ）も要る */
export interface StrongRef {
	uri: string;
	cid: string;
}

/**
 * 返信先の指定。スレッドでは root にスレッドの1件目、parent に直前の投稿を入れる。
 * 2件目は root と parent が同じになる
 */
export interface ReplyRef {
	root: StrongRef;
	parent: StrongRef;
}

export interface BlueskyPostRecord {
	text: string;
	createdAt: string;
	$type: 'app.bsky.feed.post';
	facets?: Facet[];
	embed?: Embed;
	reply?: ReplyRef;
}

export interface CreateSessionResponse {
	accessJwt: string;
	refreshJwt: string;
	did: string;
}

export type HttpError = Error & { status?: number; response?: RequestUrlResponse };
