const express = require('express');
const dotenv = require('dotenv');
const multer = require('multer');
const { MinioClient } = require('../config/minio.js');
dotenv.config();

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
const bucket = process.env.MINIO_BUCKET;

router.post("/upload", upload.single("file"), async (req, res) =>{
    const file = req.file;
    if (file) {
        const fileName = Date.now() + "_" + file.originalname;
        await MinioClient.putObject(bucket, fileName, file.buffer);
    }
})

router.get("/download/:filename", async(req, res) =>{
    const {filename} = req.file;
    if (file) {
        const str = await MinioClient.getObject(bucket, filename);
        res.attachment(filename);
        str.pipe(res);
    }
});

module.exports = router;