export function EmptyState({ message, icon = '🔍' }: { message: string; icon?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-5xl mb-4">{icon}</span>
      <p className="text-muted-foreground text-lg">{message}</p>
    </div>
  );
}
