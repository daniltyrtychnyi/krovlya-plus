import { supabase } from '@/shared/api'

interface SignInCredentials {
    email: string,
    password: string,
}

export const signIn = async ({
    email,
    password,
}: SignInCredentials) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        throw error
    }

    return data
}

export const signOut = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
        throw error
    }
}
