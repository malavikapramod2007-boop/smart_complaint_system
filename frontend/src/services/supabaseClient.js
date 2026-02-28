import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

function isValidUrl(u) {
	try {
		const url = new URL(u);
		return url.protocol === "http:" || url.protocol === "https:";
	} catch (e) {
		return false;
	}
}

let supabase;

if (isValidUrl(supabaseUrl) && supabaseAnonKey) {
	supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
	console.warn(
		"Supabase not configured or invalid. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env"
	);

	const thrower = () => {
		throw new Error(
			"Supabase not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env"
		);
	};

	supabase = {
		from: () => ({ select: thrower, insert: thrower, update: thrower, delete: thrower }),
		auth: {
			signInWithPassword: thrower,
			signUp: thrower,
			getSession: thrower,
			onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
		},
	};
}

export { supabase };