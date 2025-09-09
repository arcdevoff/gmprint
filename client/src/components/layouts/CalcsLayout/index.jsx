import styles from './CalcsLayout.module.scss';

const CalcsLayout = ({ children }) => {
  return <div className={styles.root}>{children}</div>;
};

export default CalcsLayout;
