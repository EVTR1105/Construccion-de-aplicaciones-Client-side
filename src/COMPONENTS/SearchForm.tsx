import "../CSS/SearchForm.css";
type SearchFormProps = {
  value: string;
  onSearch: (value: string) => void;
};

export const SearchForm = ({ value, onSearch }: SearchFormProps) => {
  const handlesudmit = (e) => {
    e.preventDefault();
    onSearch?.(e.target.elements.Search.value);
  };

  return (
    <form className="btnform" onSubmit={handlesudmit}>
      <input name="Search" type="search" />
      <button className="btn" type="submit"></button>
    </form>
  );
};
