/*
выполняем загрузку изображения в ImageKit с использованием RTK Query и временных параметров безопасности
 */

import {useUploadImageMutation} from "../feather/api/imagekitApi.ts";
import {type ChangeEvent, useEffect, useState} from "react";

type SecureParams = { //объявлякм тип для параметров безопасности, которые приходят с бэкенда для подписи загрузки на ImageKit
    publicKey: string;
    token: string;
    expire: number;
    signature: string;
};

export default function UploadImage() {
    const [uploadImage, { isLoading, error }] = useUploadImageMutation();
    const [imageUrl, setImageUrl] = useState(null); //стейт для сохранения URL загруженного изображения
    const [secureParams, setSecureParams] = useState<SecureParams | null>(null); //стейт для хранения параметров безопасности (publicKey, token, expire, signature) или null, если их ещё нет

    useEffect(() => {
        async function fetchSecureParams() {
            const res = await fetch('/api/get-imagekit-secure-params'); //делает запрос на /api/get-imagekit-secure-params, получает JSON (с сервера должны прийти publicKey, token, expire, signature), и сохраняет их в стейт secureParams
            const data = await res.json();
            setSecureParams(data);
        }
        fetchSecureParams();
    }, []); //выполняется один раз при монтировании

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => { //обработчик выбора файла пользователем
        if (!secureParams) return alert('Параметры загрузки не получены'); //если ключи безопасности ещё не загружены, показываем alert
        const file = e.target.files?.[0]; //берём первый выбранный файл. Если его нет — прекращаем выполнение
        if (!file) return;

        try {
            const response = await uploadImage({ //вызываем uploadImage с файлом и параметрами безопасности
                file,
                publicKey: secureParams.publicKey, //публичный ключ для идентификации клиента
                token: secureParams.token, // временный токен, подтверждающий право на загрузку
                expire: secureParams.expire, //время действия токена
                signature: secureParams.signature, //криптографическая подпись, подтверждающая подлинность запроса
            }).unwrap(); //unwrap() — специальный метод RTK Query для получения чистого ответа (response) или ошибки
            setImageUrl(response.url);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {isLoading && <p>Загрузка...</p>}
            {error && <p>Ошибка загрузки: {error.toString()}</p>}
            {imageUrl && <img src={imageUrl} alt="Uploaded" style={{ maxWidth: 300 }} />}
        </div>
    );
}