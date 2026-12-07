const SUPABASE_URL = "https://djfcaaefzgcbevynlroc.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_m3U08GJ6lB8K-mISu9IUHg_wRy-Lxnk";
const params = new URLSearchParams(window.location.search);
const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
const eyebrow = document.querySelector("[data-verify-eyebrow]");
const title = document.querySelector("[data-verify-title]");
const lead = document.querySelector("[data-verify-lead]");

function showFailure(detail) {
    document.body.classList.add("verify-error");
    eyebrow.textContent = "Verification failed";
    title.textContent = "The link could not be verified.";
    lead.textContent = detail || "The link may have expired or already been used. Request a new verification email and try again.";
}

function clearSensitiveUrl() {
    window.history.replaceState({}, document.title, window.location.pathname);
}

async function verifyEmail() {
    const error = params.get("error_description") || params.get("error") || hashParams.get("error_description") || hashParams.get("error");
    if (error) {
        showFailure(error);
        return;
    }

    const tokenHash = params.get("token_hash") || hashParams.get("token_hash");
    const type = params.get("type") || hashParams.get("type");

    // Supabase's hosted ConfirmationURL can redirect back with an access token
    // after completing verification. A token_hash link is verified here.
    if (tokenHash) {
        if (type !== "email") {
            showFailure("This link is not an email verification link.");
            return;
        }

        try {
            const response = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
                method: "POST",
                headers: {
                    apikey: SUPABASE_PUBLIC_KEY,
                    Authorization: `Bearer ${SUPABASE_PUBLIC_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ token_hash: tokenHash, type }),
                cache: "no-store",
                credentials: "omit",
                referrerPolicy: "no-referrer"
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(result.error_description || result.msg || result.message || "The link may have expired or already been used.");
            clearSensitiveUrl();
        } catch (verificationError) {
            showFailure(verificationError.message);
        }
    }
}

verifyEmail();

requestAnimationFrame(() => {
    document.querySelector(".reveal").classList.add("is-visible");
});
