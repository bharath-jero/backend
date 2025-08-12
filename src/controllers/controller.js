import note from "../schemas/db.js";

const getAllNotes = async (req, res) => {
  try {
    const notes = await note.find();
    res.status(200)
    res.send({message:"fetched ",notes})
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

export default getAllNotes;

export  const  createNote = async(req,res)=>{
  try{const notes=await note.create(req.body);
    res.status(201).send({message:"created successfully", notes})}

    catch(err){

      res.status(401).send({message:"notcreated",err})
    }

    
}

export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedNote = await note.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedNote) {
      return res.status(404).send({ message: "Note not found" });
    }

    res.status(200).send({
      message: "Updated successfully",
      data: updatedNote
    });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

export const deleteNote = async (req,res)=>{

  try {
      const {id} =req.params;
      const suc=await note.findByIdAndDelete(id,req.body,{new :true});
      res.status(200).send({message:"deldeted suces",suc});

  }
  catch(err){
    res.status(404).send({message:"not found", err})
  }


}


