import { useState } from "react";

function Hello(){
  return(
    <h1>Hello using a component!!!!!!!</h1>
  );
}

export default function App(){
  return(
    <div>
      <Hello />
      <Button />
      <Name />
      <Welcome name="John Cena"  name2="Karthi"/>
      <Age age={18}></Age>
      <Count />
      <Toggletext />
      <Namelist />
    </div>
  );
}


function Button(){
  return(<button>Click ME!!!!!!!!</button>);
}

function Name(){
   const name = "karthi";
  return(
    <div>
    <h1>Hi!!!!!!!!! {name}</h1>
    </div>
  );
}


function Welcome(props){
  return(
    <div>
      <h2>Welcome {props.name},You are learning react and {props.name2} is handsome and muscular</h2>
    </div>
  );
}

function Age(age){
    return(
      <div>
        <p>My Age is {age.age}</p>
      </div>
    )
  
    
}

function Count(){
  const [count,setcount] = useState(0);

  return(
    <div style={{padding:20}}>
        <h2>Count: {count}</h2>
        <button onClick={()=>setcount(count+1)}>Increase</button>
        <button onClick={()=>setcount(count-1)} style={{marginLeft:10}}>Decrease</button>
        <button onClick={()=>setcount(0)} style={{marginLeft:10}}>Reset</button>
    </div>
  )
}


function Toggletext(){
  const [show,setshow] = useState(false);
  return(
  <div>
    <h2>Click to Unlock Text</h2>
  <button onClick={()=>setshow(!show)}>{show ? "Hide Text" : "Show Text"}</button>
  {show && <h2>This Text Appears and Disappears!!!!!!</h2>}
  </div>
  );
}



function Namelist(){
  const names = ["Karthi", "John", "Cena", "React Master", "Undertaker", "Rock"];
  return(
    <div>
      <h2>Name list</h2>
      <ul>
        {names.map((item,index)=>(
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )

}