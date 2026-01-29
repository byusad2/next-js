 // document.getElementById("count_el").innerText = 5 
   
    // let count = 0
    // console.log(count)
    // let myAge =22
    // console.log(myAge) 
    // function increment(){
    //     console.log("The button was clicked")
    // }
    // function countdown(){
    // console.log(5)
    // console.log(10)
    // console.log(15)
    // console.log(20)
    // }
    // // countdown()
    // let lapsCompleted = 0
     
    //  console.log(lapsCompleted)
    let countEl=document.getElementById("count_el")
    let count =0
    function increment(){
        count +=1
        countEl.innerText = count
    }
    function save(){
        console.log(count)
    }
