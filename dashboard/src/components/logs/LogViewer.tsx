export default function LogViewer() {
  return (
    <div className="ui-panel flex flex-col gap-3">
      <div className="ui-page-kicker">Nhật ký hệ thống</div>
      <div className="font-semibold text-xl" style={{ color: 'var(--text)' }}>
        Nhật ký
      </div>
      <div className="text-sm" style={{ color: 'var(--muted)' }}>
        Bản dựng dashboard này chưa nối luồng log thời gian thực. Hãy dùng trang trạng thái worker API và các màn hình có websocket để theo dõi sức khỏe pipeline hiện tại.
      </div>
    </div>
  )
}
