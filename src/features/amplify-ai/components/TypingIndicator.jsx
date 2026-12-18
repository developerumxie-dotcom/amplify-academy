import React from 'react';
import { getAssetUrl } from '../../../utils/assetUrl';
import styles from '../styles/ChatMessages.module.css';

export default function TypingIndicator({ avatarImage }) {
  return (
    <div className={styles.typingRow}>
      <div className={styles.avatarMini}>
        <img src={avatarImage || getAssetUrl('models/poses/THINKING.jpg')} alt="Thinking..." />
      </div>
      <div className={styles.typingBubble}>
        <span className={styles.typingDot} />
        <span className={styles.typingDot} />
        <span className={styles.typingDot} />
      </div>
    </div>
  );
}
