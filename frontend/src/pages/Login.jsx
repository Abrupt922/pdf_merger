export default function Login(){
  return (
    <main className="page">
      <div className="card" style={{maxWidth:480, margin:'0 auto', padding:'1rem'}}>
        <h2 className="mb-3">Sign in to your account</h2>

        <form onSubmit={(e)=>{e.preventDefault(); alert('Submitted (demo)')}}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input id="email" type="email" className="form-control" placeholder="name@example.com" required />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input id="password" type="password" className="form-control" placeholder="Password" required />
          </div>

          <div className="mb-3 form-check">
            <input id="remember" type="checkbox" className="form-check-input" />
            <label className="form-check-label" htmlFor="remember">Remember me</label>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <button type="submit" className="btn btn-primary">Sign in</button>
            <a href="#" className="text-muted">Forgot password?</a>
          </div>
        </form>
      </div>
    </main>
  )
}
