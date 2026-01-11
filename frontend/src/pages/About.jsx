export default function About(){
  return (
    <main className="page">
      <h2>About</h2>
      <p>This is a small demo app to merge PDF files in the browser.</p>
      <div id="carouselExample" className="carousel slide" >
  <div className="carousel-inner"   style={{ height: "400px" }}>
    <div className="carousel-item active">
      <img src="https://images.unsplash.com/photo-1763888709584-9f3161bd4f14?q=80&w=2075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="d-block w-100 carousel-img" alt="..."    style={{ objectFit: "contain" }} />
    </div>
    <div className="carousel-item" >
      <img src="https://images.unsplash.com/photo-1767795197651-cdedb2782599?q=80&w=1145&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="d-block w-100 carousel-img" alt="..."  style={{ objectFit: "contain" }} />
    </div>
    <div className="carousel-item">
      <img src="https://images.unsplash.com/photo-1765211003784-a82564cb8d3d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxN3x8fGVufDB8fHx8fA%3D%3D" className="d-block w-100 carousel-img" alt="..." style={{ objectFit: "contain" }}/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </main>
  )
}
