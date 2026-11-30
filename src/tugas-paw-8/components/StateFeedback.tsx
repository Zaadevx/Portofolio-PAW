interface StateFeedbackProps {
  type: 'loading' | 'error' | 'empty';
  message: string;
}

export function StateFeedback({ type, message }: StateFeedbackProps) {
  return (
    <div className={`state-box ${type === 'error' ? 'error' : ''}`} role="status">
      <p>
        <strong>
          {type === 'loading'
            ? 'Memuat data dari server...'
            : type === 'error'
            ? 'Terjadi Kesalahan'
            : 'Data Tidak Ditemukan'}
        </strong>
      </p>
      <p style={{ marginTop: '0.35rem' }}>{message}</p>
    </div>
  );
}