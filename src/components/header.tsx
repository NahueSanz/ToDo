// components/layout/Header.tsx

export const Header = () => {
  return (
    <header className="flex items-center justify-between border-b px-4 py-2 bg-background">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-lg tracking-tight">Task Vault</span>
      </div>
      <div>{/* Future: User profile, theme switch, etc */}</div>
    </header>
  );
};
