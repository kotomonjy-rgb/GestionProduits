import { useState } from "react";
import defaultAvatar from "../../assets/000.jpeg";

interface BadgeImageProps {
    imageUrl: string | null;
    nom: string;
    size?: number;
    rounded?: string
}

const IMAGE_BASE_URL = "https://localhost/Tca-Api/photoAcm/";

export default function BadgeImage({
    imageUrl,
    nom,
    size = 40,
    rounded = "full"
    
}: BadgeImageProps) {
    const [imageError, setImageError] = useState(false);

    const src = imageUrl && !imageError
        ? `${IMAGE_BASE_URL}${encodeURIComponent(imageUrl)}`
        : defaultAvatar;

    return (
        <img
            src={src}
            alt={nom}
            style={{
                width: size,
                height: size
            }}
            className={`rounded-${rounded} border border-slate-200 object-cover`}
            onError={() => setImageError(true)}            
        />
    );
}