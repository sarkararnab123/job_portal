import { Company } from "../models/company.model.js";

//admin creating a job 

export const registerCompany = async (req , res)=>{
    try{
        const {companyName} = req.body;
        if(!companyName){
            return res.status(400).json({
                message : "Company name is required",
                success:false

            })
        }
        let company = await Company.findOne({companyName:companyName});
        if(company){
            return res.status(400).json({
                message:"You cant register same company",
                success : false
            })
        };
        company = await Company.create({
            Companyname : companyName,
            userId : req.id

        });

        return res.status(201).json({
            message : "company registered sucessfully",
            company,
            success:true
        })

    } catch (error){
        console.log(error)
    }
}

export const getCompany = async (req , res)=>{
    try{
        const userId = req.id; //logged in user id
        const companies = await Company.find({userId});
        if(!companies){
            return res.status(400).json({
                message : "companies not found",
                success: false
            })
        }
        return res.status.json({
            comapnies,
            success:true
        })
    } catch{
        console.log(error)
    }
}

export const getCompanyById = async (req , res)=>{
    try{
        const companyId = req.params.id;  //When a recruiter creates a company, MongoDB generates an _id automatically so we are taking the companyID
        const company = await Company.findById(companyId);
        if(!company){
            return res.status(404).json({
                message:"company not found",
                success:false
            })
        }
        return res.status(200).json({
            company,
            success:true
        })

    } catch(error){
        console.log(error)
    }
}

export const updateCompany = async (req,res)=>{
    try{
        const {companyName,description,website,location} = req.body;
        const file = req.file;
        // idhar cloudnary

        const updateData = {companyName,description,website,location};
        const company = await Company.findByIdAndUpdate(req.params.id,updateData , {new:true});
        if (!company){
            return res.status(404).json({
                message : "company not found",
                success : false
            })
        }
        return res.status(200).json({
            message:"company information updated",
            success:true
        })

        } catch (error){
            console.log(error);

    }
}