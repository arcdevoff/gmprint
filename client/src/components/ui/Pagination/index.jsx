import styles from './Pagination.module.scss';

const Pagination = ({ pages, page, setPage }) => {
  return (
    <div className={styles.root}>
      {page > 1 && pages != 1 && <button onClick={() => setPage(page - 1)}>👈</button>}

      <span className={styles.pages}>
        {pages} - {page}
      </span>

      {pages > page && <button onClick={() => setPage(page + 1)}>👉</button>}
    </div>
  );
};

export default Pagination;
