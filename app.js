import React from "react";
import ReactDOM from "react-dom/client"

const element=React.createElement("h1",{id:"first",className:"Atharv",style:{background:'pink',color:'white',fontSize:'30px',border:'1px solid black'}},"Hello Coder Arym");
const element2=React.createElement("p",{id:'second',className:'Para',style:{background:'orange',color:'black',fontSize:'25px'},},"Document.createElement<K extends keyof HTMLElementTagNameMap>(tagName: K, options?: ElementCreationOptions | undefined): HTMLElementTagNameMap[K]");
const div=React.createElement("div",{id:'firstdiv',className:'div1',style:{background:'aquatic',color:'black',border:'2px solid red'}},[element,element2]);

const root=ReactDOM.createRoot(document.getElementById('root'));

// root.render(element2);                                  
// root.render(element);  
root.render(div);