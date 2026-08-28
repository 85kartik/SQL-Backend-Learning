const Exprense = require("../modules/expenseModel")

const createExpense = async (req,res) =>{
	try{
		const {title, amount ,category ,description ,date} = req.body
		if(!title){
			return res.status(404).send({
				success:false,
				message:"Enter Title"
			})
		}
		if(!amount){
			return res.status(404).send({
				success:false,
				message:"Enter Amount"
			})
		}
		if(!category){
			return res.status(404).send({
				success:false,
				message:"Enter category"
			})
		}
		if(!description){
			return res.status(404).send({
				success:false,
				message:"Enter description"
			})
		}
		if(!date){
			return res.status(404).send({
				success:false,
				message:"Enter date"
			})
		}
		const createExpense = await Exprense.create({
			title, amount ,category ,description ,date
		})
		res.staus(201).send({
			success:true,
			message:"Expense created",
			createExpense
		})
	}catch(error){
		console.log(error)
		return res.staus(500).send({
			success:false,
			message:"Error in creating Expense"
		})
	}
}
const getExpense = async (req,res) =>{
	try {
		const { exprenseID } = req.params;
		if(!exprenseID){
			return res.status(400).send({
				success:false,
				message:"Enter Expense ID"
			})
		}
		const expenseCheck = await Exprense.findById(exprenseID)
		if(!expenseCheck){
			return res.status(404).send({
				success:false,
				message:"Expense Id not match"
			})
		}
		res.status(200).send({
			success:false,
			message:"Expense Data found",
			expenseCheck
		})
	} catch (error) {
		console.log(error)
		return res.status(500).send({
			success:false,
			message:"Error to get expense",
		})
	}
}
//DELETE /api/expenses/:id

const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).send({
                success: false,
                message: "Enter Expense ID"
            });
        }
        const checkId = await Exprense.findByIdAndDelete(id);
        if (!checkId) {
            return res.status(404).send({
                success: false,
                message: "Expense ID not found"
            });
        }
        res.status(200).send({
            success: true,
            message: "Expense Deleted"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: "Error in deleting Expense"
        });
    }
};

//PUT    /api/expenses/:id

const editExpense = async (req, res) => {
    try {
        // title amount category description date
        const {
            title,
            amount,
            category,
            description,
            date
        } = req.body;

        const expenseID = await Exprense.findById(req.params.id);

        if (!expenseID) {
            return res.status(404).send({
                success: false,
                message: "Expense ID not found"
            });
        }

        const updateExpense = await Exprense.findByIdAndUpdate(
            req.params.id,
            {
                title: title || expenseID.title,
                amount: amount || expenseID.amount,
                category: category || expenseID.category,
                description: description || expenseID.description,
                date: date || expenseID.date
            },
            {
                new: true
            }
        );

        res.status(200).send({
            success: true,
            message: "Expense Updated Successfully",
            updateExpense
        });

    } catch (error) {
        console.log(error);

        return res.status(500).send({
            success: false,
            message: "Error in edit Expense"
        });
    }
};

module.exports = {createExpense,getExpense,deleteExpense,editExpense}