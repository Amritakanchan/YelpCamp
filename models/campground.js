import mongoose from 'mongoose';


const Schema = mongoose.Schema; // short for mongoose.Schema

const CampGroundSchema = Schema ({
    tittle : String,
    price : String,
    description : String,
    location : String
})                     

export default mongoose.model('CampGround', CampGroundSchema);
