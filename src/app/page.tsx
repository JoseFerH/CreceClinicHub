import { LoginForm } from '@/components/auth/login-form';
import { BrainCircuit } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex items-center justify-center rounded-full bg-primary/10 p-4 text-primary">
            <BrainCircuit className="h-12 w-12" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            Centro Clínico Crece
          </h1>
          <p className="text-muted-foreground">
            Sistema de gestión interna para la Clínica de Psicología Crece
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
