import { useState } from "react";
import defaultAvatar from "../../assets/000.jpeg";

interface BadgeImageProps {
    imageUrl: string | null;
    nom: string;
    size?: number;
    rounded?: string;
    onClick?: () => void;
}

const IMAGE_BASE_URL = "https://localhost/Tca-Api/photoTca/";

export default function BadgeImage({
    imageUrl,
    nom,
    size = 40,
    rounded = "full",
    onClick
    
}: BadgeImageProps) {
    const [imageError, setImageError] = useState(false);

    const src = imageUrl && !imageError
        ? `${IMAGE_BASE_URL}${encodeURIComponent(imageUrl)}`
        : defaultAvatar;

// ? `${IMAGE_BASE_URL}${encodeURIComponent(imageUrl)}?v=${version ?? Date.now()}`

    return (
        <img
            src={src}
            alt={nom}
            style={{
                width: size,
                height: size
            }}
            className={`
                object-cover
                ${rounded === "full" ? "rounded-full" : `rounded-${rounded}`}
                ${onClick ? "cursor-pointer hover:opacity-70 hover:ring-2 hover:ring-blue-500 transition-all" : ""}
            `}
            // className={`rounded-${rounded} border border-slate-200 object-cover`}
            onError={() => setImageError(true)}
            onClick={onClick}
        />
    );
}