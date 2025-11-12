import { ThemeToggle } from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="p-6 flex items-center gap-4">
      <span>Click to toggle theme:</span>
      <ThemeToggle />
    </div>
  );
}
