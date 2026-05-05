const ChartCard = ({ title, children }) => {
  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '1rem' }}>
      <h3 style={{ margin: '0 0 1rem 0' }}>{title}</h3>
      <div style={{ minHeight: '200px', background: '#f9f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {children || <p>Chart goes here</p>}
      </div>
    </div>
  );
};

export default ChartCard;
