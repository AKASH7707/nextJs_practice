"use client";
export default function About() {
    let name:string = "Akash";
    let skills : string[] = ["HTML", "CSS"];
    let list : any[] = ["HTML", "CSS", 1, true];

    const add = (a:number, b:number) => {
        console.log(a + b)
    }

  return (
    <>
      <h1>Welcome {name}</h1>
      {
        list.map((eachData:any, index)=>(
            <h1 key={index}>{eachData}</h1>
        ))
      }

      <button onClick={() => add(1,3)}>Add</button>
    </>
  );
}
