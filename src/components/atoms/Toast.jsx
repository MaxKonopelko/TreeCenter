import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { tokens as t } from '../../tokens';

const COLORS = {
  success: { bg: '#1e5c34', icon: '✓' },
  error:   { bg: t.color.red, icon: '✕' },
  info:    { bg: t.color.navy, icon: 'ℹ' },
};

function ToastItem({ toast, onRemove }) {
  const c = COLORS[toast.type] || COLORS.info;
  return (
    <div
      onClick={() => onRemove(toast.id)}
      style={{
        display:       'flex',
        alignItems:    'center',
        gap:           10,
        background:    c.bg,
        color:         '#fff',
        padding:       '12px 18px',
        borderRadius:  t.radius.lg,
        boxShadow:     t.shadow.lg,
        fontSize:      t.fontSize.base,
        fontWeight:    t.fontWeight.medium,
        cursor:        'pointer',
        minWidth:      260,
        maxWidth:      360,
        animation:     'slideIn 0.3s ease',
        userSelect:    'none',
      }}
    >
      <span style={{ fontSize: 16, fontWeight: t.fontWeight.bold }}>{c.icon}</span>
      {toast.message}
    </div>
  );
}

/**
 * ToastContainer — fixed overlay, renders all active toasts.
 * Place once inside Layout.
 */
export function ToastContainer() {
  const { toasts, removeToast } = useContext(AppContext);
  if (!toasts.length) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom:   24,
      right:    24,
      zIndex:   t.z.toast,
      display:  'flex',
      flexDirection: 'column',
      gap:      8,
    }}>
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemove={removeToast}/>
      ))}
    </div>
  );
}

export default ToastContainer;
