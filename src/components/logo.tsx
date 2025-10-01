import { FileCode2 } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Back to home">
      <FileCode2 className="h-8 w-8 text-primary" />
      <h1 className="text-xl font-bold text-primary">CodeQuest: HTML</h1>
    </Link>
  );
}
