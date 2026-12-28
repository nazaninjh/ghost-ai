import { AuthForm } from "@/components/auth/auth-form"

interface AuthPageProps {
  mode: "sign-in" | "sign-up"
  googleAuthConfigured: boolean
}

export function AuthPage({ mode, googleAuthConfigured }: AuthPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-base px-5 py-10 text-copy-primary sm:px-8">
      <section className="w-full border
      border-transparent bg-base sm:rounded-3xl
      md:max-h-[min(32rem,calc(100dvh-2rem))]
      md:overflow-y-auto md:rounded-2xl md:border-surface-border
      md:bg-surface md:p-7 md:shadow-xl md:shadow-brand/5  grid gap-y-7 " style={{maxWidth: "30rem"}}>
        <AuthForm mode={mode} googleAuthConfigured={googleAuthConfigured} />
      </section>
    </main>
  )
}