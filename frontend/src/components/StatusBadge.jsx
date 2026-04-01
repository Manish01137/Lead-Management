const config = {
  New: {
    dot: 'bg-sky-400',
    cls: 'bg-sky-400/10 text-sky-400 border border-sky-400/20',
  },
  Contacted: {
    dot: 'bg-amber-400',
    cls: 'bg-amber-400/10 text-amber-400 border border-amber-400/20',
  },
  Closed: {
    dot: 'bg-brand-400',
    cls: 'bg-brand-400/10 text-brand-400 border border-brand-400/20',
  },
};

const StatusBadge = ({ status }) => {
  const c = config[status] || config.New;
  return (
    <span className={`status-badge ${c.cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} animate-pulse`} />
      {status}
    </span>
  );
};

export default StatusBadge;
