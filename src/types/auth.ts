export interface AuthResponse {
    access_token: string
    token_type: string
}

export interface AuthOptions {
    name?: string
    email: string
    password: string
}

export interface GoogleUser {
    name: string;
    email: string;
    picture: string;
    given_name: string;
    family_name: string;
    exp: number;
    iat: number;
    jti: string;
    sub: string;
}

