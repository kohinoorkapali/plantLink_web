export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-[calc(100dvh-65px)] md:grid-cols-[45%_1fr]">
      {/* Photo column: public/plants.jpg, green until you add it */}
      <div className="hidden bg-leaf-deep bg-cover bg-center md:block" style={{ backgroundImage: "url('/plants.jpg')" }} />
      <main className="flex justify-center px-6 py-6">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
