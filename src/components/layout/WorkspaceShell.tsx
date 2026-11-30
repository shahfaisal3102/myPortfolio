import type {ReactNode} from 'react';
import styles from './WorkspaceShell.module.scss';

interface WorkspaceShellProps {
  sidebar: ReactNode;
  children: ReactNode;
}

export function WorkspaceShell({sidebar, children}: WorkspaceShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.sidebarCol}>{sidebar}</div>
      <main className={styles.mainCol}>{children}</main>
    </div>
  );
}
