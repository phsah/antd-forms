export interface ILoginRequest {
    username?: string;
    password?: string;
    recaptcha_token?: string;

    provider?: "google";
    token?: string;

    id_token?: string;
}