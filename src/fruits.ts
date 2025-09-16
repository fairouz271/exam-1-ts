import { Fruit} from "./Fruit"
import {fruits} from "./type";
console.log(fruits);



let nbFruits: number = 0;

let ajouter: HTMLButtonElement|null = document.querySelector('#addBtn');
let ulContainer: HTMLDivElement|null = document.querySelector('#fruitList')
let pContainer: HTMLDivElement | null = document.querySelector('#counter')
ajouter?.addEventListener("click", () => {


    let selectElement:HTMLSelectElement | null =document.querySelector("#fruitSelect") ;
    console.log(selectElement?.value) ;

for(let i: number = 0; ulContainer[i].length < 0; i++) {
    let listElement?: HTMLDListElement = document.createElement("li");

    listElement?.innerHTML = selectElement?.value;
    listElement?.insertAdjacentElement('beforeend', ulContainer);
}
export function addFruits ():void {

    for (let i:number = 0, i < fruits[i].length,  i++ ) {
        if(selectElement?.value ){
            nbFruits ++;
            pContainer?.innerHTML += 'total'+ nbFruits + 'fruit(s)'
        }
        console.log(pContainer?.innerHTML);
    }
addFruits();
    }
let newFruit: Fruit = new Fruit (describe.pContainer?.innerHTML)



})

