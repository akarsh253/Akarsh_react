// we are going to learn bout hooks now hooks are used to do various tasks such as UI updation, storing cache info or using effects.


import { useState } from "react";// this is a hook that helps us update UI of a specific thing in webpage example being a counter when i press a button a counter is updated in the whole page.
function App() {


    let [counter,setcounter] = useState(15)// this is the syntax of how use state is used we can hardcode the value or pass a refrence and the "counter is a variable it can be anything", setcounter is generally written as it is to let us know how it works.

    function updatecounter(){
      counter = counter+1;
      setcounter(counter)// here we can see that the logic of setcounter works and we are able to manipulate the UI of the whole page.
      console.log(counter)
    }

    function removevalue(){
      if(counter <= 0){
        setcounter(0)
      }
      else
      setcounter(counter-1)
    }

  return (
    <>
    Chai aur React 
    <br></br>
    Counter value :{counter}<br></br>
    <button onClick={updatecounter}>Add Value {counter}</button><br></br>
    <button onClick={removevalue}>Remove value {counter}</button><br></br>
    <p >footer:{counter}</p>
   </>
   )
}

export default App
