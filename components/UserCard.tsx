import SignOutButton from "@/components/SignOutButton";

type UserCardProps = {
    user: {
        name?: string | null;
        email?: string | null;
        image?: string | null;
        username?: string;
    };
};

export default function UserCard({ user }: UserCardProps) {
    return (
        <div>
            {user.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt="Profile picture" width={96} height={96} />
            )}
            <p><strong>Name:</strong> {user.name ?? "Not provided"}</p>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email ?? "Not provided"}</p>
            <SignOutButton />
        </div>
    );
}