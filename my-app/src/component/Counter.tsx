import React,{Component} from "react";
type CounterState={  
    count:number;
};
class Counter extends Component<{},CounterState>{
    state:CounterState={
       count: 0};
       increment=()=>{
        this.setState({count:this.state.count +1});
       };
       render(){
        return (<div>
            <p>count:{this.state.count}</p>
            <button onClick={this.increment}>increment</button>
        </div>);
       }

}
export default Counter;