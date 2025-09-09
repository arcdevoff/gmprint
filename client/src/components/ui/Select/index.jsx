'use client';
import Select from 'react-select';
import styles from './MainSelect.module.scss';

const MainSelect = ({ value, onChange, options, floating = false, label = '' }) => {
  return (
    <div className={styles.root}>
      {floating && <label>{label}</label>}
      <Select
        options={options}
        value={value}
        onChange={onChange}
        styles={{
          indicatorSeparator: () => ({
            display: 'none',
          }),
          indicatorsContainer: () => ({
            position: 'relative',
            bottom: 7.5,
          }),
          control: (__, state) => ({
            padding: '18px 4px 0 4px',
            background: '#fff',
            height: 34,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            fontSize: 16,
            border: '1px solid',
            borderColor: state.isFocused ? '#00b67a' : '#B7B7B768',
            borderRadius: 8,
            color: '#353c41',
          }),
          menu: () => ({
            width: '100%',
            position: 'absolute',
            background: '#ffffff',
            border: '1px solid #B7B7B768',
            borderRadius: 8,
            marginTop: '0.5rem',
            zIndex: 100000,
          }),
          option: (__, state) => ({
            color: state.isFocused ? '#ffffff' : '#353c41',
            background: state.isFocused ? '#00b67a' : '#ffffff',
            padding: 9,
            borderRadius: 5,
          }),
          singleValue: (baseStyles) => ({
            ...baseStyles,
            paddingBottom: 3,
          }),
        }}
      />
    </div>
  );
};

export default MainSelect;
