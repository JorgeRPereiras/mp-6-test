import { signOut } from "@/auth";
import styled from "styled-components";

const StyledButton = styled.button`
    background-color: #F0EDE5;
    color: #2C3639;
    border: 2px solid #A27B5C;
    border-radius: 12px;
    padding: 5%;
    width: 50%;
    font: bold calc(2px + 1vw) Verdana, Arial, Helvetica, sans-serif;
    cursor: pointer;
`;

export default function SignOutButton() {
    return (
        <form
            action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
            }}
        >
            <StyledButton type="submit">Sign out</StyledButton>
        </form>
    );
}