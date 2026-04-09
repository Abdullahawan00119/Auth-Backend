import mongoose from "mongoose";
export const connectDB = async () => {
    const URI = "mongodb://abdullahawan00119_db_user:Abdullah123@ac-lbvfkbx-shard-00-00.by7ry0v.mongodb.net:27017,ac-lbvfkbx-shard-00-01.by7ry0v.mongodb.net:27017,ac-lbvfkbx-shard-00-02.by7ry0v.mongodb.net:27017/?ssl=true&replicaSet=atlas-3uaiko-shard-0&authSource=admin&appName=Express"
    await mongoose.connect(URI).then(() => {
        console.log("DB connected");
    })
        .catch((err) => {
            console.log(err);
        })
}