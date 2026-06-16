import Hotel from "../Models/Hotel.js";
import {v2 as cloudinary } from "cloudinary"
import Room from "../Models/Room.js"

//  API to create a new room for a hotel
export const createRoom = async (req , res)=>{
    try {
        const {roomType , pricePerNight , amenities } = req.body;
        console.log("req.user:", req.user);
        console.log("req.user._id:", req.user._id);
       const hotel = await Hotel.findOne({ owner: req.user._id });
       console.log("hotel found:", hotel);
       console.log("req.files:", req.files);
        console.log("req.body:", req.body);

        if(!hotel) return res.json({success : false , message : "Hotel not found for the owner"});

        // upload images to cloudinary and get the urls
        const uploadImages = req.files.map(async (file) =>{
           const response =  await cloudinary.uploader.upload(file.path);
            return response.secure_url

        })

         const images = await Promise.all(uploadImages)
         await Room.create({
            hotel : hotel._id,
            roomType,
            pricePerNight : +pricePerNight,
            amenities: JSON.parse(amenities),
            images
         });

         res.json({success : true , message : " Room created successfully"})
    } catch (error) {
        res.json({success : false , message : error.message})
    }
}

// API to get all rooms
export const getRooms = async (req , res)=>{
    try {
        const rooms =   await Room.find({isAvailable : true}).populate({
            path : 'hotel',
            populate :{
                path : 'owner',
                select : 'image'
            }
        }).sort({createdAt : -1})
        res.json({success : true , rooms})
    } catch (error) {
        res.json({success : false , message : error.message})
    }
}

 
// API to get all rooms for a specific hotel 
export const getOwnerRooms = async (req , res)=>{
    try {
        const hotelData = await Hotel.findOne({ owner: req.user._id });
        const rooms = await Room.find({hotel : hotelData._id.toString()}).populate("hotel");
        res.json({success : true , rooms})
    } catch (error) {
        res.json({success :false , message :error.message})
    }
}
 

// API to toggle the availability of a room
export const toggleRoomAvailability = async (req , res)=>{
    try {
        const {roomId} = req.body;
        const roomData = await Room.findById(roomId);
        roomData.isAvailable = !roomData.isAvailable;
        await roomData.save()
        res.json({success : true , message : " Room availability updated"})
    } catch (error) {
        res.json({success : false , message : error.message});
    }
}