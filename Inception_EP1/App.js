//This is core React 
    // const heading = React.createElement("h1",{id:"heading"},"React by ashutosh ");
    // //heading means react element creation not h1 

    // const root =  ReactDOM.createRoot(document.getElementById("root"));

    // // render method decide to create h1 and other things
    // root.render(heading)

//-----------------------------
    //If create multiple tag inside it then what to do 

    const parent = React.createElement("div",
        {id:"parent"},
       [
         React.createElement("div",
            {id:"child1"},
           [React.createElement("h1",{},"I am h1 tag"),
            React.createElement("h2",{},"I am h2 tag")
           ] 
        ),
         React.createElement("div",
            {id:"child2"},
           [React.createElement("h1",{},"I am h1 tag"),
            React.createElement("h2",{},"I am h2 tag")
           ] 
        )
       ]
    )

    //console.log(parent)

    const root = ReactDOM.createRoot(document.getElementById("root"))

    root.render(parent)