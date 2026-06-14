const AlertCard = ({ message, type = 'info' }) => {
  const getColors = () => {
    switch (type) {
      case 'warning': return { bg: '#fff3cd', color: '#856404', border: '#ffeeba' };
      case 'danger': return { bg: '#f8d7da', color: '#721c24', border: '#f5c6cb' };
      case 'success': return { bg: '#d4edda', color: '#155724', border: '#c3e6cb' };
      default: return { bg: '#d1ecf1', color: '#0c5460', border: '#bee5eb' };
    }
  };

  const styles = getColors();

  return (
    <div style={{ padding: '1rem', marginBottom: '1rem', borderRadius: '4px', backgroundColor: styles.bg, color: styles.color, border: `1px solid ${styles.border}` }}>
      {message}
    </div>
  );
};

export default AlertCard;
