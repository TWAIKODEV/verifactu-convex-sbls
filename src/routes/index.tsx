import { createFileRoute } from '@tanstack/react-router'
import logo from '../logo.svg'
import { Button } from 'tamagui'
import { Calendar } from '@/ui/components/elements/datepickers'
import { TopNavBarWithLogo } from '@/ui/components/shells/navbars'
import { SignInScreen } from '@/ui/components/forms/layouts'
import AppHeader from '@/components/app-header'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'
import { Authenticated, AuthLoading, Unauthenticated, useQuery } from 'convex/react'
import { api } from 'convex/_generated/api'

export const Route = createFileRoute('/')({
  component: App,
    ssr: false,

})

// function AppB() {
//   return (
//     <div className="text-center">
//       <TopNavBarWithLogo />
//       <header className="min-h-screen flex flex-col items-center justify-center bg-[#282c34] text-white text-[calc(10px+2vmin)]">
//         <img
//           src={logo}
//           className="h-[40vmin] pointer-events-none animate-[spin_20s_linear_infinite]"
//           alt="logo"
//           />
//         
//         <Calendar />
//         <SignInScreen />
//       </header>
//     </div>
//   )
// }

function App() {
  return (
    <>
      <AuthLoading>
        <div>Loading...</div>
      </AuthLoading>
      <Unauthenticated>
        <SignIn />
      </Unauthenticated>
      <Authenticated>
        <Dashboard />
      </Authenticated>
    </>
  );
}

function Dashboard() {
  const user = useQuery(api.auth.getCurrentUser);
  return (
    <div style={{ padding: '20px' }}>
      <h1>¡Bienvenido, {user?.name}!</h1>
      <p>Sistema de Gestión de Cursos</p>
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }}>
        <Button asChild>
          <a href="/courses">Ver Cursos</a>
        </Button>
        <Button asChild>
          <a href="/course-detail">Detalle de Curso</a>
        </Button>
        <Button asChild>
          <a href="/lesson-viewer">Visor de Lecciones</a>
        </Button>
        <Button asChild>
          <a href="/student-dashboard">Dashboard Estudiante</a>
        </Button>
        <Button asChild>
          <a href="/edition-management">Gestión de Ediciones</a>
        </Button>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <Button onClick={() => authClient.signOut()}>Cerrar sesión</Button>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <Calendar />
      </div>
    </div>
  );
}

function SignIn() {
  const [showSignIn, setShowSignIn] = useState(true);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    if (showSignIn) {
      await authClient.signIn.email(
        {
          email: formData.get("email") as string,
          password: formData.get("password") as string,
        },
        {
          onError: (ctx) => {
            window.alert(ctx.error.message);
          },
        }
      );
    } else {
      await authClient.signUp.email(
        {
          name: formData.get("name") as string,
          email: formData.get("email") as string,
          password: formData.get("password") as string,
        },
        {
          onError: (ctx) => {
            window.alert(ctx.error.message);
          },
        }
      );
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        {!showSignIn && <input name="name" placeholder="Name" />}
        <input type="email" name="email" placeholder="Email" />
        <input type="password" name="password" placeholder="Password" />
        <button type="submit">{showSignIn ? "Sign in" : "Sign up"}</button>
      </form>
      <p>
        {showSignIn ? "Don't have an account? " : "Already have an account? "}
        <button onClick={() => setShowSignIn(!showSignIn)}>
          {showSignIn ? "Sign up" : "Sign in"}
        </button>
      </p>
    </>
  );
}