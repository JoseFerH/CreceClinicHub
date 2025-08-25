import TopNav from "@/components/layout/top-nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="flex-1 bg-background p-4 pt-20 md:p-8 md:pt-24">
        {children}
      </main>
    </div>
  );
}
