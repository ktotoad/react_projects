import styles from './SearchInput.module.css';

const SearchInput = ({ value, onChange }) => {
  return (
    <input
      id="search"
      className={styles.input}
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Введите название товара..."
    />
  );
};

export default SearchInput;