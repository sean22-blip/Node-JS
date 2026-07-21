import axios from "axios";
import { useState } from "react";
function App(){
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(true);
  const [name, setName] = useState("")
async function getData() {
  try {
  const res = await axios.get(`http://localhost:3000/profile/name?name=${name}`)
  console.log("Data:", res.data)
  setName(res.data); 
  setError(false); 
  } catch (error) {
    console.log(error);
    setError(true)
    setLoading(false)
}
}
getData();
if(error){
  return <h1>Error... </h1>
}
if(loading){
  return <h1>Loading... </h1>
}
return(<>
<div>
  <h1>Name: {name}</h1>
</div>


</>)
}
export default App;