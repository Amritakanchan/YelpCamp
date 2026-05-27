import express from 'express';
import mongoose from 'mongoose';
import CampGround from './models/campground.js';
import methodOverride from 'method-override';

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp');

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
    console.log('Database connected');
})

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({extended: true}));

app.use(methodOverride('_method'));

app.use(express.json());

app.get('/', (req, res) => {
 res.render('home.ejs')
});

app.get('/campgrounds', async(req, res) => {
const campground = await CampGround.find({});
res.render('campgrounds/index',{campground});
});

app.get('/campgrounds/new', (req, res) => {
res.render('campgrounds/new');
});

app.post('/campgrounds', async(req, res) => {
const newCamp = new CampGround(req.body.campground);
await newCamp.save();
res.redirect(`/campgrounds/${newCamp._id}`)
});

app.get('/campgrounds/:id', async(req, res) => {
const campground = await CampGround.findById(req.params.id);
res.render('campgrounds/show', {campground});
});

app.get('/campgrounds/:id/edit', async(req, res) => {
    const campground = await CampGround.findById(req.params.id);
    res.render('campgrounds/edit', {campground});
});

app.put('/campgrounds/:id', async(req, res) => {
    const id = req.params.id;
    const campground = await CampGround.findByIdAndUpdate(id, {...req.body.campground});
    res.redirect(`/campgrounds/${id}`);
});

app.delete('/campgrounds/:id', async(req, res)=> {
    const id = req.params.id;
    const info = await CampGround.findByIdAndDelete(id);
    console.log(info);
    res.redirect('/campgrounds');
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');  
});


