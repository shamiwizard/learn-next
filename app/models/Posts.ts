import { Model, DataType } from "sequelize";
import sequlize from "../lib/db";


class Post extends Model {}

Post.init({
  title: {
    type: DataType.STRING,
    allowNull: false,
  },
  content: {
    type: DataType.TEXT,
    allowNull: false,
  },
  image: {
    type: DataType.STRING,
    allowNull: false,
  },
}, { sequlize, modelName: "User" });


export default Post;
