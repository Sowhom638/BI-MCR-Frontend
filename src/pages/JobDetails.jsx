import { useParams } from "react-router-dom";
import Header from "../components/Header";
import useFetch from "../../useFetch";

function JobDetails() {
    const { id } = useParams();
    const { data, loading, error } = useFetch(`${import.meta.env.VITE_BACKEND_URL}/jobs/${id}`);
    return (
        <>
            <Header />
            <main className="container mt-3">
            {data && data?.job ? (<div>
                <h1>{data?.job?.title}</h1>
                <div className="card">
                    <div className="card-body">
                        <p className="card-text"><strong>Company Name:</strong> {data?.job?.company}</p>
                        <p className="card-text"><strong>Location:</strong> {data?.job?.location}</p>
                        <p className="card-text"><strong>Salary:</strong> {data?.job?.salary}</p>
                        <p className="card-text"><strong>Job Type:</strong> {data?.job?.jobType}</p>
                        <p className="card-text"><strong>Description:</strong> {data?.job?.jobDescription}</p>
                        <div className="card-text"><strong>Qualifications:</strong><br/> 
                        <ol>
                        {data?.job?.jobQualification.split(";").map(q=>(
                            <li>{q}</li>
                        ))}
                        </ol></div>
                    </div>
                </div>
            </div>) : (
                <div>
                    {loading && <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>}
                    {error && <p>{error}</p>}
                </div>
            )}
            </main>
        </>
    );
}

export default JobDetails;