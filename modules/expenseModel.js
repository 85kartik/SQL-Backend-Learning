// title amount category description date

const mongoose = require("mongoose")

const exprenseSchema = new mongoose.Schema({
	title:{
		type:String,
		required:[true, "Enter Title"]
	},
	amount:{
		type:Number,
		required:[true,"Enter Amount"]
	},
	category:{
		type:String,
		required:[true,"Enter Category"]
	},
	description:{
		type:Array,
		required:[true, "Enter description"]
	},
	date:{
		type:Date,
		required:[true,"Enter Date"]
	},
},{timeStamp:true}
);

module.exports = mongoose.model("Exprense",exprenseSchema)