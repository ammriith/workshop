const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://amrithpalath_db_user:Amrith2003@cluster0.ayulggx.mongodb.net/ict123?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('Connected!'))
  .catch((err)=> console.log(err))