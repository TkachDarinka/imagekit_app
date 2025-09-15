import app from "../App.tsx";


app.get('/api/get-imagekit-secure-params', (req, res) => {
    const authParams = imagekit.getAuthenticationParameters(); //автоматически генерирует token, expire, signature
    res.json({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        token: authParams.token,
        expire: authParams.expire,
        signature: authParams.signature,
    });
});