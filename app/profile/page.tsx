import { redirect } from "next/navigation";
import { auth } from "@/auth";
import UserCard from "@/components/UserCard";

export default async function ProfilePage() {
    const session = await auth();

    if (!session?.user) redirect("/");

    return (
        <main>
            <h1>Your Profile</h1>
            <UserCard user={session.user} />
        </main>
    );
}