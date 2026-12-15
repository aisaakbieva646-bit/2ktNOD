import Maukap from "./models/Maukap.js";
import fileServece from "./fileServece.js";

class MaukapController {

  async getMaukap(req, res) {
    try {
      const maukap = await Maukap.find();
      res.json(maukap);
      console.log(maukap);
    } catch (error) {
      console.log("Ошибка при получении косметики: " + error);
    }
  }

  async addMaukap(req, res) {
    try {
      let fileName = null;
      console.log(req.files.image);
      if (req.files && req.files.image) {
        fileName = await fileServece.saveFile(req.files.image);
        if (!fileName) {
          return res.send("Ошибка при добавлении файла  " + fileName);
        }
      }

      const { name, brand, category, price, volume, color, type } = req.body;

      const newMaukap = await Maukap.create({
        name,
        brand,
        category,
        price,
        volume,
        color,
        type,
        image: fileName
      });

      await newMaukap.save();
      res.send("Косметика успешно добавлена!");
    } catch (error) {
      console.log("Ошибка при добавлении косметики: " + error);
    }
  }

  async pathMaukap(req, res) {
    try {
      const { id } = req.params;
      console.log(id);
      const { name, brand, category, price, volume, color, type } = req.body;

      const updateMaukap = await Maukap.findByIdAndUpdate(id, {
        name, brand, category, price, volume, color, type
      });

      if (!updateMaukap) {
        return res.send("Косметика не найдена!");
      }

      res.send("Данные успешно изменены!");
    } catch (error) {
      console.log("Ошибка при изменении данных: " + error);
    }
  }

  async deleteMaukap(req, res) {
    try {
      const { id } = req.params;
      console.log(id);

      const maukap = await Maukap.findByIdAndDelete(id);
      res.send("Косметика успешно удалена!");
    } catch (error) {
      console.log("Ошибка при удалении: " + error);
    }
  }

}

export default new MaukapController();