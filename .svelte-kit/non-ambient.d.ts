
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/api" | "/api/enquiry" | "/[page]";
		RouteParams(): {
			"/[page]": { page: string }
		};
		LayoutParams(): {
			"/": { page?: string | undefined };
			"/api": Record<string, never>;
			"/api/enquiry": Record<string, never>;
			"/[page]": { page: string }
		};
		Pathname(): "/" | "/api/enquiry" | `/${string}` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/android-chrome-192x192.png" | "/android-chrome-512x512.png" | "/apple-touch-icon.png" | "/favicon-16x16.png" | "/favicon-32x32.png" | "/favicon.ico" | "/images/arrival.jpg" | "/images/coast.jpg" | "/images/coast2.jpg" | "/images/dusk.mp4" | "/images/dust-poster.jpg" | "/images/garden.jpg" | "/images/lagos.jpg" | "/images/villa.jpg" | "/site.webmanifest" | string & {};
	}
}