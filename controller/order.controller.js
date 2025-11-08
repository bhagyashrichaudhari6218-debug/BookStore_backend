import Order from "../model/order.model.js";
import Book from "../model/book.model.js";
import User from "../model/user.model.js"; 

export const placeOrder = async(req, res)=>{
    try {
        const userId=req.user.id;
        const {books}=req.body;
        console.log(req.body);

        if(!books?.length){
            return res.status(400).json({message: "No  books provided!!"})
        }
        
        let totalPrice = 0;
        const orderedBooks = []
        for(const {bookId, quantity=1} of books){
            const book = await Book.findById(bookId);
            
            if(!books){
                return res.status(404).json({message: "Book not found!!"})
            }
             if(book.stock < quantity){
                return res.status(400).json({message: "out of stock!!"})
            }
            totalPrice+=book.price*quantity;
            orderedBooks.push(book._id)

           
            book.stock-=quantity;
            await book.save()
        }

        const order = await Order.create({
            user: userId,
            book:orderedBooks,
            totalPrice,
            status: "placed"
        })
        
        await User.findByIdAndUpdate(userId, {$push:{orders:order._id}})
        res.status(201).json({
            success: true, 
            message: "Order Placrd",
            order 
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal Server Error"
        })
        
    }
}
export const getOrderHistory = async (req, res) => {
  try {
    const userId = req.user.id;


    const orders = await Order.find({ user: userId })
      .populate("book", "title author price imageUrl")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    console.error("Get order history error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const login = async (req, res) => {
try {
const { email, password } = req.body;
if (!email || !password) {
return res.status(400).json({ message: "Email and password are required" });
}
const user = await User.findOne({ email }).select("+password");
if (!user) {
return res.status(401).json({ message: "Invalid email or password" });
}
const isPasswordCorrect = await user.matchPassword(password);
if (!isPasswordCorrect) {
return res.status(401).json({ message: "Invalid email or password" });
}
const token = generateToken(user._id, user.role);
res.status(200).json({
success: true,
message: "Login successful",
token,
user: {
id: user._id,
username: user.username,
email: user.email,
role: user.role,
},
});
} catch (error) {
console.error("Login Error:", error);
res.status(500).json({ message: "Internal Server Error" });
}
};