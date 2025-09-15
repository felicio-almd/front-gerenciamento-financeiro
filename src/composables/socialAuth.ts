import { authClient } from "@/http/client";
import { useAuthStore } from "@/stores/auth";
import { ref } from "vue";
import { useRouter } from "vue-router";
import { googleAuthCodeLogin, googleTokenLogin } from "vue3-google-login";
import type { CallbackTypes } from "vue3-google-login";

export interface SocialAuthProvider {
    name: string
    login: () => Promise<void>
    loading: boolean
}

export const useSocialAuth = () => {
    const router = useRouter();
    const loading = ref<boolean>(false);
    const loadingGithub = ref<boolean>(false);
    const error = ref(null)

    const { setIsLogged, setUser } = useAuthStore();

    const loginWithGoogle = async (token: string) => {
        loading.value = true;
        error.value = null;

        try {
            const response = await authClient.post('/api/auth/google', {
                token
            });

            if (response.status === 200) {
                const { access_token, user } = response.data;
                console.log(response.data)

                localStorage.setItem('access_token', access_token);
                setUser(user);
                setIsLogged(true);

                return response.data;
            } else {
                throw new Error("Token do Google inválido ou erro no servidor.");
            }
        } catch (err: any) {
            console.error('Login com Google falhou:', err);
            error.value = err.response?.data?.message ||
                "Erro ao fazer login com Google. Tente novamente.";
            throw err;
        } finally {
            loading.value = false;
        }
    };

    return {
        loginWithGoogle,
        loading,
        error,
    };

    const loginWithGithub = async (): Promise<void> => {
        loadingGithub.value = true
        try {
            // Implementação direta com GitHub OAuth
            // const clientId = process.env.VUE_APP_GITHUB_CLIENT_ID
            // const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback')
            // const scope = 'user:email'
            // window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`

            // Ou com biblioteca
            // import { Octokit } from '@octokit/rest'

            console.log('Iniciando login com GitHub...')

            // Simular autenticação (remover em produção)

            router.push('/')
        } catch (error) {
            console.error('Erro no login GitHub:', error)
            throw new Error('Falha na autenticação com GitHub')
        } finally {
            loadingGithub.value = false
        }
    }
}

export const socialProviders = {
    google: {
        name: 'Google',
        icon: 'mdi-google',
        color: 'white',
        textColor: 'grey-darken-2'
    },
    github: {
        name: 'GitHub',
        icon: 'mdi-github',
        color: 'grey-darken-4',
        textColor: 'white'
    }
}