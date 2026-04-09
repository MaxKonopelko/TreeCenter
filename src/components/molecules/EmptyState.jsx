import { tokens as t } from '../../tokens';
import { Button }       from '../atoms/Button';

/**
 * EmptyState — shown when a list/grid has no items.
 */
export function EmptyState({ icon = '🌱', title = 'Nothing here yet', message, action, actionLabel }) {
  return (
    <div style={{
      textAlign:    'center',
      padding:      `${t.space[16]}px ${t.space[8]}px`,
      background:   t.color.white,
      borderRadius: t.radius.xl,
      border:       `1px solid ${t.color.border}`,
    }}>
      <div style={{ fontSize: 52, marginBottom: t.space[4] }}>{icon}</div>
      <h3 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['3xl'], color: t.color.dark, margin: `0 0 ${t.space[3]}px` }}>
        {title}
      </h3>
      {message && <p style={{ color: t.color.gray, fontSize: t.fontSize.md, margin: `0 0 ${t.space[6]}px` }}>{message}</p>}
      {action && <Button variant="primary" size="lg" onClick={action}>{actionLabel || 'Browse Plants'}</Button>}
    </div>
  );
}

export default EmptyState;
