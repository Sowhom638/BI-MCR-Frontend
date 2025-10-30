import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Header from './components/Header'
import useFetch from '../useFetch'
import { Link } from 'react-router-dom'

function App() {
  const [search, setSearch] = useState('')
  const { data, loading, error } = useFetch(`${import.meta.env.VITE_BACKEND_URL}/jobs`);
  let filteredJob = [];
  if(data && data?.jobs?.length > 0){
    filteredJob = search === '' ? data?.jobs : data?.jobs?.filter((job)=> job.title.toLowerCase().includes(search.toLowerCase()))
  }

  async function handleDelete(id) {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/jobs/${id}`, {
        method: "DELETE"
      })
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        window.location.reload();

      } else {
        const errData = await response.json();
        throw new Error(errData.message || "Error while deleting");

      }
    } catch (error) {
      console.log(error);

    }
  }

  return (
    <>
      <Header />
      <main className="container mt-3">
        <div className="row">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search by job title..."
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
            />
          </div>
        </div>
      </main>

      {/* All Jobs Section */}
      <div className="container mt-4">
        <h2>All Jobs</h2>
        <div className="row">
          {filteredJob?.length > 0 ? filteredJob?.map((job) => (
            <div className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border rounded">
                <div className="card-body">
                  <h5 className="card-title">{job.title}</h5>
                  <p className="card-text">
                    <strong>Company name:</strong> {job.company}
                  </p>
                  <p className="card-text">
                    <strong>Location:</strong> {job.location}
                  </p>
                  <p className="card-text">
                    <strong>Job Type:</strong> {job.jobType}
                  </p>
                  <div className="row d-flex gap-2 mx-1">
                    <Link className="btn btn-primary col-md-6 text-decoration-none" to={`/${job._id}`}>
                      See Details
                    </Link>
                    <button className="btn btn-danger col-md-4" onClick={() => handleDelete(job._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )) : (
            <div>
              {loading && <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>}
              {error ? <p>{error}</p> : <p>No jobs found</p> }
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App
