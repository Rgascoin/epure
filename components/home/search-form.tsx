import Form from "next/form";
import { Search } from "../icons";

/** The search field of the home page: it opens the list of recipes with its answers (/recettes?q=…). */
export function SearchForm() {
  return (
    <Form action="/recettes" role="search" className="group relative w-full max-w-xl">
      <label htmlFor="recherche-accueil" className="sr-only">
        Chercher une recette, un ingrédient
      </label>
      <Search
        size={22}
        className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-fg-3 transition-colors group-focus-within:text-fg"
      />
      <input
        id="recherche-accueil"
        name="q"
        type="search"
        required
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        placeholder="Poulet, chocolat, courgette…"
        className="h-15 w-full rounded-[16px] border-2 border-fg bg-elevated pr-30 pl-13 text-[1.0625rem] text-fg outline-none placeholder:text-fg-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="absolute inset-y-2 right-2 rounded-[11px] bg-fg px-4 text-[0.9375rem] font-semibold text-bg"
      >
        Chercher
      </button>
    </Form>
  );
}
