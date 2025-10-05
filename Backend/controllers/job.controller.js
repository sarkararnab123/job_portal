import {Job} from "../models/job.model.js"
//admin
export const postJob = async(req , res)=>{
    try{
        const {title , description , requirements , salary , location , experience , jobType , position , companyId} = req.body;
        const userId = req.id;

        if(!title || !description || !requirements || !salary|| !jobType || !experience ||!location||!position || !companyId){
            return res.status(400).json({
                message :"something is missing",
                success : false
            });
        }
        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(","),
            salary:Number(salary),
            location,
            jobType,
            experienceLevel : experience,
            position,
            company: companyId,
            created_by : userId.Id

        });
        return res.status(201).json({
            message:"New job created sucessfully",
            job,
            sucess : "true"
        })

    } catch(error){
        console.log(error)
    }
}
//student
export const getAllJobs = async(req,res) =>{
    try{
        const keyword = req.query.keyword || "";
        const query = {
            $or:[
                {title :{$regex : keyword , $option : "i"}},
                {description : {$regex : keyword , $option : "i"}}
            ]
        };
        const jobs = await Job.find(query).populate({
            path:"company"
        }).sort({createdAt : -1})
        if(!jobs){
            return res.status(404).json({
                message : "jobs not found",
                cuccess: false
            })
        }
        return res.status(200).json({
            jobs,
            sucess:true
        })

    } catch(error){
        console.log(error);
    }

}
//student
export const getJobbyId = async (req , res)=>{
    try{
        const jobId = req.params.id;
        const job = await Job.findById(jobId);
        if(!job){
            return res.status(404).json({
                message : "jobs not found",
                success : false
            })
        };
        return res.status(200).json({
            job,
            success:true
        })
    } catch(error){
        console.log(error)
    }
}

//admin kitne job create kra abhi tak

export const getAdminJobs = async(req,res)=>{
    try{
        const adminId = req.Id;
        const jobs = await Job.find({created_by:adminId})
        if(!jobs){
            return res.status(404).json({
                message : "jobs not found",
                success : false
            })

        }
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch(error){
        console.log(error)
    }
}

