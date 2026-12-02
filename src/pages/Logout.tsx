
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface LogoutProps {
    onLogout: () => void;
}

export default function Logout({ onLogout }: LogoutProps) {

    const navigate = useNavigate();

    useEffect(() => {
        onLogout();
        navigate("/login", { replace: true });
    }, [onLogout, navigate]);

    return null;
}
