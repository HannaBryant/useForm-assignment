import React from 'react'
import { useForm } from 'react-hook-form'


export const SupabaseForm = () => {

    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data) => {

        const url = import.meta.env.VITE_SUPABASE_URL;
        const token = import.meta.env.VITE_SUPABASE_TOKEN;


        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'apikey': token
            },
            body: JSON.stringify(data)

        });

        reset();
};

return (
    
    <>
    <div className="container mt-5">
        <h2 className="text-center mb-4 text-light">Project Submission Portal</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">

                <div className="col-md-6">
                    <label className="form-label">Project Name: </label>
                    <input
                        className="form-control"
                        placeholder="Enter Project Name"
                        {...register("projectName", {
                            required: true,
                            minLength: 5
                        })}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Developer Email: </label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Userexample@email.com"
                        {...register("developerEmail", {
                            required: true,
                        })}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Priority Level: </label>
                    <select
                        className="form-select"
                        {...register("priorityLevel")}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Deployment Date: </label>
                    <input
                        type="date"
                        className="form-control"
                        {...register("deploymentDate", {
                            required: true
                        })}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Version Number: </label>
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Must be Greater Than 0"
                        {...register("versionNumber", {
                            min: 1
                        })}
                    />
                </div>

                <div className="col-md-6 d-flex align-items-center">
                    <div className="form-check mt-4">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            {...register("isPublic")}
                        />
                        <label className="form-check-label text-light">
                            Make Project Public?
                        </label>
                    </div>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Repository URL: </label>
                    <input
                        type="url"
                        className="form-control"
                        placeholder="Enter URL"
                        {...register("repositoryUrl", {
                            required: true
                        })}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Team Lead: </label>
                    <input
                        className="form-control"
                        placeholder="Enter Team Lead Name"
                        {...register("teamLead", {
                            required: true
                        })}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Budget Code: </label>
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Max 8 Characters"
                        {...register("budgetCode", {
                            maxLength: 8
                        })}
                    />
                </div>

                <div className="col-12">
                    <label className="form-label">Description: </label>
                    <textarea
                        rows="3"
                        className="form-control"
                        placeholder= "Briefly Describe (max 200 characters)"
                        {...register("description", {
                            maxLength: 200
                        })}
                    />
                </div>

            </div>

            <div className="text-center mt-4">
                <button type="submit" className="btn btn-primary px-4">
                    Submit Project
                </button>
            </div>

        </form>
    </div>
    
    </>
  )
}
