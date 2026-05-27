import express from 'express';
import mongoose from 'mongoose';
import CampGround from '../models/campground.js';
import cities from './cities.js';
import { descriptors, places } from './seedHelpers.js'

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp');

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
    console.log('Database connected');
})

const samples = (array) => array[Math.floor(Math.random()*array.length)];

const seedDB = async() => {
    await CampGround.deleteMany({});
    for(let i=0; i<50; i++) {
        const random1000 = Math.floor(Math.random()*1000)
        const camp = new CampGround({
            location: `${cities[random1000].city}, ${cities[random1000].state} `,
            tittle: `${samples(descriptors)} ${samples(places)}`
        })
        await camp.save(); 
    }
}

seedDB().then(
    ()=> mongoose.connection.close()
)  