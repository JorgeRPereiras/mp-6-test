import SignOutButton from "@/components/SignOutButton";

type UserCardProps = {
    name?: string | null;
    username?: string;
    email?: string | null;
    image?: string | null;
};

export default function UserCard({ name, username, email, image }: UserCardProps) {
    return (
        <div>
            {/* Display profile picture if available */}
            {image && (
                <img src={image} alt="Profile" />
            )}
            {/* Display name if available */}
            {name && <p>{name}</p>}
            {/* Display GitHub username */}
            <p>@{username}</p>
            {/* Display email or fallback message */}
            <p>{email ?? "No public email"}</p>
            <SignOutButton />
        </div>
    );
}