const {Client} = require('minio');
const dotenv = require('dotenv');
dotenv.config();

const MinioClient = new Client({
    port: process.env.MINIO_PORT,
    useSSL: false,
    endPoint: process.env.MINIO_ENDPOINT,
    accessKey: process.env.MINIO_ACCES_PASSWORD,
    secretKey: process.env.MINIO_SECRET_PASSWORD,
})

;(async()=>{
    const bucket = process.env.MINIO_BUCKET;
    const exists = await MinioClient.bucketExists(bucket);
    if (!exists) {
        await MinioClient.makeBucket(bucket)
    }
})();

module.exports = {MinioClient}