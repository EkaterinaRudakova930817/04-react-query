import toast from "react-hot-toast";
import css from "./SearchBar.module.css";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleSearch = (formData: FormData) => {
    const query = String(formData.get("query") ?? "").trim();

    if (!query) {
      toast.error("Please enter a search query");
      return;
    }

    onSubmit(query);
  };

  return (
    <header className={css.header}>
      <form action={handleSearch} className={css.form}>
        <input
          className={css.input}
          type="text"
          name="query"
          placeholder="Search movies..."
        />
        <button className={css.button} type="submit">
          Search
        </button>
      </form>
    </header>
  );
}
