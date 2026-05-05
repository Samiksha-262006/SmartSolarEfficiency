const KpiCard = ({ title, value, unit }) => {
  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', minWidth: '150px' }}>
      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem', color: '#555' }}>{title}</h3>
      <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>
        {value} <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>{unit}</span>
      </p>
    </div>
  );
};

export default KpiCard;
