import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useState } from "react";

function PostNewJob() {
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        jobType: '',
        jobDescription: '',
        jobQualification: '',
    });
    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'salary')
            setFormData((prev) => ({ ...prev, [name]: parseInt(value) }));
        else setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to create job");

      const data = await response.json();
      console.log("Success:", data);
      alert("job created successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error creating job.", err);
    }
    };
    return (
        <>
            <Header />
            <div className="container mt-4">
                <h2>Post a Job</h2>

                <form onSubmit={handleSubmit}>
                    {/* Job Title */}
                    <div className="mb-3">
                        <label htmlFor="jobTitle" className="form-label">
                            Job Title:
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="jobTitle"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter job title"
                            required
                        />
                    </div>

                    {/* Company Name */}
                    <div className="mb-3">
                        <label htmlFor="companyName" className="form-label">
                            Company Name:
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="companyName"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Enter company name"
                            required
                        />
                    </div>

                    {/* Location */}
                    <div className="mb-3">
                        <label htmlFor="location" className="form-label">
                            Location:
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="Enter location (e.g., San Francisco, CA)"
                            required
                        />
                    </div>

                    {/* Salary */}
                    <div className="mb-3">
                        <label htmlFor="salary" className="form-label">
                            Salary:
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="salary"
                            name="salary"
                            value={formData.salary}
                            onChange={handleChange}
                            placeholder="Enter exact salary"
                            required
                        />
                    </div>

                    {/* Job Type */}
                    <div className="mb-3">
                        <label htmlFor="jobType" className="form-label">
                            Job Type:
                        </label>
                        <select
                            type="text"
                            className="form-control"
                            id="jobType"
                            name="jobType"
                            value={formData.jobType}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>--Select Job Type--</option>
                            <option value="Full-time (On-site)">Full-time (On-site)</option>
                            <option value="Part-time (On-site)">Part-time (On-site)</option>
                            <option value="Full-time (Remote)">Full-time (Remote)</option>
                            <option value="Part-time (Remote)">Part-time (Remote)</option>
                        </select>
                    </div>

                    {/* Job Description */}
                    <div className="mb-3">
                        <label htmlFor="jobDescription" className="form-label">
                            Job Description:
                        </label>
                        <textarea
                            className="form-control"
                            id="jobDescription"
                            name="jobDescription"
                            rows="4"
                            value={formData.jobDescription}
                            onChange={handleChange}
                            placeholder="Describe the job responsibilities and expectations..."
                            required
                        ></textarea>
                    </div>

                    {/* Job Qualifications */}
                    <div className="mb-3">
                        <label htmlFor="jobQualifications" className="form-label">
                            Job Qualifications:
                        </label>
                        <textarea
                            className="form-control"
                            id="jobQualifications"
                            name="jobQualification"
                            rows="4"
                            value={formData.jobQualification}
                            onChange={handleChange}app
                            placeholder="Enter skill requirement. Distinguish between different skills by ';'. e.g.- Experience in first skill; Experience in second skill; Experience in third skill"
                            required
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="btn btn-primary">
                        Post Job
                    </button>
                </form>
            </div>
        </>
    );
}

export default PostNewJob;