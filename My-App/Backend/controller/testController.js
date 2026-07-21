export const Name = (req, res) => {
  try {
    const data = req.query.name;
    console.log(req.query);
    console.log(req.query.name);
    console.log("data =>", data);
    
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(404).json({ error });
  }
};
export const Age = (req, res) => {
  try {
    const data = req.query.age;
    console.log("data =>", data);
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(404).json({ error });
  }
};
