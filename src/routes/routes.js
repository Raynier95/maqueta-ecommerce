import { Router } from "express";

const router = Router()

router.get('/',(req,res)=>{
    res.status(200).sendFile(process.cwd() + `/public/view/index.html`)
})

export default router