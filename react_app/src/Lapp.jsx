import List from './List';

function Lapp(){
    const fruit=[
        {name:'Apple',category:'Fruit'},
        {name:'Banana',category:'Fruit'},
        {name:'Mango',category:'Fruit'},
        {name:'Orange',category:'Fruit'},
        {name:'Pineapple',category:'Fruit'},
    ];
    const vegetable=[
        {name:'Carrot',category:'Vegetable'},
        {name:'Tomatto',category:'Vegetable'},
        {name:'Cucumber',category:'Vegetable'},
        {name:'Potato',category:'Vegetable'},
        {name:'Cabbage',category:'Vegetable'},
    ];

    return(
        <>
            <List item={fruit} category="fruit"/>
            <List item={vegetable} category="vegetable"/>            
        </>
    );
}

export default Lapp;