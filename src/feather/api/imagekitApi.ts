import {createApi} from "@reduxjs/toolkit/query/react";
import {fetchBaseQuery} from "@reduxjs/toolkit/query";


export const imagekitApi = createApi({
    reducerPath: "imagekitApi",
    baseQuery: fetchBaseQuery({baseUrl: 'https://upload.imagekit.io/api/v1/files/upload'}), //импорт базового запроса fetchBaseQuery
    endpoints: (build) => ({
        uploadImage: build.mutation({
            query: ({file, publicKey, token, expire, signature}) => {
                /* file — загружаемый файл,
                publicKey — публичный ключ с ImageKit,
                token, expire, signature — параметры аутентификации, получаемые с бэкенда.*/
                const formData = new FormData(); //создаём объект FormData, чтобы отправить файл на бекенд
                formData.append('file', file);
                formData.append('fileName', file.name);
                formData.append('publicKey', publicKey);
                formData.append('token', token);
                formData.append('expire', expire.toString());
                formData.append('signature', signature);
                formData.append('useUniqueFileName', 'true');

                return {
                    url: '', //будет baseUrl
                    method: 'POST', //POST-запрос
                    body: formData, //тело запроса включает файл и метаданные.
                };
            },
        }),
    }),
});

export const {useUploadImageMutation} = imagekitApi;