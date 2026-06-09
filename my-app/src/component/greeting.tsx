import React from "react";
type Greetingprops={
    name:string;
}
function Greeting({name}:Greetingprops){
    return <div>Hello, {name}</div>;
};
export default Greeting;
