const express = require("express");
const router = express.Router();

let students = require("../data/students");


// GET all students

router.get("/",(req,res)=>{
res.json(students);
});


// GET student by id

router.get("/:id",(req,res)=>{

const student = students.find(s => s.id == req.params.id);

if(!student){
return res.status(404).json({
message:"Student not found"
});
}

res.json(student);

});


// POST new student

router.post("/",(req,res)=>{

const {name,course} = req.body;

if(!name || !course){
return res.status(400).json({
message:"Name and course required"
});
}

const newStudent = {
id: students.length + 1,
name,
course
};

students.push(newStudent);

res.status(201).json({
message:"Student added",
student:newStudent
});

});


// DELETE student

router.delete("/:id",(req,res)=>{

const id = parseInt(req.params.id);

students = students.filter(student => student.id !== id);

res.json({
message:"Student deleted"
});

});

module.exports = router;