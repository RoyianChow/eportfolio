import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-6 py-8 text-center text-sm text-zinc-500">
      <p>
        © {new Date().getFullYear()} {profile.name}. Open source under the MIT
        License.
      </p>
    </footer>
  );
}
