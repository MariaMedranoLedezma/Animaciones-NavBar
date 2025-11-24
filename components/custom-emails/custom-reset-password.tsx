/* eslint-disable @next/next/no-img-element */

interface CustomResetPasswordProps {
    url: string;
}

export function CustomResetPassword({ url }: CustomResetPasswordProps) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
    const facebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL;
    const whatsAppUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL;
    const tikTokUrl = process.env.NEXT_PUBLIC_TIKTOK_URL;
    const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL;

    return (
        <div
            style={{
                width: '100%',
                margin: '0 auto',
                backgroundColor: '#ffffff',
                overflow: 'hidden',
                fontFamily: 'Arial, sans-serif',
            }}
        >
            <div
                style={{
                    textAlign: 'left',
                    padding: '40px 60px',
                }}
            >
                <p
                    style={{
                        margin: '20px 0',
                        fontSize: '25px',
                        fontWeight: 'bold',
                        color: '#000000',
                    }}
                >
                    Reset your password
                </p>

                <p
                    style={{
                        fontSize: '18px',
                    }}
                >
                    Click below to change your password:
                </p>

                <a
                    href={url}
                    style={{
                        display: 'inline-block',
                        backgroundColor: '#01c38d',
                        color: '#FFFFFF',
                        padding: '14px 36px',
                        borderRadius: '30px',
                        fontWeight: 'bold',
                        fontSize: '18px',
                        margin: '40px 0',
                    }}
                >
                    Change password
                </a>

                <p
                    style={{
                        fontSize: '18px',
                    }}
                >
                    If you didn’t request this, please ignore this email.
                </p>

                <div
                    style={{
                        textAlign: 'left',
                    }}
                >
                    <p
                        style={{
                            fontSize: '18px',
                            margin: '40px 0 10px -2px',
                        }}
                    >
                        ✨ Formative experience, Transformative skills ✨
                    </p>
                    <p
                        style={{
                            fontSize: '18px',
                        }}
                    >
                        - GoLearn Team
                    </p>
                </div>
            </div>

            <div
                style={{
                    textAlign: 'center',
                    width: '100%',
                }}
            >
                <img
                    src={`${baseUrl}/waves.png`}
                    alt="Decorative waves"
                    style={{
                        display: 'block',
                        width: '100%',
                        height: 'auto',
                    }}
                />
            </div>
            <div
                style={{
                    padding: '20px 0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <img
                    src={`${baseUrl}/logo-footer.png`}
                    alt="GoLearn"
                    width="200"
                    height="35"
                    style={{
                        display: 'inline-block',
                    }}
                />

                <div
                    style={{
                        display: 'flex',
                        gap: '20px',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <a href={facebookUrl}>
                        <img
                            src={`${baseUrl}/facebook.png`}
                            alt="Facebook"
                            width="35"
                            height="35"
                            style={{
                                borderRadius: '10px',
                            }}
                        />
                    </a>

                    <a href={whatsAppUrl}>
                        <img
                            src={`${baseUrl}/whatsapp.png`}
                            alt="WhatsApp"
                            width="35"
                            height="35"
                            style={{
                                borderRadius: '10px',
                            }}
                        />
                    </a>
                    <a href={tikTokUrl}>
                        <img
                            src={`${baseUrl}/tik-tok.png`}
                            alt="TikTok"
                            width="35"
                            height="35"
                            style={{
                                borderRadius: '10px',
                            }}
                        />
                    </a>

                    <a href={instagramUrl}>
                        <img
                            src={`${baseUrl}/instagram.png`}
                            alt="Instagram"
                            width="35"
                            height="35"
                            style={{
                                borderRadius: '10px',
                            }}
                        />
                    </a>
                </div>
            </div>
        </div>
    );
}
