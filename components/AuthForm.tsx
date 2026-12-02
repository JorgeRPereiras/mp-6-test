import { signIn } from "@/auth";

export default function AuthForm() {
    return (
        <form
            action={async () => {
                "use server";
                await signIn("github", { redirectTo: "/profile" });
            }}
        >
            <button type="submit">Sign in with GitHub</button>
        </form>
    );
}