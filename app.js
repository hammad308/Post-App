const express = require('express');
const app = express();
const path = require("path");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require("cookie-parser");

const userModel = require("./models/user");
const postModel = require("./models/post");
const upload =require("./config/multerconfig");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());


app.get("/", (req, res) => {
    res.render('index');
});
app.get("/register",(req,res)=>{
    res.render("register");
})
app.get("/login", (req, res) => {
    res.render('login');
});
app.post("/register", async (req, res) => {
    const { name, username, email, age, password } = req.body;
    let user = await userModel.findOne({ email });
    if (user) return res.status(500).send("You have already an account");

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            let user = await userModel.create({
                name,
                email,
                age,
                password: hash,
                username
            });
            const token = jwt.sign({ email: email, userId: user._id }, "secretkey");
            res.cookie("token", token);
            res.redirect("/profile");
        });
    });

});
app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    let user = await userModel.findOne({ email });
    if (!user) return res.status(500).send("You have no account");

    bcrypt.compare(password, user.password, (err, result) => {
        if (result) {
            const token = jwt.sign({ email: email, userId: user._id }, "secretkey");
            res.cookie("token", token);
            res.redirect("/profile");
        }
        else {
            res.status(200).send("Email or Password Wrong");
        }

    });

});
app.get("/logout", (req, res) => {
    res.cookie("token", "");
    res.redirect("/login");
});

app.post("/post", isLoggedIn, async (req, res) => {
    const user = await userModel.findOne({ email: req.user.email });
    const { content } = req.body;
    let post = await postModel.create({
        user: user._id,
        content
    });
    user.posts.push(post._id);
    await user.save();
    res.redirect("/profile");
});

app.get("/profile", isLoggedIn, async (req, res) => {
    const user = await userModel.findOne({ email: req.user.email }).populate("posts");
    res.render("profile", { user });
});
app.get("/profile/upload", isLoggedIn,  async (req, res) => {
    const user = await userModel.findOne({ email: req.user.email });
    res.render("profileUpload", { user });
});
app.post("/upload", upload.single('image'), isLoggedIn , async (req, res) => {
    const user= await userModel.findOne({email:req.user.email});
    user.profilepic= req.file.filename;
    await user.save();
    res.redirect("/profile");
});
app.get("/like/:id", isLoggedIn, async (req, res) => {
    const post = await postModel.findOne({ _id: req.params.id }).populate("user");
    if(post.likes.indexOf(req.user.userId)===-1){
        post.likes.push(req.user.userId);
    }
    else{
        post.likes.splice(req.user.userId,1);
    }
    await post.save();
    res.redirect("/profile");
});
app.get("/edit/:id", isLoggedIn, async (req, res) => {
    const post = await postModel.findOne({ _id: req.params.id });
    
    res.render("edit", { post });
});
app.post("/edit/:id", isLoggedIn, async (req, res) => {
    await postModel.findOneAndUpdate({_id:req.params.id}, {content:req.body.content});
    res.redirect("/profile");
});

function isLoggedIn(req, res, next) {
    if (!req.cookies.token) {
        res.redirect("/login");
    }
    else {
        if (req.cookies.token === "") {
            res.send("You must be logged in");
        }
        else {
            let data = jwt.verify(req.cookies.token, "secretkey");
            req.user = data;
        }
            next();
    }
}

app.listen(3000, () => {
    console.log("Server is runnning at port 3000");
});