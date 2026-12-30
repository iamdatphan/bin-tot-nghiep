import { isSupabaseConfigured, supabase } from "../lib/supabase";
import { normalizeGuestCode } from "./guests";

const GUESTS_TABLE = "guests";
const GUEST_CODE_PATTERN = /^[a-z0-9_-]+$/;

function getFriendlyErrorMessage(error, fallbackMessage) {
    if (!error) {
        return null;
    }
    if (error.code === "23505") {
        return "Mã khách mời này đã tồn tại.";
    }
    return error.message || fallbackMessage;
}

export function suggestGuestCode(name) {
    if (typeof name !== "string") {
        return "";
    }
    const ascii = name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/gi, "d")
        .trim()
        .toLowerCase();

    if (!ascii) {
        return "";
    }

    return ascii
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .map((token) => token[0])
        .join("");
}

export function sanitizeGuestCode(rawCode) {
    if (typeof rawCode !== "string") {
        return "";
    }
    return rawCode
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/gi, "d")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9_-]/g, "");
}

export function buildGuestInviteUrl(code) {
    const cleanCode = normalizeGuestCode(code);
    if (typeof window === "undefined") {
        return `/?k=${encodeURIComponent(cleanCode)}`;
    }
    return `${window.location.origin}/?k=${encodeURIComponent(cleanCode)}`;
}

export async function getAdminSession() {
    if (!isSupabaseConfigured || !supabase) {
        return { session: null, error: null };
    }
    try {
        const { data, error } = await supabase.auth.getSession();
        return { session: data?.session ?? null, error };
    } catch (error) {
        return { session: null, error };
    }
}

export function onAdminAuthStateChange(callback) {
    if (!isSupabaseConfigured || !supabase) {
        return () => {};
    }
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        callback(session ?? null);
    });
    return () => {
        data?.subscription?.unsubscribe();
    };
}

export async function signInAdmin({ email, password }) {
    if (!isSupabaseConfigured || !supabase) {
        return { session: null, error: new Error("Chưa cấu hình kết nối Supabase.") };
    }
    const cleanEmail = typeof email === "string" ? email.trim() : "";
    if (!cleanEmail || !password) {
        return { session: null, error: new Error("Vui lòng nhập đầy đủ email và mật khẩu.") };
    }
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
        });
        if (error) {
            return {
                session: null,
                error: new Error(
                    error.status === 400
                        ? "Email hoặc mật khẩu không đúng."
                        : error.message || "Không thể đăng nhập.",
                ),
            };
        }
        return { session: data?.session ?? null, error: null };
    } catch {
        return { session: null, error: new Error("Không thể kết nối tới Supabase.") };
    }
}

export async function signOutAdmin() {
    if (!isSupabaseConfigured || !supabase) {
        return { error: null };
    }
    try {
        const { error } = await supabase.auth.signOut();
        return { error };
    } catch (error) {
        return { error };
    }
}

export async function listGuests() {
    if (!isSupabaseConfigured || !supabase) {
        return { guests: [], error: new Error("Chưa cấu hình kết nối Supabase.") };
    }
    try {
        const { data, error } = await supabase
            .from(GUESTS_TABLE)
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            return {
                guests: [],
                error: new Error(getFriendlyErrorMessage(error, "Không thể tải danh sách khách mời.")),
            };
        }
        return { guests: Array.isArray(data) ? data : [], error: null };
    } catch {
        return { guests: [], error: new Error("Không thể tải danh sách khách mời.") };
    }
}

export async function createGuest({ name, code }) {
    if (!isSupabaseConfigured || !supabase) {
        return { guest: null, error: new Error("Chưa cấu hình kết nối Supabase.") };
    }

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanCode = sanitizeGuestCode(code);

    if (!cleanName) {
        return { guest: null, error: new Error("Vui lòng nhập tên khách mời.") };
    }
    if (!cleanCode || !GUEST_CODE_PATTERN.test(cleanCode)) {
        return { guest: null, error: new Error("Mã khách mời chỉ gồm chữ thường, số, dấu - hoặc _.") };
    }

    try {
        const { data, error } = await supabase
            .from(GUESTS_TABLE)
            .insert({ name: cleanName, code: cleanCode })
            .select("*")
            .single();

        if (error) {
            return {
                guest: null,
                error: new Error(getFriendlyErrorMessage(error, "Không thể thêm khách mời.")),
            };
        }
        return { guest: data, error: null };
    } catch {
        return { guest: null, error: new Error("Không thể thêm khách mời.") };
    }
}

export async function updateGuest(id, { name, code }) {
    if (!isSupabaseConfigured || !supabase) {
        return { guest: null, error: new Error("Chưa cấu hình kết nối Supabase.") };
    }

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanCode = sanitizeGuestCode(code);

    if (!cleanName) {
        return { guest: null, error: new Error("Tên khách mời không được để trống.") };
    }
    if (!cleanCode || !GUEST_CODE_PATTERN.test(cleanCode)) {
        return { guest: null, error: new Error("Mã khách mời chỉ gồm chữ thường, số, dấu - hoặc _.") };
    }

    try {
        const { data, error } = await supabase
            .from(GUESTS_TABLE)
            .update({ name: cleanName, code: cleanCode })
            .eq("id", id)
            .select("*")
            .single();

        if (error) {
            return {
                guest: null,
                error: new Error(getFriendlyErrorMessage(error, "Không thể cập nhật khách mời.")),
            };
        }
        return { guest: data, error: null };
    } catch {
        return { guest: null, error: new Error("Không thể cập nhật khách mời.") };
    }
}

export async function deleteGuest(id) {
    if (!isSupabaseConfigured || !supabase) {
        return { error: new Error("Chưa cấu hình kết nối Supabase.") };
    }

    try {
        const { error } = await supabase.from(GUESTS_TABLE).delete().eq("id", id);
        if (error) {
            return { error: new Error(getFriendlyErrorMessage(error, "Không thể xóa khách mời.")) };
        }
        return { error: null };
    } catch {
        return { error: new Error("Không thể xóa khách mời.") };
    }
}
