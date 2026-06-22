export function HeatScore({ score }: { score: number }) {
  const color =
    score >= 80
      ? 'text-red-500'
      : score >= 60
        ? 'text-orange-500'
        : score >= 30
          ? 'text-yellow-500'
          : 'text-green-500';

  return (
    <span className={`inline-flex items-center gap-1 text-sm font-medium ${color}`}>
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 23c-4.97 0-9-3.58-9-8 0-3.07 2.17-5.74 3.5-7.17a1 1 0 0 1 1.68.52c.3 1.24 1.1 2.38 2.14 3.07C10.73 8.96 11 6.36 11 4.24a1 1 0 0 1 1.59-.81C15.79 5.7 21 10.16 21 15c0 4.42-4.03 8-9 8z" />
      </svg>
      {score}
    </span>
  );
}
