export default function Signup(){
  async function handleSubmit(e){
    e.preventDefault()
    const form = e.target
    const name = form.name.value.trim()
    const email = form.email.value.trim()
    const password = form.password.value
    const confirm = form.confirm.value

    if (password !== confirm){
      return alert('Passwords do not match')
    }

    // TODO: replace with real signup request
    alert(`Signed up (demo): ${email}`)
    form.reset()
  }

  return (
    <main className="page">
      <div className="card" style={{maxWidth:480, margin:'0 auto', padding:'1rem'}}>
        <h2 className="mb-3">Create an account</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Full name</label>
            <input id="name" name="name" type="text" className="form-control" placeholder="Your name" required />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input id="email" name="email" type="email" className="form-control" placeholder="name@example.com" required />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input id="password" name="password" type="password" className="form-control" placeholder="Password" required minLength={6} />
          </div>

          <div className="mb-3">
            <label htmlFor="confirm" className="form-label">Confirm password</label>
            <input id="confirm" name="confirm" type="password" className="form-control" placeholder="Repeat password" required />
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <button type="submit" className="btn btn-primary">Sign up</button>
            <a href="/login" className="text-muted">Have an account? Sign in</a>
          </div>
        </form>
      </div>
    </main>
  )
}
