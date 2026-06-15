const PageLoader = () => (
  <div className="page-loader">
    <div className="loader-logo">
      Jadhav <span>Builders</span>
    </div>
    <div className="loader-bar">
      <div className="loader-bar-fill" />
    </div>
    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
      Loading...
    </div>
  </div>
)

export default PageLoader
